(()=>{
'use strict';
const DAY=86400000,days=role=>role==='teacher'?3:7;
const date=t=>new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
const node=(tag,label)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;return n};
function button(label,fn){const b=node('button',label);b.type='button';b.onclick=fn;return b}
function card(root,title,path){
 const c=node('section'),h=node('h3',title);c.className='memberCard';
 if(window.P4FUI)h.prepend(P4FUI.icon(title,path));
 c.append(h);root.append(c);return c;
}
function field(label,type='tel'){
 const input=node('input');input.type=type;input.placeholder=label;input.setAttribute('aria-label',label);
 return input;
}
function status(c){const msg=node('small');msg.setAttribute('role','status');c.append(msg);return msg}
function state(sub,role,access){
 const paid=sub?.paidUntil?.toMillis()||0,trial=(sub?.startedAt?.toMillis()||0)+days(role)*DAY;
 const grant=access?.until?.toMillis()||0,end=Math.max(paid,trial,grant);
 return {end,label:grant>Date.now()&&grant>=Math.max(paid,trial)?'Complimentary access':paid>Date.now()?'Paid':trial>Date.now()?'Free trial':sub?'Expired':'Not started'};
}
async function call(ctx,data){
 const {getFunctions,httpsCallable}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js');
 return (await httpsCallable(getFunctions(ctx.db.app,'us-central1'),'membership')(data)).data;
}
let current,expired=false,timer;
function reset(){current=null;expired=false;clearTimeout(timer)}
async function begin(ctx,render){
 reset();current=ctx;
 const {fs,db,uid,role}=ctx;
 const ref=fs.doc(db,'subscriptions',uid);
 try{
  await fs.runTransaction(db,async tx=>{
   if(!(await tx.get(ref)).exists())tx.set(ref,{startedAt:fs.serverTimestamp(),trialDays:days(role),status:'trial'});
  });
 }catch{/* Existing deployments may still have the previous trial rules. */}
 if(current!==ctx)return;
 let plan,sub,access,loaded=false,accessLoaded=false;
 function check(){
  if(current!==ctx||!loaded||!accessLoaded)return;
  clearTimeout(timer);
  const left=state(sub,role,access).end-Date.now();
  const locked=!!plan?.enabled&&left<=0;
  if(left>0)timer=setTimeout(check,Math.min(left+100,2147483647));
  if(locked!==expired){expired=locked;if(!locked)location.reload();else render()}
 }
 const a=fs.onSnapshot(fs.doc(db,'billing','plans'),s=>{plan=s.data()?.[role];check()},()=>{});
 const b=fs.onSnapshot(ref,s=>{if(s.metadata.hasPendingWrites)return;sub=s.data();loaded=true;check()},()=>{});
 const c=fs.onSnapshot(fs.doc(db,'subscriptionAccess',uid),s=>{if(s.metadata.hasPendingWrites)return;access=s.data();accessLoaded=true;check()},()=>{accessLoaded=true;check()});
 return ()=>{a();b();c()};
}
function mobile(parent,{account,profile,fs,db,uid,role}){
 const c=card(parent,'Mobile number','M7 2h10v20H7z M10 5h4 M11 19h2');
 const input=field('10-digit mobile number');input.maxLength=10;input.inputMode='numeric';input.autocomplete='tel-national';input.value=profile.mobile||'';
 const code=field('6-digit OTP');code.autocomplete='one-time-code';code.maxLength=6;code.inputMode='numeric';
 const line=node('div'),challenge=node('div'),verify=node('div');
 const send=button('Send OTP',request),confirm=button('Verify & save',save);
 line.append(node('strong','+91'),input,send);verify.append(code,confirm);verify.hidden=true;
 c.append(line,challenge,verify);const msg=status(c);
 let verification,phone,authApi,busy=false;
 const verified=()=>account.phoneNumber==='+91'+input.value&&input.value.length===10;
 function edit(){
  verification=null;verify.hidden=true;code.value='';
  send.textContent=verified()?'Save number':'Send OTP';
  msg.textContent=verified()?'Verified with Firebase':'We’ll send an SMS to verify this number. SMS charges may apply.';
 }
 input.oninput=edit;edit();
 function lock(value){busy=value;input.disabled=send.disabled=confirm.disabled=value}
 function failure(e){
  msg.textContent=({'auth/requires-recent-login':'Sign out and sign in again before changing your number.',
   'auth/credential-already-in-use':'This number belongs to another account.',
   'auth/invalid-verification-code':'Incorrect OTP. Check the code and try again.',
   'auth/code-expired':'Code expired. Request a new OTP.',
   'auth/too-many-requests':'Too many attempts. Please try later.',
   'auth/operation-not-allowed':'Phone verification is disabled in Firebase.'
  })[e.code]||('Could not verify or save. '+(e.code||'Please retry.'));
  if(verified())send.textContent='Save number';
 }
 async function request(){
  if(busy)return;
  if(!/^[6-9]\d{9}$/.test(input.value)){msg.textContent='Enter a valid Indian mobile number.';return}
  if(verified())return save();
  let verifier;lock(true);edit();msg.textContent='Requesting OTP…';
  try{
   authApi=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
   const auth=authApi.getAuth(db.app);
   verifier=new authApi.RecaptchaVerifier(auth,challenge,{size:'invisible'});
   phone=input.value;
   verification=await new authApi.PhoneAuthProvider(auth).verifyPhoneNumber('+91'+phone,verifier);
   verify.hidden=false;send.textContent='Resend OTP';msg.textContent='Enter the SMS code sent to +91 '+phone;code.focus();
  }catch(e){failure(e)}finally{verifier?.clear();challenge.replaceChildren();lock(false)}
 }
 async function save(){
  if(busy)return;
  lock(true);
  try{
   if(!verified()){
    if(!verification||phone!==input.value||!/^\d{6}$/.test(code.value)){msg.textContent='Enter the six-digit OTP.';return}
    await authApi.updatePhoneNumber(account,authApi.PhoneAuthProvider.credential(verification,code.value));
   }
   await account.getIdToken(true);
   await fs.updateDoc(fs.doc(db,role==='school'?'schools':'users',uid),{mobile:input.value});
   profile.mobile=input.value;edit();msg.textContent='Mobile verified and saved.';
  }catch(e){failure(e)}finally{lock(false)}
 }
}
async function details(parent,ctx){
 const {db,fs,uid,role}=ctx;
 const c=card(parent,'Subscription','M3 5h18v14H3z M3 10h18 M7 15h4'),msg=status(c);
 msg.textContent='Checking access…';
 try{
  const [sub,config,access]=await Promise.all([fs.getDoc(fs.doc(db,'subscriptions',uid)),fs.getDoc(fs.doc(db,'billing','plans')),fs.getDoc(fs.doc(db,'subscriptionAccess',uid)).catch(()=>null)]);
  const data=sub.data(),plan=config.data()?.[role],{end,label}=state(data,role,access?.data());
  msg.textContent=(role==='student'?'Student':'Teacher')+' · '+days(role)+'-day trial';
  c.append(node('strong',label+(end>Date.now()||data?' · '+date(end):'')));
  if(data?.paymentId)c.append(node('small','Last payment ₹'+data.amount/100+' · '+data.paymentId));
  if(!plan?.enabled){c.append(node('p','Access remains open while pricing is being set.'));return}
  c.append(node('p','₹'+plan.price+' for 30 days · No automatic renewal'));
  if(label==='Free trial'||label==='Complimentary access'){c.append(node('small','Payment opens after your current access period.'));return}
  const pay=button(label==='Paid'?'Extend by 30 days':'Pay ₹'+plan.price,async()=>{
   pay.disabled=true;msg.textContent='Opening secure checkout…';
   try{
    if(!window.Razorpay)await new Promise((resolve,reject)=>{
     const s=node('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=resolve;s.onerror=reject;document.head.append(s)
    });
    const order=await call(ctx,{action:'order',price:plan.price});
    new Razorpay({...order,name:'Physics4Fun',description:role+' · 30 days',theme:{color:'#6d28d9'},
     modal:{ondismiss(){msg.textContent='Checkout closed.';pay.disabled=false}},
     handler:async result=>{
      msg.textContent='Confirming payment…';
      try{await call(ctx,{...result,action:'verify'});location.reload()}
      catch{msg.textContent='Confirmation pending. Refresh before paying again. Reference '+result.razorpay_payment_id}
     }}).open();
   }catch{msg.textContent='Checkout unavailable. Refresh to check pricing.';pay.disabled=false}
  });c.append(pay);
 }catch{msg.textContent='Subscription unavailable. Check your connection and billing setup.'}
}
async function manage(parent,ctx){
 if(ctx?.role!=='admin')return;
 const {db,fs}=ctx,root=node('div');root.className='memberAdmin';parent.append(root);
 const loading=status(root);loading.textContent='Loading subscription records…';
 try{
  const [config,subs,users,grants]=await Promise.all([fs.getDoc(fs.doc(db,'billing','plans')),fs.getDocs(fs.collection(db,'subscriptions')),fs.getDocs(fs.collection(db,'users')),fs.getDocs(fs.collection(db,'subscriptionAccess')).catch(()=>({docs:[]}))]);
  loading.remove();
  for(const role of ['student','teacher']){
   const plan=config.data()?.[role],c=card(root,(role==='student'?'Students':'Teachers')+' · '+days(role)+' days free');
   const price=field('Price in ₹ for 30 days','number');price.min=1;price.max=500000;price.value=plan?.price||'';
   const enable=field('Enable checkout','checkbox');enable.checked=!!plan?.enabled;
   const label=node('label','Require payment after trial');label.prepend(enable);
   const save=button('Save plan',async()=>{
    if(!price.value||!price.checkValidity()){msg.textContent='Enter a whole rupee price from ₹1 to ₹5,00,000.';return}
    save.disabled=true;
    try{
     await call(ctx,{action:'configure',role,price:Number(price.value),enabled:enable.checked});
     msg.textContent=enable.checked?'Checkout enabled.':'Price saved. Access remains open.';
    }catch(e){msg.textContent=e.code==='functions/failed-precondition'?e.message:'Could not save. Check Firebase deployment and Razorpay keys.'}
    finally{save.disabled=false}
   });
   c.append(node('small','₹ per 30 days'),price,label,save);const msg=status(c);
  }
  const records=new Map(subs.docs.map(d=>[d.id,d.data()])),accessRecords=new Map(grants.docs.map(d=>[d.id,d.data()]));
  const c=card(root,'Individual subscriptions'),search=field('Search name, email, role or status','search'),list=node('section');
  c.append(search,list);
  const rows=users.docs.map(d=>{
   const u=d.data(),s=records.get(d.id),v=state(s,u.role,accessRecords.get(d.id));
   return [u.name,u.email,u.role,v.label,s?date(v.end):'',s?.paymentId].filter(Boolean).join(' · ');
  });
  function filter(){list.replaceChildren(...rows.filter(r=>r.toLowerCase().includes(search.value.toLowerCase())).map(r=>node('p',r)));if(!list.childElementCount)list.append(node('p','No matching accounts.'))}
  search.oninput=filter;filter();
 }catch{loading.textContent='Unable to load subscription management. Check admin permissions and deployed rules.'}
}
window.P4FMembership={begin,reset,mobile,details,manage,get locked(){return expired}};
})();

