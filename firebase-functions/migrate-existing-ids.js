/* Optional one-time operator migration, using application default credentials. */
'use strict';
const {initializeApp,applicationDefault}=require('firebase-admin/app');
const {getFirestore,FieldPath}=require('firebase-admin/firestore');
const {assignId,validRole}=require('./registration-id');
const projectId='physics4fun-eea28';
if(!process.argv.includes('--apply')||process.env.GOOGLE_CLOUD_PROJECT!==projectId){
 console.error('No changes made. Set GOOGLE_CLOUD_PROJECT=physics4fun-eea28 and supply --apply to allocate missing IDs in that project.');process.exit(1);
}
initializeApp({credential:applicationDefault(),projectId});
(async()=>{const db=getFirestore();let added=0,skipped=0;
 for(const collection of ['users','schools']){
  let cursor;
  for(;;){
   let query=db.collection(collection).orderBy(FieldPath.documentId()).limit(100);
   if(cursor)query=query.startAfter(cursor);
   const page=await query.get();if(page.empty)break;
   for(const doc of page.docs){const profile=doc.data(),role=collection==='schools'?'school':profile.role;
    if(profile.registrationId||!validRole(role)){skipped++;continue}
    if(await assignId(db,doc.ref,role))added++;
   }
   cursor=page.docs.at(-1);
  }
 }
 console.log('Migration complete: '+added+' allocated; '+skipped+' already present or not eligible.');
})().catch(e=>{console.error('Migration stopped:',e.code||e.name);process.exitCode=1});
