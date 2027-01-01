/* First-party account activity only. No raw user agents, IPs, fingerprints,
   precise location, external browsing, search text, form values, document contents or credentials. */
(function(g){
'use strict';
const pages={student:'Student dashboard',teacher:'Teacher dashboard',admin:'Admin dashboard',school:'School dashboard','learning-interface':'Learning workspace',simulations:'Simulations','smart-board':'Smart Board',studio:'AI Studio','teaching-toolkit':'Teaching toolkit',quiz:'Quiz','preboard-review':'Pre-board review',downloads:'Downloads'};
const routes={overview:'Progress',learn:'Learn',assessments:'Assessment',space:'My Space',activity:'Users / Activity',aiStudio:'AI Studio',doubts:'Doubts',staffDoubts:'Doubts',accountProfile:'Profile',settings:'Settings',studentAssignments:'Assignments',preboardReview:'Pre-board review',requestsPanel:'User requests',notifications:'Notifications',userPanel:'Users',schoolOverview:'School overview',schoolTeachers:'School teachers',schoolStudents:'School students',schoolClasses:'School classes',schoolReports:'School reports',schoolSubscription:'Subscription',schoolPayments:'Payments',schoolInvoices:'Invoices',schoolBulk:'Bulk registration',downloads:'Downloads'};
const actions={'sign-in':['Signed in'],'sign-out':['Sign-out requested'],navigation:['Opened page','Opened section'],profile:['Profile saved','Profile picture saved','Academic change requested'],security:['Password changed','Email verification requested','Verified email synced'],resource:['Opened download folder','Opened simulation','Doubt submitted','Paper published']};
function browserInfo(ua='',touch=0){
 const s=String(ua), find=(re)=>s.match(re)?.[1]||'';
 let browser='Other',version='';
 for(const [name,re] of [['Edge',/(?:EdgA|EdgiOS|Edg|Edge)\/([0-9]+)/],['Opera',/(?:OPR|OPiOS)\/([0-9]+)/],['Samsung Internet',/SamsungBrowser\/([0-9]+)/],['Firefox',/(?:Firefox|FxiOS)\/([0-9]+)/],['Chrome',/(?:Chrome|CriOS)\/([0-9]+)/],['Safari',/Version\/([0-9]+).*Safari/]]){
   version=find(re);if(version){browser=name;break}
 }
 const ipad=/iPad/.test(s)||(/Macintosh/.test(s)&&touch>1);
 const os=/Android/.test(s)?'Android':/iPhone|iPod/.test(s)||ipad?'iOS / iPadOS':/Windows/.test(s)?'Windows':/CrOS/.test(s)?'ChromeOS':/Macintosh|Mac OS X/.test(s)?'macOS':/Linux/.test(s)?'Linux':'Other';
 const device=ipad||/Tablet/.test(s)||(/Android/.test(s)&&!/Mobile/.test(s))?'Tablet':/Mobile|iPhone|iPod/.test(s)?'Mobile':os==='Other'?'Unknown':'Desktop / laptop';
 return {browser,browserVersion:version.slice(0,8),os,device};
}
function validEvent(kind,action,context=''){return Object.hasOwn(actions,kind)&&actions[kind].includes(action)&&typeof context==='string'&&context.length<=120}
function normalizeCountry(value){return typeof value==='string'&&/^[A-Z]{2}$/.test(value)&&!['XX','ZZ','T1'].includes(value)?value:null}
async function networkCountry(){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),1200);
 try{const r=await g.fetch('/api/session-country',{cache:'no-store',credentials:'same-origin',signal:controller.signal});return r.ok?normalizeCountry((await r.json()).country):null}catch{return null}finally{clearTimeout(timer)}
}
function createTracker({sdk,db,auth,storage,navigator=g.navigator||{},random=()=>g.crypto.randomUUID(),countryLookup=async()=>null}){
 const pending=new Map(),presencePending=new Map(),localPresence=new Map(),ended=new Set();let lastNav='',lastUid='',fallbackId='',fallbackKey='';
 const heartbeatMs=5*60*1000;let countryAt=0,countryTask=null;
 function country(){
  if(countryTask&&Date.now()-countryAt<heartbeatMs)return countryTask;
  countryAt=Date.now();countryTask=Promise.resolve().then(countryLookup).then(normalizeCountry).catch(()=>null);return countryTask
 }
 function loginId(uid,authTime){
  const key='p4f-activity-login:'+uid;
  try{const old=JSON.parse(storage.getItem(key)||'null');if(old?.authTime===authTime&&/^[a-f0-9-]{36}$/.test(old.id))return old;const value={authTime,id:random()};storage.setItem(key,JSON.stringify(value));return value}catch{
   // No persistent device ID: use the auth session time when storage is unavailable.
   if(fallbackKey!==uid+':'+authTime){fallbackKey=uid+':'+authTime;fallbackId=random()}
   return {authTime,id:fallbackId}
  }
 }
 async function write(account,kind,action,context=''){
  if(!account||!validEvent(kind,action,context))return false;
  try{
   const token=await account.getIdTokenResult(),authTime=Number(token.claims.auth_time);
   if(!Number.isSafeInteger(authTime)||authTime<=0||auth.currentUser?.uid!==account.uid)return false;
   const login=loginId(account.uid,authTime);
   const id=kind==='sign-in'?'login-'+authTime+'-'+login.id:random();
   if(kind==='sign-in'&&login.saved)return true;
   if(pending.has(id))return pending.get(id);
   const event={kind,action,context,authTime,session:login.id,createdAt:sdk.serverTimestamp(),...(kind==='sign-in'?browserInfo(navigator.userAgent,navigator.maxTouchPoints):{})};
   const task=Promise.resolve().then(async()=>{
     // A delayed first sync cannot establish where an older session originally signed in.
     if(kind==='sign-in'&&Math.abs(Date.now()-authTime*1000)<5*60000){const code=await country();if(code)event.country=code}
     if(auth.currentUser?.uid!==account.uid)throw Error('Account changed');
     return sdk.setDoc(sdk.doc(db,'accountActivity',account.uid,'events',id),event);
   }).then(()=>{
     if(kind==='sign-in')try{const key='p4f-activity-login:'+account.uid;const old=JSON.parse(storage.getItem(key)||'null');if(old?.id===login.id)storage.setItem(key,JSON.stringify({...old,saved:true}))}catch{}
     return true;
   }).catch(()=>false).finally(()=>pending.delete(id));
   pending.set(id,task);return task;
  }catch{return false}
 }
 async function presence(account=auth.currentUser,state='active'){
  if(!account||!['active','signed-out'].includes(state))return false;
  try{
   const token=await account.getIdTokenResult(),authTime=Number(token.claims.auth_time);
   if(!Number.isSafeInteger(authTime)||authTime<=0||auth.currentUser?.uid!==account.uid)return false;
   const login=loginId(account.uid,authTime),key='p4f-presence:'+account.uid,session=login.id,now=Date.now();
   if(state==='active'&&ended.has(session))return false;
   if(state==='signed-out')ended.add(session);
   let previous=localPresence.get(session)||0;
   try{const old=JSON.parse(storage.getItem(key)||'null');if(old?.id===session)previous=Math.max(previous,old.at||0)}catch{}
   if(state==='active'&&now-previous<heartbeatMs)return true;
   if(presencePending.has(session)){
    if(state==='active')return presencePending.get(session);
    await presencePending.get(session);
   }
   if(auth.currentUser?.uid!==account.uid)return false;
   const data={authTime,lastSeen:sdk.serverTimestamp(),state,...browserInfo(navigator.userAgent,navigator.maxTouchPoints)};
   const task=Promise.resolve().then(async()=>{
    const code=await country();if(code)data.country=code;
    if(auth.currentUser?.uid!==account.uid)throw Error('Account changed');
    return sdk.setDoc(sdk.doc(db,'accountActivity',account.uid,'sessions',session),data);
   }).then(()=>{
    localPresence.set(session,now);
    try{storage.setItem(key,JSON.stringify({id:session,at:now}))}catch{}
    return true;
   }).catch(()=>false).finally(()=>presencePending.delete(session));
   presencePending.set(session,task);
   return task;
  }catch{return false}
 }
 async function record(kind,action,context=''){
  const account=auth.currentUser;
  if(kind!=='sign-out')return write(account,kind,action,context);
  const [logged,closed]=await Promise.all([write(account,kind,action,context),presence(account,'signed-out')]);
  return logged||closed;
 }
 function navigation(label,action='Opened section'){
   const account=auth.currentUser;if(!account||!label)return Promise.resolve(false);
   const key=action+':'+label;
   if(lastUid===account.uid&&lastNav===key)return Promise.resolve(false);
   lastUid=account.uid;lastNav=key;
   return record('navigation',action,label);
 }
 return {record,login:account=>write(account,'sign-in','Signed in'),navigation,presence};
}
let tracker=null,init=null;
function initTracker(){
 if(init)return init;
 init=(async()=>{
  const [apps,authSdk,sdk]=await Promise.all(['firebase-app','firebase-auth','firebase-firestore'].map(name=>import('https://www.gstatic.com/firebasejs/11.10.0/'+name+'.js')));
  // The page's existing auth setup remains authoritative; never make another app.
  for(let i=0;i<60&&!apps.getApps().length;i++)await new Promise(r=>setTimeout(r,100));
  if(!apps.getApps().length)return null;
  const app=apps.getApp(),auth=authSdk.getAuth(app),db=sdk.getFirestore(app);
  let storage;try{storage=g.localStorage}catch{}
  tracker=createTracker({sdk,db,auth,storage,countryLookup:networkCountry});
  const foreground=()=>g.parent===g&&g.document.visibilityState!=='hidden';
  const heartbeat=()=>{if(foreground()&&auth.currentUser)void tracker.presence(auth.currentUser)};
  authSdk.onAuthStateChanged(auth,account=>{
   if(!account)return;
   void tracker.login(account);
   if(g.parent===g){heartbeat();const page=pages[g.location.pathname.split('/').filter(Boolean).at(-1)?.replace(/\.html$/,'')];if(page)void tracker.navigation(page,'Opened page')}
  });
  if(g.parent===g){
   g.document.addEventListener('visibilitychange',heartbeat);
   g.addEventListener('focus',heartbeat);
   g.setInterval(heartbeat,5*60*1000);
  }
  return tracker;
 })().catch(()=>null).then(t=>{if(!t)init=null;return t});
 return init;
}
const withTracker=fn=>Promise.resolve(tracker||initTracker()).then(t=>t?fn(t):false).catch(()=>false);
const api={browserInfo,validEvent,createTracker,record:(...args)=>withTracker(t=>t.record(...args)),
 login:account=>withTracker(t=>t.login(account)),
 section:key=>routes[key]?withTracker(t=>t.navigation(routes[key])):Promise.resolve(false),
 // Authentication redirects are not blocked by an offline telemetry write.
 flush:async promise=>{let timer;try{return await Promise.race([promise,new Promise(r=>{timer=setTimeout(()=>r(false),700)})])}finally{clearTimeout(timer)}},
 notice:'Physics4Fun records sign-in times, approximate browser/OS/device type and network country, recent session check-ins and activity within this site for account security and learning support. Account and device records are restricted to administrators.'};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
g.P4FAccountActivity=api;
if(g.document){if(g.document.readyState==='loading')g.document.addEventListener('DOMContentLoaded',()=>void initTracker(),{once:true});else void initTracker()}
})(typeof window!=='undefined'?window:globalThis);
