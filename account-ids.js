/* Firebase Spark compatible ID allocation. Rules bind every reservation to its
 * owner's immutable profile field; no public directory or privileged keys. */
(function(global){
'use strict';
const prefixes={student:'S',teacher:'T',school:'SC',admin:'AD'};
const alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function canonicalCode(value){
 const raw=String(value||'').trim().toUpperCase();
 if(/^(?:SC|AD|[RST])[2-9A-HJ-NP-Z]{10}$/.test(raw))return raw;
 if(/^P4F-(?:SC|AD|[RST])-(?:[0-9A-F]{4}-){2}[0-9A-F]{4}$/.test(raw))return raw;
 const legacy=raw.match(/^(SC|AD|[RST])([0-9A-F]{12})$/);
 return legacy?'P4F-'+legacy[1]+'-'+legacy[2].match(/.{4}/g).join('-'):'';
}
function displayCode(value){const canonical=canonicalCode(value);return canonical?canonical.replace(/^P4F-/,'').replace(/-/g,''):String(value||'')}
const validCode=value=>/^(?:P4F-[RST]-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}|[RST][2-9A-HJ-NP-Z]{10})$/.test(canonicalCode(value));
const eligible=role=>['student','teacher'].includes(role);
function makeCode(prefix){
 const bytes=new Uint8Array(10);crypto.getRandomValues(bytes);
 return prefix+Array.from(bytes,b=>alphabet[b&31]).join('');
}
async function allocate(fs,db,scope,uid,role){
 if(!Object.hasOwn(prefixes,role))throw Error('Unsupported account role');
 const profile=fs.doc(db,scope,uid);
 for(let attempt=0;attempt<3;attempt++){
  try{
   const result=await fs.runTransaction(db,async tx=>{
    const snap=await tx.get(profile);
    if(!snap.exists()&&scope!=='adminIdentities')throw Error('Profile not found');
    const p=snap.data()||{},actualRole=scope==='schools'?'school':scope==='adminIdentities'?'admin':p.role;
    if(actualRole!==role)throw Error('Account role changed');
    const id=p.registrationId||makeCode(prefixes[role]);
    const referralId=eligible(role)?p.referralId||makeCode('R'):undefined;
    const reserve=(value,kind)=>tx.set(fs.doc(db,'registrationIds',value),{owner:uid,collection:scope,kind,createdAt:fs.serverTimestamp()});
    const patch={};
    if(!p.registrationId){reserve(id,'registration');patch.registrationId=id}
    if(referralId&&!p.referralId){reserve(referralId,'referral');patch.referralId=referralId}
    if(Object.keys(patch).length){
      if(snap.exists())tx.update(profile,patch);
      else tx.set(profile,{...patch,createdAt:fs.serverTimestamp()});
    }
    // Only a minimal public marker is readable, never the owner's index or profile.
    if(referralId&&!p.referralId)tx.set(fs.doc(db,'referralPublic',referralId),{createdAt:fs.serverTimestamp()});
    return {id,referralId,legacy:eligible(role)&&p.registrationId?p.registrationId:undefined};
   });
   if(result.referralId){
    // Backfill markers for older server-issued IDs without updating timestamps.
    for(const value of [result.referralId,result.legacy].filter(validCode)){
     try{await fs.setDoc(fs.doc(db,'referralPublic',value),{createdAt:fs.serverTimestamp()})}catch{}
    }
   }
   return result;
  }catch(error){if(error.code!=='permission-denied'||attempt===2)throw error}
 }
}
async function context(account){
 if(!account)throw Error('Sign in again');
 const [fs,{getAuth},app]=await Promise.all([import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js')]);
 if(getAuth().currentUser?.uid!==account.uid)throw Error('Account changed');
 return {fs,db:fs.getFirestore(app.getApp())};
}
async function own(account){
 const {fs,db}=await context(account),uid=account.uid,token=await account.getIdTokenResult();
 const [u,s]=await Promise.all([fs.getDoc(fs.doc(db,'users',uid)),fs.getDoc(fs.doc(db,'schools',uid))]);
 if(token.claims.admin===true){
  const privateId=await fs.getDoc(fs.doc(db,'adminIdentities',uid));
  if(privateId.exists())return allocate(fs,db,'adminIdentities',uid,'admin');
  if(u.data()?.registrationId)return {id:u.data().registrationId};
  if(s.data()?.registrationId)return {id:s.data().registrationId};
  return allocate(fs,db,'adminIdentities',uid,'admin');
 }
 if(u.exists()&&eligible(u.data().role))return allocate(fs,db,'users',uid,u.data().role);
 if(s.exists())return allocate(fs,db,'schools',uid,'school');
 throw Error('No registered profile');
}
async function summary(account){
 const {fs,db}=await context(account),token=await account.getIdTokenResult(),snap=await fs.getDoc(fs.doc(db,'users',account.uid)),p=snap.data();
 if(token.claims.admin===true||!eligible(p?.role)||p.status!=='active')throw Error('Active student or teacher required');
 const {id,referralId}=await allocate(fs,db,'users',account.uid,p.role);
 const codes=[referralId,id].filter(validCode);
 const counts=await Promise.all([...new Set(codes)].map(code=>fs.getCountFromServer(fs.collection(db,'referralClaims',code,'entries')).then(x=>x.data().count).catch(error=>{if(code!==referralId&&error.code==='permission-denied')return 0;throw error})));
 return {code:referralId,total:counts.reduce((sum,x)=>sum+x,0)};
}
async function validate(fs,db,code){
 if(!validCode(code))return false;
 try{return (await fs.getDocFromServer(fs.doc(db,'referralPublic',canonicalCode(code)))).exists()}catch{return false}
}
async function createProfile(fs,db,ref,data){
 if(!data.referralCodeUsed)return fs.setDoc(ref,data);
 const batch=fs.writeBatch(db);
 batch.set(ref,data);
 batch.set(fs.doc(db,'referralClaims',data.referralCodeUsed,'entries',ref.id),{createdAt:fs.serverTimestamp()});
 return batch.commit();
}
async function backfill(account,onProgress=()=>{}){
 const {fs,db}=await context(account);
 if((await account.getIdTokenResult()).claims.admin!==true)throw Error('Administrator required');
 let updated=0,failed=0;
 for(const scope of ['users','schools']){
  let last;for(;;){
   const collection=fs.collection(db,scope),query=fs.query(collection,fs.orderBy(fs.documentId()),...(last?[fs.startAfter(last)]:[]),fs.limit(100)),page=await fs.getDocs(query);
   if(page.empty)break;
   for(const snap of page.docs){
    const p=snap.data(),role=scope==='schools'?'school':p.role;
    if(!Object.hasOwn(prefixes,role)||p.registrationId&&(!eligible(role)||p.referralId))continue;
    try{await allocate(fs,db,scope,snap.id,role);updated++}catch{failed++}
    onProgress({updated,failed});
   }last=page.docs.at(-1);
  }
 }
 return {updated,failed};
}
const api={makeCode,validCode,canonicalCode,displayCode,allocate,own,summary,validate,createProfile,backfill};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.P4FIds=api;
})(typeof window!=='undefined'?window:globalThis);
