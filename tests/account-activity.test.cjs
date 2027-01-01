const assert=require('node:assert/strict');
const test=require('node:test');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {browserInfo,createTracker,validEvent}=require('../account-activity.js');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const uuid=i=>'00000000-0000-4000-8000-'+String(i).padStart(12,'0');
function mock(countryLookup,initial=1700000000){
  let i=0,authTime=initial;
  const writes=[],storageMap=new Map();
  const storage={getItem:k=>storageMap.get(k)||null,setItem:(k,v)=>storageMap.set(k,v)};
  const account={uid:'student-id',getIdTokenResult:async()=>({claims:{auth_time:authTime}})};
  const auth={currentUser:account};
  const sdk={doc:(_db,...parts)=>parts.join('/'),serverTimestamp:()=>'<server timestamp>',setDoc:async(ref,data)=>{writes.push({ref,data})}};
  const tracker=createTracker({sdk,db:{},auth,storage,navigator:{userAgent:'Mozilla Android 13 Mobile Chrome/125.0 Safari/537.36'},random:()=>uuid(++i),countryLookup});
  return {tracker,account,auth,writes,storage,changeAuth:()=>authTime++}
}
test('browser classification stores only coarse fields; distinguishes iPad desktop mode, Edge, Samsung',()=>{
 assert.deepEqual(browserInfo('Mozilla Android 13 Mobile Chrome/125.0 Safari/537.36'),{browser:'Chrome',browserVersion:'125',os:'Android',device:'Mobile'});
 assert.deepEqual(browserInfo('Mozilla Macintosh Version/17.0 Safari/605.1',5),{browser:'Safari',browserVersion:'17',os:'iOS / iPadOS',device:'Tablet'});
 assert.equal(browserInfo('Mozilla Windows Chrome/126.0 Edg/126.0').browser,'Edge');
 assert.equal(browserInfo('Android Mobile Chrome/125.0 SamsungBrowser/26.0').browser,'Samsung Internet');
 assert.equal(browserInfo('unknown').device,'Unknown');
});
test('login uses auth timestamp, server observation time and one doc per browser auth session',async()=>{
 const m=mock();
 assert.equal(await m.tracker.login(m.account),true);
 assert.equal(await m.tracker.login(m.account),true);
 assert.equal(m.writes.length,1);
 const event=m.writes[0];
 assert.match(event.ref,/^accountActivity\/student-id\/events\/login-1700000000-/);
 assert.equal(event.data.authTime,1700000000);
 assert.equal(event.data.createdAt,'<server timestamp>');
 assert.equal(event.data.browserVersion,'125');
 assert.deepEqual(Object.keys(event.data).sort(),['action','authTime','browser','browserVersion','context','createdAt','device','kind','os','session'].sort());
 m.changeAuth();await m.tracker.login(m.account);assert.equal(m.writes.length,2);
 assert.notEqual(m.writes[0].data.session,m.writes[1].data.session);
});
test('activity records do not include credentials, raw browser identifiers, or form contents; invalid types and other UID rejected',async()=>{
 const m=mock();
 await m.tracker.record('profile','Profile saved');
 assert.equal(m.writes[0].data.context,'');
 assert.equal('browser' in m.writes[0].data,false);
 assert.equal(await m.tracker.record('profile','Unknown action'),false);
 assert.equal(await m.tracker.record('resource','Opened simulation','x'.repeat(121)),false);
 assert.equal(validEvent('toString','foo'),false);
 assert.equal(await m.tracker.login({...m.account,uid:'another-user'}),false);
 m.auth.currentUser=null;assert.equal(await m.tracker.record('profile','Profile saved'),false);
});
test('rules isolate private events from teacher roster and permit only owner append with server timestamp/auth time',()=>{
 const rules=read('firestore.rules');
 const block=rules.split('match /accountActivity/{uid}/events/{event} {')[1].split('// Append-only')[0];
 assert.match(block,/allow get, list: if idAdmin\(\)/);
 assert.match(block,/request\.auth\.uid == uid/);
 assert.match(block,/createdAt == request\.time/);
 assert.match(block,/authTime == request\.auth\.token\.auth_time/);
 assert.match(block,/allow update, delete: if false/);
 assert.doesNotMatch(block,/canReadStudentActivity|allow read: if true/);
});
test('private activity panel uses the live profile and event listener, filter and real auth sign-in date',async()=>{
 class Node{
   constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.isConnected=true;this.attributes={};this.dataset={};this.hidden=false;}
   append(...nodes){this.children.push(...nodes)}
   replaceChildren(...nodes){this.children=nodes}
   setAttribute(k,v){this.attributes[k]=v}
 }
 const walk=n=>[n,...n.children.flatMap(walk)],text=n=>walk(n).map(x=>x.textContent).join(' ');
 const src=read('admin-activity.js'),code=src.slice(0,src.indexOf('g.P4FAdminActivity={render,notifications,directory,assignments,accountActivity};')+'g.P4FAdminActivity={render,notifications,directory,assignments,accountActivity};'.length)+'\n})(this);';
 const env={document:{createElement:t=>new Node(t)},console};
 vm.createContext(env);vm.runInContext(code,env);
 const pane=new Node('section'),callbacks={},queries=[];
 const store={collection:(_db,...p)=>p.join('/'),doc:(_db,...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',onSnapshot:(p,options,cb)=>{assert.equal(options.includeMetadataChanges,true);queries.push(p);callbacks[p]=cb;return ()=>{}}};
 env.P4FAdminActivity.accountActivity(pane,{fs:store,db:{},uid:'s1',profile:{name:'Student',registrationId:'P4F-S-TEST',createdAt:1700000000000}});
 assert.match(text(pane),/Registered:/);assert.match(text(pane),/P4F-S-TEST/);
 const activityTab=walk(pane).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices');activityTab.onclick();
 assert.deepEqual(queries,['users/s1','accountActivity/s1/events','accountActivity/s1/sessions','accountActivity/s1/events/auth-only','users/s1/activityHistory']);
 callbacks['users/s1']({exists:()=>true,data:()=>({name:'Updated name',gender:'Female',createdAt:1700000000000})});
 const signin={id:'1',data:()=>({kind:'sign-in',action:'Signed in',session:'browser-a',authTime:1700000000,createdAt:1700000000000,browser:'Chrome',browserVersion:'125',os:'Android',device:'Mobile'})};
 callbacks['accountActivity/s1/events']({docs:[signin,{id:'2',data:()=>({kind:'profile',action:'Profile saved',createdAt:1700000010000})}]});
 callbacks['accountActivity/s1/events/auth-only']({docs:[signin]});
 callbacks['accountActivity/s1/sessions']({docs:[{id:'browser-a',data:()=>({state:'active',authTime:1700000000,lastSeen:1700003600000,device:'Mobile',browser:'Chrome',browserVersion:'125',os:'Android'})}]});
 callbacks['users/s1/activityHistory']({docs:[{id:'sign-in-1700000000000',data:()=>({kind:'sign-in',createdAt:1700000000000})}]});
 assert.match(text(pane),/Updated name/);assert.match(text(pane),/Mobile Chrome 125 · Android/);
 assert.equal(walk(pane).filter(n=>n.className==='p4f-session-card').length,1);
 assert.match(text(pane),/Session span 1h 0m/);
 const historyEvents=walk(pane).find(n=>n.className==='p4f-account-events');
 assert.match(text(historyEvents),/Profile saved/);
 assert.doesNotMatch(text(historyEvents),/Signed in|Chrome/);
 assert.equal(walk(pane).some(n=>n.tag==='button'&&text(n).trim()==='Sign-ins'),false);
});

test('session presence uses one document per browser auth session, throttles heartbeats, and records the sign-out request',async()=>{
 const m=mock();
 await m.tracker.login(m.account);assert.equal(await m.tracker.presence(m.account),true);assert.equal(await m.tracker.presence(m.account),true);
 assert.equal(m.writes.length,2);const session=m.writes[1];
 assert.match(session.ref,/^accountActivity\/student-id\/sessions\/[0-9a-f-]{36}$/);
 assert.equal(session.data.state,'active');assert.equal(session.data.lastSeen,'<server timestamp>');assert.equal(session.data.authTime,1700000000);
 assert.equal(session.data.browser,'Chrome');assert.equal(session.data.os,'Android');
 assert.equal(await m.tracker.presence({...m.account,uid:'wrong'}),false);
 await m.tracker.record('sign-out','Sign-out requested');
 assert.ok(m.writes.some(w=>w.ref===session.ref&&w.data.state==='signed-out'));
 assert.equal(await m.tracker.presence(m.account),false);
 m.changeAuth();assert.equal(await m.tracker.presence(m.account),true);assert.notEqual(m.writes.at(-1).ref,session.ref);
});
test('presence rules are owner-written and admin-only read, verify auth time and server timestamp',()=>{
 const block=read('firestore.rules').split('match /accountActivity/{uid}/sessions/{session} {')[1].split('// Append-only')[0];
 assert.match(block,/allow get, list: if idAdmin\(\)/);assert.match(block,/request.auth.uid == uid/);assert.match(block,/d.lastSeen == request.time/);assert.match(block,/d.authTime == request.auth.token.auth_time/);assert.match(block,/resource.data.state != 'signed-out'/);assert.match(block,/allow delete: if false/);
 assert.doesNotMatch(block,/allow read: if true|canReadStudentActivity/);
});

test('country is coarse, fetched once for concurrent sign-in and presence, not added to general activity',async()=>{
 let requests=0;
 const m=mock(async()=>{requests++;return 'IN'},Math.floor(Date.now()/1000));
 await Promise.all([m.tracker.login(m.account),m.tracker.presence(m.account)]);
 assert.equal(requests,1);assert.equal(m.writes.length,2);
 assert.ok(m.writes.every(x=>x.data.country==='IN'));
 await m.tracker.record('navigation','Opened page','Student dashboard');
 assert.equal('country' in m.writes.at(-1).data,false);
 const old=mock(async()=>'US');await old.tracker.login(old.account);await old.tracker.presence(old.account);
 assert.equal('country' in old.writes[0].data,false);assert.equal(old.writes[1].data.country,'US');
 const invalid=mock(async()=> '192.0.2.1',Math.floor(Date.now()/1000));await invalid.tracker.presence(invalid.account);
 assert.equal('country' in invalid.writes[0].data,false);
});
test('country edge endpoint returns only a valid coarse country and disables caching',async()=>{
 const {default:worker,countryCode}=await import('../session-country.mjs');
 assert.equal(countryCode('IN'),'IN');assert.equal(countryCode('XX'),null);assert.equal(countryCode('T1'),null);
 const r=await worker.fetch({url:'https://physics4fun.in/api/session-country',method:'GET',cf:{country:'IN',city:'Hyderabad',latitude:'17.4'}},{});
 assert.deepEqual(await r.json(),{country:'IN'});assert.match(r.headers.get('cache-control'),/no-store/);
 assert.equal((await worker.fetch({url:'https://physics4fun.in/api/session-country',method:'POST'},{})).status,405);
});
test('admin-only complimentary grants preserve payment records and participate in access checks',()=>{
 const rules=read('firestore.rules'),block=rules.split('match /subscriptionAccess/{uid} {')[1].split('match /subscriptions/{uid}')[0];
 assert.match(block,/allow create, update: if admin\(\)/);assert.match(block,/until is timestamp/);assert.match(block,/updatedAt == request.time/);assert.match(rules,/exists\(grant\) && get\(grant\).data.until > request.time/);
});
