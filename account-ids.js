/* Firebase Spark compatible ID allocation. Rules bind every reservation to its
 * owner's immutable profile field; no public directory or privileged keys. */
(function(global){
'use strict';
const prefixes={student:'S',teacher:'T',school:'SC',admin:'AD'};
const sequenceBase={student:10000,teacher:10000,school:1000,admin:0};
const sequencePrefix={student:'S',teacher:'T',school:'SC',admin:'A'};
const sequenceId=(role,n)=>sequencePrefix[role]+String(n).padStart(role==='admin'?3:role==='school'?4:5,'0');
const isSequential=value=>typeof value==='string'&&/^(?:[ST][1-9][0-9]{4,}|SC[1-9][0-9]{3,}|A(?:[0-9]{3}|[1-9][0-9]{3,}))$/.test(value);
const alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function canonicalCode(value){
 const raw=String(value||'').trim().toUpperCase();
 if(isSequential(raw))return raw;
 if(/^(?:SC|AD|[RST])[2-9A-HJ-NP-Z]{10}$/.test(raw))return raw;
 if(/^P4F-(?:SC|AD|[RST])-(?:[0-9A-F]{4}-){2}[0-9A-F]{4}$/.test(raw))return raw;
 const legacy=raw.match(/^(SC|AD|[RST])([0-9A-F]{12})$/);
 return legacy?'P4F-'+legacy[1]+'-'+legacy[2].match(/.{4}/g).join('-'):'';
}
function displayCode(value){const canonical=canonicalCode(value);return canonical?canonical.replace(/^P4F-/,'').replace(/-/g,''):String(value||'')}
const validCode=value=>/^(?:P4F-[RST]-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}|[RST][2-9A-HJ-NP-Z]{10}|[ST][1-9][0-9]{4,})$/.test(canonicalCode(value));
const eligible=role=>['student','teacher'].includes(role);
function makeCode(prefix){
 const bytes=new Uint8Array(10);crypto.getRandomValues(bytes);
 return prefix+Array.from(bytes,b=>alphabet[b&31]).join('');
}
async function allocateLegacy(fs,db,scope,uid,role){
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
const stateRef=(fs,db)=>fs.doc(db,'accountIdState','sequence');
async function allocateSequential(fs,db,scope,uid,role,expected=null){
 const ref=fs.doc(db,scope,uid),counter=fs.doc(db,'accountIdCounters',role);
 return fs.runTransaction(db,async tx=>{
  const state=await tx.get(stateRef(fs,db)),snap=await tx.get(ref),count=await tx.get(counter);
  if(!['migrating','ready'].includes(state.data()?.phase)||!count.exists())throw Error('Sequential ID setup unavailable');
  if(!snap.exists()&&scope!=='adminIdentities')throw Error('Profile missing');
  const p=snap.data()||{},actual=scope==='schools'?'school':scope==='adminIdentities'?'admin':p.role;
  if(actual!==role)throw Error('Account role changed');
  if(isSequential(p.registrationId)){
   if(expected!==null&&p.registrationId!==sequenceId(role,expected))throw Error('Registration order changed; migration stopped safely');
   return {id:p.registrationId,referralId:eligible(role)?p.referralId:undefined,unchanged:true};
  }
  const number=count.data().number+1,id=sequenceId(role,number);
  if(expected!==null&&number!==expected)throw Error('Sequence is out of order; migration stopped safely');
  const patch={registrationId:id};
  if(p.registrationId)patch.legacyRegistrationId=p.registrationId;
  if(eligible(role)){patch.referralId=id;if(p.referralId)patch.legacyReferralId=p.referralId}
  tx.set(fs.doc(db,'registrationIds',id),{owner:uid,collection:scope,kind:'registration',createdAt:fs.serverTimestamp()});
  tx.update(counter,{number,id,owner:uid,scope,updatedAt:fs.serverTimestamp()});
  if(snap.exists())tx.update(ref,patch);else tx.set(ref,{...patch,createdAt:fs.serverTimestamp()});
  if(eligible(role))tx.set(fs.doc(db,'referralPublic',id),{createdAt:fs.serverTimestamp()});
  return {id,referralId:eligible(role)?id:undefined};
 });
}
async function allocate(fs,db,scope,uid,role){
 const phase=(await fs.getDocFromServer(stateRef(fs,db))).data()?.phase;
 if(phase==='ready'){const p=(await fs.getDocFromServer(fs.doc(db,scope,uid))).data();if(isSequential(p?.registrationId))return {id:p.registrationId,referralId:eligible(role)?p.referralId:undefined};return allocateSequential(fs,db,scope,uid,role)}
 if(phase==='migrating'){
  const p=(await fs.getDocFromServer(fs.doc(db,scope,uid))).data();
  if(p?.registrationId)return {id:p.registrationId,referralId:p.referralId};
  throw Error('IDs are being assigned in registration order. Check again shortly.');
 }
 return allocateLegacy(fs,db,scope,uid,role);
}
function registrationTime(value){const n=typeof value?.toMillis==='function'?value.toMillis():typeof value?.seconds==='number'?value.seconds*1000+(value.nanoseconds||0)/1e6:typeof value==='number'?value:Date.parse(value);return Number.isFinite(n)&&n>0?n:Infinity}
function chronological(rows){return [...rows].sort((a,b)=>registrationTime(a.data.createdAt)-registrationTime(b.data.createdAt)||a.uid.localeCompare(b.uid))}
function referralCodes(p){return [...new Set([p.referralId,p.registrationId,p.legacyReferralId,p.legacyRegistrationId].filter(validCode).map(canonicalCode))]}
async function inviteRows(fs,db,uid){const q=fs.query(fs.collection(db,'referralInvites'),fs.where('owner','==',uid));return (await fs.getDocsFromServer(q)).docs.map(d=>({token:d.id,...d.data()})).sort((a,b)=>registrationTime(b.createdAt)-registrationTime(a.createdAt))}
async function claims(fs,db,p){const codes=referralCodes(p),all=new Map();for(const code of codes){
 try{const snap=await fs.getDocsFromServer(fs.collection(db,'referralClaims',code,'entries'));for(const d of snap.docs)if(!all.has(d.id))all.set(d.id,{uid:d.id,...d.data()})}
 catch(e){if(code===p.referralId||e.code!=='permission-denied')throw e}
 }return [...all.values()].sort((a,b)=>registrationTime(b.createdAt)-registrationTime(a.createdAt))}
async function newInvite(account,label){
 const {fs,db}=await context(account),p=(await fs.getDocFromServer(fs.doc(db,'users',account.uid))).data();
 if(!eligible(p?.role)||p.status!=='active')throw Error('Active account required');
 const {referralId}=await allocate(fs,db,'users',account.uid,p.role);
 if(!validCode(referralId))throw Error('Referral ID unavailable');
 const token=crypto.randomUUID().replace(/-/g,'');
 await fs.setDoc(fs.doc(db,'referralInvites',token),{owner:account.uid,code:referralId,label:String(label||'').trim().slice(0,50),createdAt:fs.serverTimestamp()});
 return {token,code:referralId};
}
async function adminReferrals(fs,db,uid,p){
 const code=canonicalCode(p.referralCodeUsed),referrer=code?(await fs.getDocFromServer(fs.doc(db,'registrationIds',code))).data():null;
 let parent=null;
 if(referrer?.collection==='users'){const d=(await fs.getDocFromServer(fs.doc(db,'users',referrer.owner))).data();if(d)parent={uid:referrer.owner,name:d.name,id:d.registrationId,status:d.status}}
 const list=await claims(fs,db,p),children=[];
 for(const entry of list){const d=(await fs.getDocFromServer(fs.doc(db,'users',entry.uid))).data();if(d)children.push({uid:entry.uid,name:d.name,id:d.registrationId,status:d.status,createdAt:entry.createdAt})}
 return {parent,children};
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
  
  return allocate(fs,db,'adminIdentities',uid,'admin');
 }
 if(u.exists()&&eligible(u.data().role))return allocate(fs,db,'users',uid,u.data().role);
 if(s.exists())return allocate(fs,db,'schools',uid,'school');
 throw Error('No registered profile');
}
async function summary(account){
 const {fs,db}=await context(account),token=await account.getIdTokenResult(),snap=await fs.getDoc(fs.doc(db,'users',account.uid)),p=snap.data();
 if(token.claims.admin===true||!eligible(p?.role)||p.status!=='active')throw Error('Active student or teacher required');
 const {referralId}=await allocate(fs,db,'users',account.uid,p.role);
 const fresh=(await fs.getDocFromServer(fs.doc(db,'users',account.uid))).data();
 const [registered,invites]=await Promise.all([claims(fs,db,fresh),inviteRows(fs,db,account.uid)]);
 // No other user's profile or Firebase UID is returned to the referrer.
 return {code:referralId,total:registered.length,registrations:registered.map(x=>({createdAt:x.createdAt})),invites};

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
 if(data.referralInviteToken)batch.update(fs.doc(db,'referralInvites',data.referralInviteToken),{registeredAt:fs.serverTimestamp()});
 try{return await batch.commit()}catch(err){if(data.referralInviteToken&&err.code==='permission-denied')throw Error('This tracked invitation could not be used. Ask for a new invite or register using the referral ID only.');throw err}
}
async function backfill(account,onProgress=()=>{}){
 const {fs,db}=await context(account);
 if((await account.getIdTokenResult()).claims.admin!==true)throw Error('Administrator required');
 const state=stateRef(fs,db);
 let phase=(await fs.getDocFromServer(state)).data()?.phase;
 if(!phase){
  // Ensure the current administrator has a profile before taking the inventory.
  await own(account);
  await fs.runTransaction(db,async tx=>{
   const existing=await tx.get(state);if(existing.exists())return;
   tx.set(state,{phase:'migrating',startedAt:fs.serverTimestamp()});
   for(const [role,number] of Object.entries(sequenceBase))tx.set(fs.doc(db,'accountIdCounters',role),{number,id:'',owner:'',scope:'',updatedAt:fs.serverTimestamp()});
  });
  phase=(await fs.getDocFromServer(state)).data()?.phase;
 }
 const readAll=async()=>{
  const results=await Promise.all(['users','schools','adminIdentities'].map(async scope=>{
   const snap=await fs.getDocsFromServer(fs.collection(db,scope));return snap.docs.map(d=>({scope,uid:d.id,data:d.data(),role:scope==='schools'?'school':scope==='adminIdentities'?'admin':d.data().role})).filter(x=>Object.hasOwn(sequenceBase,x.role)&&!(scope==='users'&&x.role==='admin'));
  }));return results.flat();
 };
 let updated=0,unchanged=0,unknown=0;
 // Repeat the inventory to pick up accounts registered while migration was running.
 for(let pass=0;pass<5;pass++){
  const all=await readAll();unknown=all.filter(x=>registrationTime(x.data.createdAt)===Infinity).length;
  for(const role of Object.keys(sequenceBase)){
   const sorted=chronological(all.filter(x=>x.role===role));
   for(let i=0;i<sorted.length;i++){
    const x=sorted[i];
    if(phase==='ready'&&isSequential(x.data.registrationId))continue;
    const result=await allocateSequential(fs,db,x.scope,x.uid,role,phase==='migrating'?sequenceBase[role]+i+1:null);
    if(result.unchanged)unchanged++;else updated++;
    onProgress({updated,unchanged,unknown,phase});
   }
  }
  const latest=await readAll();
  if(latest.every(x=>isSequential(x.data.registrationId))){
   if(phase==='migrating')await fs.updateDoc(state,{phase:'ready',completedAt:fs.serverTimestamp()});
   return {updated,unchanged,unknown,failed:0,phase:'ready',total:latest.length};
  }
 }
 throw Error('New accounts arrived during migration. Resume to finish; existing assignments were preserved.');
}
async function ensureSequential(account,onProgress=()=>{}){const {fs,db}=await context(account);if((await account.getIdTokenResult()).claims.admin!==true)throw Error('Administrator required');const phase=(await fs.getDocFromServer(stateRef(fs,db))).data()?.phase;return phase==='ready'?null:backfill(account,onProgress)}
const api={ensureSequential,makeCode,validCode,canonicalCode,displayCode,allocate,own,summary,validate,createProfile,backfill,isSequential,sequenceId,chronological,referralCodes,allocateSequential,newInvite,adminReferrals};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.P4FIds=api;
})(typeof window!=='undefined'?window:globalThis);
