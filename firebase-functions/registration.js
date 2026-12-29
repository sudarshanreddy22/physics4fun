'use strict';
const {randomBytes}=require('node:crypto');
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {onDocumentCreated}=require('firebase-functions/v2/firestore');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore,FieldValue}=require('firebase-admin/firestore');
const core=require('./bulk-registration-core');
const opts={region:'us-central1',timeoutSeconds:120,maxInstances:4};
const {code,validRole,assignId,referralCode,referralRole,assignReferralId,assignAdminId}=require('./registration-id');
// Existing accounts obtain a permanent ID on opening Profile; new accounts also get one on creation.
exports.registrationId=onCall(opts,async req=>{
 const uid=req.auth?.uid;if(!uid)throw new HttpsError('unauthenticated','Sign in first.');
 const db=getFirestore(),user=db.collection('users').doc(uid),school=db.collection('schools').doc(uid);
 // Admin claims can exist without a users profile. Maintain a private ID record
 // for those accounts; preserve an existing member ID if one already exists.
 if(req.auth.token?.admin===true)return {id:await assignAdminId(db,uid)};
 const [u,s]=await Promise.all([user.get(),school.get()]);
 const doc=u.exists&&validRole(u.data().role)&&u.data().role!=='admin'?u:s.exists?s:null;
 if(!doc)throw new HttpsError('not-found','No registered member profile.');
 if(!['active','pending'].includes(doc.data().status))throw new HttpsError('permission-denied','Account unavailable.');
 const role=doc===s?'school':doc.data().role;
 const id=await assignId(db,doc.ref,role);
 return {id,...(referralRole(role)?{referralId:await assignReferralId(db,doc.ref,role)}:{})};
});
exports.userRegistrationId=onDocumentCreated({region:'us-central1',document:'users/{uid}',retry:true},async event=>{
 const snap=event.data;if(!snap)return;const db=getFirestore(),role=snap.data().role;await assignId(db,snap.ref,role);if(referralRole(role))await assignReferralId(db,snap.ref,role);
});
exports.schoolRegistrationId=onDocumentCreated({region:'us-central1',document:'schools/{uid}',retry:true},async event=>{
 if(event.data)await assignId(getFirestore(),event.data.ref,'school');
});
async function verifiedActor(req){
 // Callable authentication verifies signature; revocation and disabled state are also checked.
 const bearer=(req.rawRequest?.headers?.authorization||'').match(/^Bearer (.+)$/i);
 if(!req.auth||!bearer)throw new HttpsError('unauthenticated','Sign in first.');
 try{const token=await getAuth().verifyIdToken(bearer[1],true);if(token.uid!==req.auth.uid)throw Error('Identity mismatch');return {uid:token.uid,token};}
 catch{throw new HttpsError('unauthenticated','Sign in again.');}
}
async function actorRole(db,auth){
 if(auth.token.admin===true&&(await getAuth().getUser(auth.uid)).customClaims?.admin===true)return 'admin';
 const [u,s]=await Promise.all([db.collection('users').doc(auth.uid).get(),db.collection('schools').doc(auth.uid).get()]);
 if(u.data()?.role==='teacher'&&u.data()?.status==='active')return 'teacher';
 if(s.data()?.status==='active')return 'school';
 return null;
}
async function provision(db,auth,actor,kind,row){
 const firebaseAuth=getAuth();let account;
 try{
  // A random, undisclosed password prevents use of predictable shared credentials.
  account=await firebaseAuth.createUser({email:row.email,displayName:row.name,password:randomBytes(32).toString('base64url'),emailVerified:false});
 }catch(e){return {status:e.code==='auth/email-already-exists'?'duplicate':'failed',message:e.code==='auth/email-already-exists'?'Email already registered; no changes made.':'Could not create authentication account.'};}
 const ref=db.collection('users').doc(account.uid);
 const status=kind==='teacher'&&actor!=='admin'?'pending':'active';
 // Reserve the ID, create the profile and (for teacher imports) its own roster atomically.
 try{
  let id;
  for(let i=0;i<5;i++){
   const candidate=code(kind),referralId=referralCode(),index=db.collection('registrationIds').doc(candidate),referralIndex=db.collection('registrationIds').doc(referralId);
   id=await db.runTransaction(async tx=>{
    const [exists,reserved,referralReserved]=await Promise.all([tx.get(ref),tx.get(index),tx.get(referralIndex)]);
    if(exists.exists)throw Error('Profile already exists');
    if(reserved.exists||referralReserved.exists)return null;
    tx.create(index,{owner:account.uid,collection:'users',createdAt:FieldValue.serverTimestamp()});
    tx.create(referralIndex,{owner:account.uid,collection:'users',kind:'referral',createdAt:FieldValue.serverTimestamp()});
    tx.create(ref,{...row,role:kind,status,registrationId:candidate,referralId,registeredBy:auth.uid,registrationSource:'bulk',...(actor==='school'?{schoolId:auth.uid}:{}),createdAt:FieldValue.serverTimestamp()});
    if(actor==='teacher')tx.create(db.collection('teachingAssignments').doc(auth.uid).collection('students').doc(account.uid),{name:row.name,board:row.board,grade:row.grade,assignedAt:FieldValue.serverTimestamp()});
    return candidate;
   });if(id)break;
  }
  if(!id)throw Error('ID allocation failed');
  return {status:'created',id,accountStatus:status,message:status==='pending'?'Awaiting admin approval.':'Account created. Use Forgot password to activate.'};
 }catch(e){
  // Never delete an account if a write may have succeeded; reconcile before compensation.
  try{const doc=await ref.get();if(doc.exists&&doc.data().registeredBy===auth.uid&&doc.data().registrationId)return {status:'created',id:doc.data().registrationId,accountStatus:doc.data().status,message:'Account created.'};if(!doc.exists)await firebaseAuth.deleteUser(account.uid);}catch{return {status:'failed',message:'Registration needs administrator review before retrying.'};}
  return {status:'failed',message:'Profile could not be saved; ask admin if retry reports duplicate.'};
 }
}
exports.bulkRegister=onCall(opts,async req=>{
 const auth=await verifiedActor(req);
 const db=getFirestore(),actor=await actorRole(db,auth),{kind,rows,authorized}=req.data||{};
 if(!core.roles(actor).includes(kind))throw new HttpsError('permission-denied','Registration not permitted for this role.');
 if(authorized!==true||!Array.isArray(rows)||!rows.length||rows.length>20||JSON.stringify(rows).length>40000)throw new HttpsError('invalid-argument','Confirm authorization and submit 1–20 records at a time.');
 // Validate every row server-side, regardless of the browser preview.
 const checked=rows.map(r=>core.validate(r,kind)),seen=new Set();
 for(const row of checked){if(seen.has(row.data.email))row.errors.push('Duplicate email in this batch.');seen.add(row.data.email);}
 if(checked.some(r=>r.errors.length))throw new HttpsError('invalid-argument','One or more rows failed server validation.');
 const limit=actor==='admin'?1000:actor==='school'?500:200;
 const quota=db.collection('bulkRegistrationUsage').doc(auth.uid+'_'+new Date().toISOString().slice(0,10));
 await db.runTransaction(async tx=>{const snap=await tx.get(quota),n=snap.data()?.count||0;if(n+checked.length>limit)throw new HttpsError('resource-exhausted','Daily bulk registration limit reached.');tx.set(quota,{count:n+checked.length,updatedAt:FieldValue.serverTimestamp()});});
 const results=[];
 // Sequential writes keep throughput predictable; each row is independently recoverable.
 for(const row of checked)results.push(await provision(db,auth,actor,kind,row.data));
 return {results};
});
