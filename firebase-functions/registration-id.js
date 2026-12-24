'use strict';
const {randomBytes}=require('node:crypto');
const {FieldValue}=require('firebase-admin/firestore');
const prefix={student:'S',teacher:'T',school:'SC'};
const validRole=r=>Object.hasOwn(prefix,r);
function code(role){return 'P4F-'+prefix[role]+'-'+randomBytes(6).toString('hex').toUpperCase().match(/.{1,4}/g).join('-')}
async function assignId(db,ref,role){
 if(!validRole(role))return null;
 for(let attempt=0;attempt<5;attempt++){
  const id=code(role), index=db.collection('registrationIds').doc(id);
  const result=await db.runTransaction(async tx=>{
   const profile=await tx.get(ref);
   if(!profile.exists)return {missing:true};
   if(profile.data().registrationId)return {id:profile.data().registrationId};
   const reserved=await tx.get(index);if(reserved.exists)return {collision:true};
   tx.create(index,{owner:ref.id,collection:ref.parent.id,createdAt:FieldValue.serverTimestamp()});
   tx.update(ref,{registrationId:id});return {id};
  });
  if(!result.collision)return result.id||null;
 }throw Error('Could not reserve a registration ID.');
}
module.exports={code,validRole,assignId};
