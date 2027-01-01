const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../admin-activity.js'),'utf8');
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.parentNode=null;this.attributes={};this.dataset={};this.className='';this.textContent='';this.value='';this.isConnected=true;this.hidden=false;this.classList={add:(...v)=>{this.className=[this.className,...v].join(' ')}}}
 append(...nodes){for(const node of nodes){if(node.parentNode)node.parentNode.children=node.parentNode.children.filter(x=>x!==node);node.parentNode=this;this.children.push(node)}if(this.tag==='select'&&this.children.length===nodes.length)this.value=nodes[0]?.value||''}
 replaceChildren(...nodes){for(const node of this.children)node.parentNode=null;this.children=[];this.append(...nodes)}
 closest(selector){let item=this;while(item){if(selector.startsWith('.')&&item.className.split(' ').includes(selector.slice(1)))return item;item=item.parentNode}return null}
 setAttribute(k,v){this.attributes[k]=v}
 focus(){this.focused=true}
}
const nodes=n=>[n,...n.children.flatMap(nodes)],text=n=>nodes(n).map(x=>x.textContent).join(' ');
const exportMarker='g.P4FAdminActivity={render,notifications,directory,assignments,accountActivity};';
const env={document:{createElement:t=>new Node(t)},console};
vm.createContext(env);vm.runInContext(source.slice(0,source.indexOf(exportMarker))+'g.api={registeredTime,compareAccounts,peopleFilters,accountActivity,mergeSessionRecords,sessionState,sessionSpan,userReport,render};})(this);',env);
const {registeredTime,compareAccounts,peopleFilters,accountActivity,mergeSessionRecords,sessionState,sessionSpan,userReport,render}=env.api;
test('registered sort uses chronological dates and keeps missing dates last in both directions',()=>{
 const items=[{name:'Missing',createdAt:null},{name:'Newest',createdAt:{toMillis:()=>1800000000000}},{name:'Oldest',createdAt:1600000000000},{name:'Middle',createdAt:'2024-01-01T00:00:00Z'}];
 assert.equal(registeredTime({seconds:1700000000,nanoseconds:0}),1700000000000);
 assert.deepEqual(items.slice().sort((a,b)=>compareAccounts(a,b,'createdAt',1)).map(x=>x.name),['Oldest','Middle','Newest','Missing']);
 assert.deepEqual(items.slice().sort((a,b)=>compareAccounts(a,b,'createdAt',-1)).map(x=>x.name),['Newest','Middle','Oldest','Missing']);
});
test('admin status, grade, board and name/registration ID search combine; sort choice reports direction',()=>{
 const root=new Node('div'),items=[{name:'First',status:'active',grade:6,board:'CBSE',registrationId:'P4F-S-1'},{name:'Second',status:'disabled',grade:7,board:'CBSE',registrationId:'P4F-S-2'}];let changes=0,sort;
 const matches=peopleFilters(root,items,()=>changes++,{admin:true,onSort:(...args)=>sort=args});
 const control=label=>nodes(root).find(n=>n.attributes['aria-label']===label);
 assert.equal(items.filter(matches).length,2);assert.equal(nodes(root).includes(matches.searchButton),false);
 control('Account status').value='disabled';control('Account status').onchange();assert.deepEqual(items.filter(matches).map(x=>x.name),['Second']);
 control('Grade').value='6';assert.equal(items.filter(matches).length,0);control('Grade').value='';
 matches.searchButton.onclick();const search=control('Search accounts');assert.equal(search.focused,true);search.value='P4F-S-2';search.oninput();assert.deepEqual(items.filter(matches).map(x=>x.name),['Second']);
 matches.sortSelect.value='createdAt:-1';matches.sortSelect.onchange();assert.deepEqual(sort,['createdAt',-1]);assert.equal(changes,2);
});
test('selected user compact profile shows only additional known fields and registration time; empty activity count omitted',()=>{
 const root=new Node('div'),callbacks={},sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',onSnapshot:(p,options,cb)=>{assert.equal(options.includeMetadataChanges,true);callbacks[p]=cb;return ()=>{}}};
 accountActivity(root,{fs:sdk,db:{},uid:'s1',compact:true,profile:{name:'Student Example',createdAt:1700000000000,status:'active',role:'student',email:'student@example.com',contactEmail:'student@example.com',registrationId:'P4F-S-1',mobile:'1234567890',gender:'Female',board:'CBSE',grade:'10',country:'India',referralId:'P4F-R-1'}});
 const details=nodes(root).find(n=>n.tag==='dl');
 assert.match(text(root),/Registered:/);assert.match(text(details),/India/);assert.match(text(details),/P4F-R-1/);
 assert.doesNotMatch(text(details),/Student Example|Registration ID|Account type|Status|Sign-in email|Contact email|Mobile|Gender|Board|Class|Not recorded/);
 callbacks['users/s1']({exists:()=>true,data:()=>({contactEmail:'contact@example.com',createdAt:1700000000000})});assert.match(text(details),/contact@example.com/);
 const history=nodes(root).find(n=>n.className==='p4f-account-device-panel');const profile=nodes(root).find(n=>n.className==='p4f-account-profile-panel');assert.equal(history.hidden,true);assert.equal(profile.hidden,false);nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();assert.equal(history.hidden,false);assert.equal(profile.hidden,true);callbacks['accountActivity/s1/events']({docs:[]});
 assert.match(text(history),/No matching account events recorded/);assert.doesNotMatch(text(history),/0 of 0/);
});

test('session ledger has all history, active status, duration, and working last-24-hour and active filters',()=>{
 const root=new Node('div'),callbacks={},sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',onSnapshot:(p,options,cb)=>{assert.equal(options.includeMetadataChanges,true);callbacks[p]=cb;return ()=>{}}};
 accountActivity(root,{fs:sdk,db:{},uid:'s1',compact:true});
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();
 const now=Date.now(),session=(id,state,lastSeen,browser,start=now-3600000)=>({id,data:()=>({state,lastSeen,authTime:Math.floor(start/1000),device:'Mobile',browser,os:'Android'})});
 callbacks['accountActivity/s1/sessions']({docs:[session('a','active',now-60000,'Chrome'),session('b','active',now-30*60000,'Firefox'),session('c','signed-out',now-2000,'Edge'),session('d','active',now-25*3600000,'Safari',now-3*86400000)]});
 const ledger=()=>text(nodes(root).find(n=>n.className==='p4f-account-session-list'));
 const shown=ledger();
 assert.match(shown,/Active now \(1\)/);assert.match(shown,/Past sessions \(3\)/);assert.match(shown,/Chrome/);assert.match(shown,/Firefox/);assert.match(shown,/Sign-out requested/);assert.match(shown,/Safari/);assert.match(shown,/Session span 1d 23h 0m/);
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Last 24 hours').onclick();assert.doesNotMatch(ledger(),/Safari/);assert.match(ledger(),/Past sessions \(2\)/);
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Active').onclick();assert.match(ledger(),/Chrome/);assert.doesNotMatch(ledger(),/Firefox|Edge|Safari/);
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Profile details').onclick();assert.equal(nodes(root).find(n=>n.className==='p4f-account-device-panel').hidden,true);
});

test('merge combines matching auth events and legacy timestamp; preserves distinct simultaneous devices and unknown historical duration',()=>{
 const started=1700000000000;
 const current=mergeSessionRecords([
   {id:'phone',authTime:started/1000,lastSeen:started+2*86400000+3600000,state:'active',device:'Mobile',browser:'Chrome',os:'Android'},
   {id:'computer',authTime:started/1000,lastSeen:started+3600000,state:'active',device:'Desktop / laptop',browser:'Firefox',os:'Windows'}
 ],[
   {id:'login-phone',kind:'sign-in',session:'phone',authTime:started/1000,createdAt:started+60,device:'Mobile',browser:'Chrome'},
   {id:'logout-computer',kind:'sign-out',session:'computer',authTime:started/1000,createdAt:started+3700000},
   {id:'login-tablet',kind:'sign-in',session:'tablet',authTime:(started+1000)/1000,createdAt:started+1100,device:'Tablet',browser:'Safari',os:'iOS / iPadOS'}
 ],[
   {id:'sign-in-'+started,kind:'sign-in',createdAt:started+2000},
   {id:'sign-in-'+(started-100000),kind:'sign-in',createdAt:started-90000},
   {id:'sign-in-'+(started-300000),kind:'sign-in',createdAt:started-300000,recycled:true},
 ]);
 assert.equal(current.length,4);
 const phone=current.find(x=>x.id==='phone'),computer=current.find(x=>x.id==='computer'),tablet=current.find(x=>x.id==='tablet'),legacy=current.find(x=>x.id.startsWith('legacy:'));
 assert.equal(sessionSpan(phone),'2d 1h 0m');
 assert.equal(sessionState(phone,phone.lastSeen+60000),'active');
 assert.equal(sessionState(phone,phone.lastSeen+13*60000),'inactive');
 assert.equal(sessionState(computer,started+3800000),'signed-out');
 assert.equal(sessionSpan(computer),'1h 1m');
 assert.equal(sessionSpan(tablet),'Not recorded');
 assert.equal(sessionState(tablet),'unknown');
 assert.equal(legacy.startedAt,started-100000);
 assert.equal(sessionSpan(legacy),'Not recorded');
});

test('top-level user tabs contain only the appropriate content, identity appears only in Profile details',()=>{
 const root=new Node('div'),identity=new Node('div'),access=new Node('div'),learning=new Node('div');
 identity.textContent='Account identity';access.textContent='Account controls';learning.textContent='Mock review';
 const sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',onSnapshot:()=>()=>{}};
 accountActivity(root,{fs:sdk,db:{},uid:'u1',identityPanel:identity,accessPanel:access,learningPanel:learning});
 assert.equal(root.children[0].attributes.role,'tablist');
 const profile=root.children[1],activity=root.children[2];
 assert.equal(nodes(profile).includes(identity),true);assert.equal(nodes(activity).includes(identity),false);
 assert.equal(nodes(profile).includes(access),true);
 assert.equal(nodes(profile).includes(learning),false);
 assert.equal(nodes(activity).includes(learning),true);
 assert.equal(profile.hidden,false);assert.equal(activity.hidden,true);
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();
 assert.equal(profile.hidden,true);assert.equal(activity.hidden,false);
});

test('all session history shows older records in groups of 20, active records stay visible',()=>{
 const root=new Node('div'),callbacks={},sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',onSnapshot:(p,options,cb)=>{assert.equal(options.includeMetadataChanges,true);callbacks[p]=cb;return ()=>{}}};
 accountActivity(root,{fs:sdk,db:{},uid:'s1',compact:true});
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();
 const now=Date.now(),docs=Array.from({length:25},(_,i)=>({id:'session-'+i,data:()=>({state:'active',authTime:Math.floor((now-(i+2)*86400000)/1000),lastSeen:now-(i+1)*86400000,device:'Mobile',browser:'Chrome',os:'Android'})}));
 docs.push({id:'active-1',data:()=>({state:'active',authTime:Math.floor((now-3600000)/1000),lastSeen:now-1000,device:'Mobile',browser:'Chrome',os:'Android'})});
 callbacks['accountActivity/s1/sessions']({docs});
 callbacks['accountActivity/s1/events/auth-only']({docs:[]});
 callbacks['users/s1/activityHistory']({docs:[]});
 assert.equal(nodes(root).filter(n=>n.className==='p4f-session-card').length,21);
 const more=nodes(root).find(n=>n.className==='p4f-session-more');
 assert.equal(more.hidden,false);more.onclick();
 assert.equal(nodes(root).filter(n=>n.className==='p4f-session-card').length,26);
 assert.equal(more.hidden,true);
});


test('selected-user report uses selected account only and combines sign-ins without duplicates',async()=>{
 const now=Date.now(),uid='student-1',authTime=Math.floor((now-3600000)/1000),reads=[];
 const data={
  ['users/'+uid]:{name:'Example',registrationId:'S10001',role:'student',createdAt:now-86400000,status:'active',email:'student@example.com'},
  ['subscriptions/'+uid]:{startedAt:now-86400000},
  'billing/plans':{student:{enabled:false}},
  ['subscriptionAccess/'+uid]:{until:now+86400000}
 };
 const records={
  ['accountActivity/'+uid+'/sessions']:[{id:'session1',data:{authTime,state:'active',lastSeen:now,device:'Mobile',browser:'Chrome',browserVersion:'125',os:'Android',country:'IN'}}],
  ['accountActivity/'+uid+'/events']:[{id:'login1',data:{kind:'sign-in',session:'session1',authTime,createdAt:now-3600000,country:'IN'}},{id:'event1',data:{kind:'navigation',session:'session1',action:'Opened page',context:'Learning',createdAt:now-1000}}],
  ['users/'+uid+'/activityHistory']:[{id:'sign-in-'+authTime*1000,data:{kind:'sign-in',createdAt:now-3600000}},{id:'learn1',data:{kind:'learn',title:'Lesson',createdAt:now-5000}},{id:'hidden',data:{kind:'learn',title:'Deleted lesson',recycled:true}}],
  ['users/'+uid+'/dashboardAttempts']:[]
 };
 const fs={doc:(_, ...p)=>p.join('/'),collection:(_, ...p)=>p.join('/'),getDocFromServer:async p=>{reads.push(p);return {exists:()=>!!data[p],data:()=>data[p]}},getDocsFromServer:async p=>{reads.push(p);return {docs:(records[p]||[]).map(x=>({id:x.id,data:()=>x.data}))}}};
 const report=await userReport({fs,db:{},uid});
 assert.equal(report.partial,false);assert.match(report.filename,/S10001/);
 const rows=report.rows;assert.equal(rows.filter(r=>r[0]==='Sign-ins').length,1);
 assert.ok(rows.some(r=>r[0]==='Sign-ins'&&r.includes('India')&&r.includes('Android')));
 assert.ok(rows.some(r=>r[0]==='Account activity'&&r.includes('Opened page')));
 assert.ok(rows.some(r=>r[0]==='Subscription'&&r.includes('Complimentary access expiry')));
 assert.ok(rows.some(r=>r[0]==='Learning history'&&r.includes('Lesson')));
 assert.ok(rows.every(r=>r.length===rows[0].length));
 assert.doesNotMatch(JSON.stringify(rows),/Deleted lesson|student-1/);
 assert.ok(reads.every(p=>p==='billing/plans'||p.includes(uid)));
 const partial=await userReport({fs:{...fs,getDocsFromServer:async p=>{if(p.endsWith('/sessions'))throw Error('unavailable');return fs.getDocsFromServer(p)}},db:{},uid});
 assert.equal(partial.partial,true);assert.ok(partial.rows.some(r=>r[2]==='Device sessions'&&r[3].includes('Unavailable')));
});
test('admin sign-ins reuses one live ledger and toolbar contains deactivate and report controls',()=>{
 assert.match(source,/if\(unifiedSessions&&!sessionLedger\)delete filters.signin/);
 assert.match(source,/if\(filter==='signin'&&sessionLedger\)\{root.append\(sessionLedger.node\);return\}/);
 assert.match(source,/sessionLedger\?\.restore\(\);root.replaceChildren/);
 assert.match(source,/tools.append\(deactivate,download\)/);
 assert.match(source,/Reactivate account/);assert.match(source,/Deactivate account/);
 assert.match(source,/Download user report \(CSV\)/);
 assert.doesNotMatch(source,/const blockButton=btn/);
});


test('admin four-view workspace shows one content panel and parks all inactive device/account records',async()=>{
 const root=new Node('div'),pane=new Node('div');pane.className='activityInline';
 const callbacks={},fs={
  collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:(p,...q)=>q.includes('auth')?p+'/auth-only':p,orderBy:()=>'',limit:()=>'',where:(field,op)=>op==='in'?'auth':'legacy',
  getDocsFromServer:async()=>({docs:[]}),getDocFromServer:async()=>({data:()=>undefined}),
  onSnapshot:(p,opts,cb)=>{callbacks[p]=cb;return ()=>{}}
 };
 const profile={role:'student',name:'Example',status:'active'};
 const ledger=accountActivity(root,{fs,db:{},uid:'s1',profile,learningPanel:pane,compact:true});
 await render(pane,{fs,db:{},uid:'s1',profile,hideIdentity:true,canModerate:true,unifiedSessions:true,externalRecycle:true,sessionLedger:ledger});
 const nav=pane.children.find(x=>x.className.includes('p4f-admin-activity-nav'));
 assert.equal(pane.children[0],nav);assert.deepEqual(nav.children.map(x=>text(x).trim()),['Sign-ins','Visits','Mocks','Activity']);
 assert.equal(nav.children[0].attributes['aria-pressed'],'true');
 assert.equal(ledger.node.parentNode,pane);assert.equal(ledger.activityNode.parentNode.hidden,true);
 nav.children[1].onclick();assert.equal(ledger.node.parentNode.hidden,true);assert.equal(ledger.activityNode.parentNode.hidden,true);assert.match(text(pane),/No recorded activity/);
 pane.children[0].children[2].onclick();assert.match(text(pane),/No completed mock tests recorded/);assert.equal(ledger.node.parentNode.hidden,true);
 pane.children[0].children[3].onclick();assert.equal(ledger.activityNode.parentNode,pane);assert.equal(ledger.node.parentNode.hidden,true);
 pane.children[0].children[0].onclick();assert.equal(ledger.node.parentNode,pane);assert.equal(ledger.activityNode.parentNode.hidden,true);
 assert.equal(nodes(root).filter(n=>n.className.includes('p4f-account-sessions')).length,1);
 assert.doesNotMatch(text(pane),/Learning history|Audit Log/);
});
