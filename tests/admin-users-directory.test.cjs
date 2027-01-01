const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../admin-activity.js'),'utf8');
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.dataset={};this.className='';this.textContent='';this.value='';this.isConnected=true;this.hidden=false;this.classList={add:(...v)=>{this.className=[this.className,...v].join(' ')}}}
 append(...nodes){this.children.push(...nodes);if(this.tag==='select'&&this.children.length===nodes.length)this.value=nodes[0]?.value||''}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attributes[k]=v}
 focus(){this.focused=true}
}
const nodes=n=>[n,...n.children.flatMap(nodes)],text=n=>nodes(n).map(x=>x.textContent).join(' ');
const exportMarker='g.P4FAdminActivity={render,notifications,directory,assignments,accountActivity};';
const env={document:{createElement:t=>new Node(t)},console};
vm.createContext(env);vm.runInContext(source.slice(0,source.indexOf(exportMarker))+'g.api={registeredTime,compareAccounts,peopleFilters,accountActivity};})(this);',env);
const {registeredTime,compareAccounts,peopleFilters,accountActivity}=env.api;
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
 const root=new Node('div'),callbacks={},sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:p=>p,orderBy:()=>'',limit:()=>'',where:()=>'',onSnapshot:(p,cb)=>{callbacks[p]=cb;return ()=>{}}};
 accountActivity(root,{fs:sdk,db:{},uid:'s1',compact:true,profile:{name:'Student Example',createdAt:1700000000000,status:'active',role:'student',email:'student@example.com',contactEmail:'student@example.com',registrationId:'P4F-S-1',mobile:'1234567890',gender:'Female',board:'CBSE',grade:'10',country:'India',referralId:'P4F-R-1'}});
 const details=nodes(root).find(n=>n.tag==='dl');
 assert.match(text(root),/Registered:/);assert.match(text(details),/India/);assert.match(text(details),/P4F-R-1/);
 assert.doesNotMatch(text(details),/Student Example|Registration ID|Account type|Status|Sign-in email|Contact email|Mobile|Gender|Board|Class|Not recorded/);
 callbacks['users/s1']({exists:()=>true,data:()=>({contactEmail:'contact@example.com',createdAt:1700000000000})});assert.match(text(details),/contact@example.com/);
 const history=nodes(root).find(n=>n.className==='p4f-account-device-panel');const profile=nodes(root).find(n=>n.className==='p4f-account-profile-panel');assert.equal(history.hidden,true);assert.equal(profile.hidden,false);nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();assert.equal(history.hidden,false);assert.equal(profile.hidden,true);callbacks['accountActivity/s1/events']({docs:[]});
 assert.match(text(history),/No matching account events recorded/);assert.doesNotMatch(text(history),/0 of 0/);
});

test('session tab separates active, inactive and sign-out-requested devices in the last 24 hours',()=>{
 const root=new Node('div'),callbacks={},sdk={collection:(_, ...p)=>p.join('/'),doc:(_, ...p)=>p.join('/'),query:p=>p,orderBy:()=>'',limit:()=>'',where:()=>'',onSnapshot:(p,cb)=>{callbacks[p]=cb;return ()=>{}}};
 accountActivity(root,{fs:sdk,db:{},uid:'s1',compact:true});
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Activity & devices').onclick();
 const now=Date.now(),session=(id,state,lastSeen,browser)=>({id,data:()=>({state,lastSeen,authTime:Math.floor((now-3600000)/1000),device:'Mobile',browser,os:'Android'})});
 callbacks['accountActivity/s1/sessions']({docs:[session('a','active',now-60000,'Chrome'),session('b','active',now-30*60000,'Firefox'),session('c','signed-out',now-2000,'Edge'),session('d','active',now-25*3600000,'Safari')]});
 const shown=text(nodes(root).find(n=>n.className==='p4f-account-session-list'));
 assert.match(shown,/Active now \(1\)/);assert.match(shown,/Other sessions \(2\)/);assert.match(shown,/Chrome/);assert.match(shown,/Firefox/);assert.match(shown,/Sign-out requested/);assert.doesNotMatch(shown,/Safari/);
 nodes(root).find(n=>n.tag==='button'&&text(n).trim()==='Profile details').onclick();assert.equal(nodes(root).find(n=>n.className==='p4f-account-device-panel').hidden,true);
});
