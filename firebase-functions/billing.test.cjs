// Run with node --test firebase-functions/billing.test.cjs. No network or credentials.
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),crypto=require('node:crypto');
const day=86400000,stamp=ms=>({toMillis:()=>ms});
function setup(){
 const store={'users/a':{role:'teacher',status:'active'},'subscriptions/a':{startedAt:stamp(Date.now()-4*day)}};
 const db={doc:k=>({key:k,get:async()=>({data:()=>store[k]}),set:async v=>store[k]=v,create:async v=>store[k]=v}),
 collection:()=>({doc:()=>({id:'receipt'})}),runTransaction:fn=>fn({get:r=>r.get(),set:(r,v)=>Object.assign(store[r.key],v),update:(r,v)=>Object.assign(store[r.key],v)})};
 const modules={'node:crypto':crypto,'firebase-functions/v2/https':{onCall:(_,f)=>f,onRequest:(_,f)=>f,HttpsError:class extends Error{constructor(code,msg){super(msg);this.code=code}}},
 'firebase-functions/params':{defineSecret:()=>({value:()=>'rzp_live_sample'})},
 'firebase-admin/firestore':{getFirestore:()=>db,Timestamp:{now:()=>stamp(Date.now()),fromMillis:stamp}}};
 const payment={id:'pay_1',order_id:'order_1',currency:'INR',amount:12000,status:'captured'};
 const exp={};
 vm.runInNewContext(fs.readFileSync(__dirname+'/billing.js','utf8'),{exports:exp,require:k=>modules[k],AbortSignal,Buffer,fetch:async url=>({ok:true,json:async()=>url.includes('payments/')?payment:{id:'order_1',status:'paid',amount_paid:12000}})});
 const call=(data,admin=false,uid='a')=>exp.membership({data,auth:{uid,token:{admin}}});
 return {store,call,payment,exp};
}
const plan={action:'configure',role:'teacher',price:120,enabled:true};
const order={action:'order',price:120};
const sign=str=>crypto.createHmac('sha256','rzp_live_sample').update(str).digest('hex');
const verify={action:'verify',razorpay_order_id:'order_1',razorpay_payment_id:'pay_1',razorpay_signature:sign('order_1|pay_1')};
test('default off, admin only and server pricing',async()=>{
 const {call}=setup();
 await assert.rejects(call(order));await assert.rejects(call(plan));await assert.rejects(call({...plan,price:-1},true));
 await call(plan,true);await assert.rejects(call({...order,price:1}));assert.equal((await call(order)).amount,12000);
});
test('only owner and valid captured payment can unlock',async()=>{
 const {call,payment,store}=setup();await call(plan,true);await call(order);
 await assert.rejects(call(verify,false,'b'));await assert.rejects(call({...verify,razorpay_signature:'invalid'}));
 payment.status='authorized';await assert.rejects(call(verify));payment.status='captured';payment.amount=100;await assert.rejects(call(verify));
 assert.equal(store['subscriptions/a'].paidUntil,undefined);
});
test('callback and webhook credit a single 30-day term',async()=>{
 const {call,exp,store,payment}=setup();await call(plan,true);await call(order);
 const start=Date.now();await call(verify);const end=store['subscriptions/a'].paidUntil.toMillis();
 assert(end>=start+30*day&&end<=Date.now()+30*day);
 const body={event:'payment.captured',payload:{payment:{entity:payment}}},rawBody=Buffer.from(JSON.stringify(body));
 const hook=sig=>exp.razorpayWebhook({method:'POST',rawBody,body,get:()=>sig},{sendStatus:n=>n});
 assert.equal(await hook('bad'),403);assert.equal(await hook(sign(rawBody)),200);
 assert.equal(store['subscriptions/a'].paidUntil.toMillis(),end);
});
