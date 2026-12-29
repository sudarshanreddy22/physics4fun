'use strict';
const {randomBytes}=require('node:crypto');
const {FieldValue}=require('firebase-admin/firestore');
const prefix={student:'S',teacher:'T',school:'SC',admin:'AD'};
const validRole=r=>Object.hasOwn(prefix,r);
const referralRole=r=>['student','teacher'].includes(r);
const token=()=>randomBytes(6).toString('hex').toUpperCase().match(/.{1,4}/g).join('-');
function code(role){if(!validRole(role))throw Error('Invalid registration role');return 'P4F-'+prefix[role]+'-'+token()}
function referralCode(){return 'P4F-R-'+token()}
const validReferralCode=value=>typeof value==='string'&&/^P4F-[RST]-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(value);
const isNewReferral=value=>typeof value==='string'&&value.startsWith('P4F-R-');
async function reserve(db,ref,role,referral=false){
 if(referral?!referralRole(role):!validRole(role))return null;
 const field=referral?'referralId':'registrationId';
 const createAdmin=role==='admin'&&ref.parent.id==='adminIdentities'&&!referral;
 for(let attempt=0;attempt<5;attempt++){
  const id=referral?referralCode():code(role),index=db.collection('registrationIds').doc(id);
  const result=await db.runTransaction(async tx=>{
   const profile=await tx.get(ref);
   if(!profile.exists&&!createAdmin)return {missing:true};
   if(referral&&(!profile.exists||ref.parent.id!=='users'||!referralRole(profile.data().role)))return {missing:true};
   if(profile.exists&&profile.data()[field])return {id:profile.data()[field]};
   const reserved=await tx.get(index);if(reserved.exists)return {collision:true};
   tx.create(index,{owner:ref.id,collection:ref.parent.id,...(referral?{kind:'referral'}:{}),createdAt:FieldValue.serverTimestamp()});
   if(profile.exists)tx.update(ref,{[field]:id});else tx.create(ref,{[field]:id,createdAt:FieldValue.serverTimestamp()});
   return {id};
  });
  if(!result.collision)return result.id||null;
 }throw Error('Could not reserve an account ID.');
}
const assignId=(db,ref,role)=>reserve(db,ref,role);
const assignReferralId=(db,ref,role)=>reserve(db,ref,role,true);
async function assignAdminId(db,uid){
 const identity=db.collection('adminIdentities').doc(uid);
 const [stored,user,school]=await Promise.all([identity.get(),db.collection('users').doc(uid).get(),db.collection('schools').doc(uid).get()]);
 if(stored.exists)return assignId(db,identity,'admin');
 if(user.exists&&user.data().registrationId)return assignId(db,user.ref,'admin');
 if(school.exists&&school.data().registrationId)return assignId(db,school.ref,'admin');
 return assignId(db,identity,'admin');
}
module.exports={assignAdminId,code,validRole,assignId,referralRole,referralCode,validReferralCode,isNewReferral,assignReferralId};
