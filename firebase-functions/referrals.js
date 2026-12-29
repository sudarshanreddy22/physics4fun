'use strict';
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {getFirestore}=require('firebase-admin/firestore');
const {assignId,assignReferralId,validReferralCode:validCode,isNewReferral}=require('./registration-id');
const opts={region:'us-central1',maxInstances:4,timeoutSeconds:30};
const eligible=p=>p?.status==='active'&&['student','teacher'].includes(p.role);
async function ownerFor(db,code){
 if(!validCode(code))return null;
 const index=(await db.collection('registrationIds').doc(code).get()).data();
 if(index?.collection!=='users'||typeof index.owner!=='string')return null;
 const p=(await db.collection('users').doc(index.owner).get()).data();
 return eligible(p)&&(isNewReferral(code)?index.kind==='referral'&&p.referralId===code:p.registrationId===code)?index.owner:null;
}
// Public validation only returns a boolean; never exposes member information.
exports.validateReferral=onCall(opts,async req=>{
 const owner=await ownerFor(getFirestore(),req.data?.code);
 return {valid:!!owner&&owner!==req.auth?.uid};
});
exports.referralSummary=onCall(opts,async req=>{
 const uid=req.auth?.uid;
 if(!uid)throw new HttpsError('unauthenticated','Sign in first.');
 const db=getFirestore(),ref=db.collection('users').doc(uid),p=(await ref.get()).data();
 if(req.auth.token.admin===true||!eligible(p))throw new HttpsError('permission-denied','Active student or teacher account required.');
 const registrationId=await assignId(db,ref,p.role);
 const code=await assignReferralId(db,ref,p.role);
 if(await ownerFor(db,code)!==uid)throw new HttpsError('failed-precondition','Referral code unavailable.');
 const codes=[code];
 // Preserve counts from referral links published before separate referral IDs.
 if(validCode(registrationId)&&registrationId!==code&&await ownerFor(db,registrationId)===uid)codes.push(registrationId);
 const counts=await Promise.all(codes.map(value=>db.collection('users').where('referralCodeUsed','==',value).count().get()));
 return {code,registrationId,total:counts.reduce((sum,count)=>sum+count.data().count,0)};
});
