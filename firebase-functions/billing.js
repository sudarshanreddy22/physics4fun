'use strict';
const {onCall,onRequest,HttpsError}=require('firebase-functions/v2/https');
const {defineSecret}=require('firebase-functions/params');
const {getFirestore,Timestamp}=require('firebase-admin/firestore');
const {createHmac,timingSafeEqual}=require('node:crypto');
const key=defineSecret('RAZORPAY_KEY_ID'), secret=defineSecret('RAZORPAY_KEY_SECRET');
const hook=defineSecret('RAZORPAY_WEBHOOK_SECRET');
const db=getFirestore(), plans=db.doc('billing/plans');
const day=86400000;
function validSignature(body,sig,token){
  if(!/^[a-f0-9]{64}$/.test(String(sig)))return false;
  return timingSafeEqual(createHmac('sha256',token).update(body).digest(),Buffer.from(sig,'hex'));
}
async function api(path,body){
  const authorization='Basic '+Buffer.from(key.value()+':'+secret.value()).toString('base64');
  const r=await fetch('https://api.razorpay.com/v1/'+path,{
    method:body?'POST':'GET',headers:{authorization,'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)
  });
  if(!r.ok)throw new HttpsError('unavailable','Razorpay unavailable. Check payment status before retrying.');
  return r.json();
}
async function settle(id,paymentId,uid){
  if(!/^order_[a-zA-Z0-9]+$/.test(id)||!/^pay_[a-zA-Z0-9]+$/.test(paymentId))throw new HttpsError('invalid-argument','Invalid payment');
  const ref=db.doc('billingOrders/'+id), order=(await ref.get()).data();
  if(!order||uid&&order.uid!==uid)throw new HttpsError('not-found','Unknown order');
  if(order.paid)return;
  const [p,o]=await Promise.all([api('payments/'+paymentId),api('orders/'+id)]);
  if(p.order_id!==id||p.id!==paymentId||o.status!=='paid'||p.status!=='captured'||
    p.currency!=='INR'||p.amount!==order.amount||o.amount_paid!==order.amount||p.amount_refunded)
    throw new HttpsError('failed-precondition','Payment awaiting confirmation');
  const sub=db.doc('subscriptions/'+order.uid);
  await db.runTransaction(async tx=>{
    if((await tx.get(ref)).data().paid)return;
    const old=(await tx.get(sub)).data();
    const start=Math.max(Date.now(),old?.paidUntil?.toMillis()||0,
      (old?.startedAt?.toMillis()||0)+(order.role==='teacher'?3:7)*day);
    const paidAt=Timestamp.now(),paidUntil=Timestamp.fromMillis(start+30*day);
    tx.set(sub,{status:'paid',paidUntil,paidAt,paymentId,amount:order.amount},{merge:true});
    tx.update(ref,{paid:true,paidAt,paymentId,paidUntil});
  });
}
const options={region:'us-central1',secrets:[key,secret],maxInstances:5};
exports.membership=onCall(options,async({auth,data})=>{
  if(!auth)throw new HttpsError('unauthenticated','Sign in again');
  const {uid}=auth;
  if(data.action==='configure'){
    if(auth.token.admin!==true)throw new HttpsError('permission-denied','Admin only');
    const {role,price,enabled}=data;
    if(!['student','teacher'].includes(role)||!Number.isInteger(price)||price<1||price>500000||typeof enabled!=='boolean')
      throw new HttpsError('invalid-argument','Enter a whole rupee amount between 1 and 500000.');
    if(enabled){
      if(!key.value().startsWith('rzp_live_'))throw new HttpsError('failed-precondition','Live keys required for paid access.');
      await api('orders?count=1');
    }
    await plans.set({[role]:{price,enabled,updatedAt:Timestamp.now(),updatedBy:uid}},{merge:true});
    return {ok:true};
  }
  if(data.action==='verify'){
    const {razorpay_order_id:id,razorpay_payment_id:pid,razorpay_signature:sig}=data;
    if(!validSignature(id+'|'+pid,sig,secret.value()))throw new HttpsError('permission-denied','Invalid signature');
    await settle(id,pid,uid);
    return {ok:true};
  }
  const user=(await db.doc('users/'+uid).get()).data();
  if(data.action!=='order'||user?.status!=='active'||!['teacher','student'].includes(user.role))
    throw new HttpsError('permission-denied','Active membership account required');
  const plan=(await plans.get()).data()?.[user.role];
  if(!plan?.enabled||plan.price!==data.price||!key.value().startsWith('rzp_live_'))
    throw new HttpsError('failed-precondition','Refresh to check current pricing.');
  const amount=plan.price*100,currency='INR';
  const order=await api('orders',{amount,currency,receipt:db.collection('billingOrders').doc().id});
  await db.doc('billingOrders/'+order.id).create({uid,role:user.role,amount,createdAt:Timestamp.now(),paid:false});
  return {key:key.value(),order_id:order.id,amount,currency};
});
exports.razorpayWebhook=onRequest({...options,secrets:[key,secret,hook]},async(req,res)=>{
  if(req.method!=='POST'||!validSignature(req.rawBody,req.get('x-razorpay-signature'),hook.value()))return res.sendStatus(403);
  if(['payment.captured','order.paid'].includes(req.body.event)){
    const p=req.body.payload.payment.entity;
    try{await settle(p.order_id,p.id)}catch(e){if(e.code!=='not-found')return res.sendStatus(503)}
  }
  return res.sendStatus(200);
});
