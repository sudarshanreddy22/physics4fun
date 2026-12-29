/* Idempotent operator migration for existing registration and referral IDs, using application default credentials. */
'use strict';
const {initializeApp,applicationDefault}=require('firebase-admin/app');
const {getFirestore,FieldPath}=require('firebase-admin/firestore');
const {getAuth}=require('firebase-admin/auth');
const {assignId,validRole,referralRole,assignReferralId,assignAdminId}=require('./registration-id');
const projectId='physics4fun-eea28';
if(!process.argv.includes('--apply')||process.env.GOOGLE_CLOUD_PROJECT!==projectId){
 console.error('No changes made. Set GOOGLE_CLOUD_PROJECT=physics4fun-eea28 and supply --apply to allocate missing IDs in that project.');process.exit(1);
}
initializeApp({credential:applicationDefault(),projectId});
(async()=>{const db=getFirestore();let added=0,referrals=0,admins=0,skipped=0;
 for(const collection of ['users','schools']){
  let cursor;
  for(;;){
   let query=db.collection(collection).orderBy(FieldPath.documentId()).limit(100);
   if(cursor)query=query.startAfter(cursor);
   const page=await query.get();if(page.empty)break;
   for(const doc of page.docs){const profile=doc.data(),role=collection==='schools'?'school':profile.role;
    if(!validRole(role)){skipped++;continue}
    if(!profile.registrationId&&await assignId(db,doc.ref,role))added++;
    if(collection==='users'&&referralRole(role)&&!profile.referralId&&await assignReferralId(db,doc.ref,role))referrals++;
   }
   cursor=page.docs.at(-1);
  }
 }
 let pageToken;
 do{
  const page=await getAuth().listUsers(1000,pageToken);
  for(const account of page.users)if(account.customClaims?.admin===true){await assignAdminId(db,account.uid);admins++;}
  pageToken=page.pageToken;
 }while(pageToken);
 console.log('Migration complete: '+added+' registration IDs, '+referrals+' referral IDs allocated; '+admins+' admin accounts checked; '+skipped+' unsupported profiles skipped.');
})().catch(e=>{console.error('Migration stopped:',e.code||e.name);process.exitCode=1});
