const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../account-profile.js');
test('registration location requires a valid Indian state or a named other country',()=>{
 for(const state of A.indianStates)assert.deepEqual(A.registrationLocation('India','',state,''),{country:'India',state});
 assert.deepEqual(A.registrationLocation('Other',' Canada ','Delhi',' Ontario '),{country:'Canada',state:'Ontario'});
 assert.deepEqual(A.registrationLocation('Other','Singapore','',''),{country:'Singapore',state:''});
 for(const state of ['', 'Not a state'])assert.throws(()=>A.registrationLocation('India','',state,''),/state/);
 for(const country of ['','Other','other','India',' india ','x'.repeat(101)])assert.throws(()=>A.registrationLocation('Other',country,'',''),/country/);
 assert.throws(()=>A.registrationLocation('Other','Canada','','x'.repeat(101)),/State/);
});
test('registration routes reuse one form and creation rules only add validated location fields',()=>{
 const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8'),index=read('index.html'),rules=read('firestore.rules');
 for(const prefix of ['p4f','p4fGoogle']){
  for(const key of ['Country','CountryName','State','Region'])assert.match(index,new RegExp('id="'+prefix+key+'"'));
  assert.match(index,new RegExp('name="'+prefix+'Gender" value="Prefer not to say"'));
 }
 assert.match(index,/A\.registrationLocation\(/);assert.match(index,/\.\.\.locationData\(p\),createdAt/);
 assert.match(index,/Object\.assign\(data,personalData\([\s\S]*?locationData\(/);
 assert.match(rules,/hasOnly\(\['name','representative','email','mobile','board','address','udise','status','createdAt','country','state'\]\)\s*&& validProfileLocation/);
 assert.match(rules,/hasOnly\(\['name','email','role','status','createdAt','board','grade','gender','mobile','country','state','referralCodeUsed','referralInviteToken'\]\)\s*&& validReferralAtRegistration\(request\.resource\.data,uid\)\s*&& validProfileLocation/);
 assert.match(rules,/request\.resource\.data\.status == \(request\.resource\.data\.role == 'teacher' \? 'pending' : 'active'\)/);
 assert.match(read('signin.html'),/location\.assign\('\/\?mode=register'\)/);
 assert.match(read('dashboard-home.js'),/\['profileSummary','adminProfile','settings'\]\.includes\(id\)\?'accountProfile'/);
 assert.match(read('dashboard-tools.js'),/function settingsPage\(parent\)\{profilePage\(parent\)\}/);
 assert.match(read('school.html'),/A\.row\('Profile & settings'/);
});
function dom(){
 class El {
  constructor(tag,text='',value=''){this.tag=tag;this.textContent=text;this.value=value;this.children=[];this.attrs={};this.dataset={};this.className='';this.events={};this.style={};this.classList={add:n=>{this.className+=' '+n},toggle:(n,on)=>{this.className=this.className.split(' ').filter(x=>x!==n).join(' ')+(on?' '+n:'')}}}
  append(...nodes){for(const child of nodes){if(child.parent)child.remove();child.parent=this;this.children.push(child)}}
  insertBefore(child,ref){if(child.parent)child.remove();child.parent=this;this.children.splice(this.children.indexOf(ref),0,child)}
  replaceChildren(...children){for(const x of this.children)x.parent=null;this.children=[];this.append(...children)}
  remove(index){if(typeof index==='number'){this.children.splice(index,1);return}if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
  setAttribute(k,v){this.attrs[k]=String(v)}
  setCustomValidity(v){this.validity=v}
  addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
  get isConnected(){return this===body||!!this.parent?.isConnected}
  querySelectorAll(s){const parts=s.split(',');const match=node=>parts.some(p=>{if(p==='input:checked')return node.tag==='input'&&node.checked;if(p==='.p4fa-picture-dialog[open]')return node.className.includes('p4fa-picture-dialog')&&node.open;if(p[0]==='.')return node.className.split(' ').includes(p.slice(1));return node.tag===p});const results=[];for(const node of this.children){if(match(node))results.push(node);results.push(...node.querySelectorAll(s))}return results}
  querySelector(s){return this.querySelectorAll(s)[0]||null}
  focus(){this.focused=true}
  showModal(){this.open=true}
  close(){this.open=false;for(const f of this.events.close||[])f()}
 }
 const body=new El('body');
 return {body,El,createElement:t=>new El(t),createElementNS:(ns,t)=>Object.assign(new El(t),{namespaceURI:ns}),querySelector:s=>body.querySelector(s)};
}
test('all role profiles render in one page; avatar gallery appears only in the modal and closes cleanly',async()=>{
 const old={document:global.document,Option:global.Option,MutationObserver:global.MutationObserver};
 global.document=dom();global.Option=class{constructor(text,value){return new global.document.El('option',text,value)}};global.MutationObserver=class{observe(){}disconnect(){}};
 const snapshot={exists:()=>false,data:()=>({}),metadata:{hasPendingWrites:false,fromCache:false}};
 try{
  for(const role of ['student','teacher','school','admin']){
   const root=document.createElement('div');document.body.append(root);
   const ctx={role,uid:role,db:{},account:{email:'test@example.com',providerData:[{providerId:'password'}]},profile:{name:'Test',board:'CBSE',grade:'6'},storage:{getItem:()=>null,setItem(){}},fs:{doc:()=>'',getDoc:async()=>snapshot,onSnapshot:(_,cb)=>{cb(snapshot);return ()=>{}}}};
   const wrap=A.profile(root,ctx,info=>info.append(document.createElement('span')),settings=>A.card(settings,'Preferences'));
   assert.equal(wrap.id,'p4faAccountPage');
   assert.equal(wrap.className.split(' ').includes('p4fa-profile'),false,'legacy two-column wrapper must never be present');
   assert.deepEqual(wrap.children.map(n=>n.className.split(' ').at(-1)),['p4fa-account-hero','p4fa-account-list']);
   assert.equal(wrap.querySelector('.p4fa-edit-picture').parent,wrap.children[0]);
   assert.equal(wrap.querySelector('.p4fa-account-grid'),null);
   const panels=wrap.querySelectorAll('.p4fa-section-content'),toggles=wrap.querySelectorAll('.p4fa-section-toggle');
   assert.equal(panels.length,role==='admin'?4:5);assert.ok(panels.every(p=>p.hidden));
   toggles[0].onclick();assert.equal(panels[0].hidden,false);assert.equal(toggles[0].attrs['aria-expanded'],'true');
   toggles[1].onclick();assert.equal(panels[0].hidden,true);assert.equal(panels[1].hidden,false);
   toggles[1].onclick();assert.ok(panels.every(p=>p.hidden));
   assert.equal(wrap.querySelectorAll('.p4fa-security-card').length,1);
   assert.ok(wrap.querySelectorAll('.p4fa-disclosure').every(n=>n.parent===wrap.querySelector('.p4fa-security-card')));
   assert.equal(wrap.querySelector('.p4fa-profile-tabs'),null);
   assert.equal(wrap.querySelector('.p4fa-avatars'),null);
   assert.ok(wrap.querySelector('.p4fa-personal-form'));
   assert.equal(!!wrap.querySelector('.p4fa-academic-form'),role!=='admin');
   assert.equal(wrap.querySelectorAll('.p4fa-disclosure').length,2);
   assert.ok(wrap.querySelector('.p4fa-account-list'));
   const edit=wrap.querySelector('.p4fa-edit-picture');edit.onclick();
   let dialog=document.querySelector('.p4fa-picture-dialog[open]');assert.ok(dialog);assert.equal(dialog.querySelectorAll('.p4fa-avatar-option').length,20);
   assert.equal(A.openAvatarDialog(ctx,edit),dialog);
   dialog.close();assert.equal(document.querySelector('.p4fa-picture-dialog[open]'),null);assert.equal(edit.focused,true);
   root.remove();await Promise.resolve();
  }
 }finally{Object.assign(global,old)}
});

test('account layout is isolated from dashboard-wide grid and button defaults',()=>{
 const css=fs.readFileSync(path.join(__dirname,'..','account-profile.css'),'utf8');
 const rule=selector=>{const start=css.indexOf(selector+'{');assert.ok(start>=0,selector);return css.slice(start,css.indexOf('}',start))};
 const root=rule('html body #p4faAccountPage');
 for(const declaration of ['display:flex!important','flex-direction:column!important','grid-template-columns:none!important','width:100%!important'])assert.ok(root.includes(declaration),declaration);
 assert.match(rule('html body #p4faAccountPage>:is(.p4fa-account-hero,.p4fa-account-grid,.p4fa-account-settings)'),/width:100%!important/);
 assert.match(rule('html body #p4faAccountPage .p4fa-edit-picture'),/width:auto!important/);
 assert.match(rule('html body #p4faAccountPage .p4fa-account-identity strong'),/white-space:nowrap!important/);
 const control=rule('html body #p4faAccountPage .p4fa-form :is(input:not([type=radio]),select)');
 assert.match(control,/display:block!important/);assert.match(control,/white-space:nowrap!important/);
 assert.match(css,/@media\(max-width:740px\)[\s\S]*?grid-template-columns:minmax\(0,1fr\)!important/);
 assert.match(css,/@container \(max-width:650px\)[\s\S]*?grid-template-columns:minmax\(0,1fr\)!important/);
});

test('new account page is a compact single-column list and service consent is isolated',()=>{
 const css=fs.readFileSync(path.join(__dirname,'..','account-profile.css'),'utf8');
 const rule=selector=>{const start=css.indexOf(selector+'{');assert.ok(start>=0,selector);return css.slice(start,css.indexOf('}',start))};
 assert.match(rule('html body #p4faAccountPage.p4fa-account-v2 .p4fa-account-list'),/flex-direction:column!important/);
 assert.match(rule('html body #p4faAccountPage.p4fa-account-v2 .p4fa-section-content[hidden]'),/display:none!important/);
 assert.match(rule('html body #p4faAccountPage.p4fa-account-v2 #p4fSettingsServices'),/flex-direction:column!important/);
 const consent=rule('html body #p4faAccountPage.p4fa-account-v2 #p4fSettingsServices label.ps-gemini-confirm'),checkbox=rule('html body #p4faAccountPage.p4fa-account-v2 #p4fSettingsServices #ps-gemini-free');
 assert.match(consent,/grid-template-columns:20px minmax\(0,1fr\)!important/);
 for(const prop of ['width','height','min-width','min-height','max-width','max-height'])assert.ok(checkbox.includes(prop+':18px!important'),prop);
});

test('each profile row has its own violet relief artwork and unique gradient IDs',()=>{
 const old=global.document;global.document=dom();
 try{
  const keys=['profile','book','shield','id','settings','link','wallet'],images=keys.map(k=>A.accountIcon(k));
  assert.ok(images.every(x=>x.className.includes('p4fa-art-icon')));
  const markup=images.map(x=>x.children[0].innerHTML);
  assert.equal(new Set(markup).size,keys.length);
  const ids=markup.flatMap(x=>Array.from(x.matchAll(/id="([^"]+)"/g),m=>m[1]));
  assert.equal(ids.length,keys.length*2);assert.equal(new Set(ids).size,ids.length);
  for(const x of markup){assert.match(x,/#8b4ce5/);assert.doesNotMatch(x,/https?:\/\//)}
 }finally{global.document=old}
});
test('compact profile and drawer rules avoid old tiled heights, keep camera visible, and scope filter layout',()=>{
 const css=fs.readFileSync(path.join(__dirname,'..','account-profile.css'),'utf8');
 const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
 const r=selector=>{const pos=css.indexOf(selector+'{');assert.ok(pos>=0,selector);return css.slice(pos,css.indexOf('}',pos))};
 assert.match(r('html body #p4faAccountPage.p4fa-account-v2 .p4fa-account-list'),/gap:0!important/);
 assert.match(r('html body #p4faAccountPage.p4fa-account-v2 button.p4fa-section-toggle'),/min-height:52px!important/);
 assert.match(r('html body #p4faAccountPage.p4fa-account-v2 .p4fa-edit-picture svg:not(.p4f-ui-glyph):not(.p4f-filled-art) path'),/stroke:#5b24ad!important/);
 assert.match(r('html body #workspaceNav#workspaceNav.p4fa-menu-v3 #accountMenu .p4f-menu-identity'),/grid-template-columns:51px minmax\(0,1fr\)!important/);
 assert.match(r('html body #workspaceNav#workspaceNav.p4fa-menu-v3 #p4fDrawerClose'),/z-index:20!important/);
 assert.match(r('html body #workspaceNav#workspaceNav.p4fa-menu-v3 #p4fLibraryMenu:has(#profile-p4fBoardSelect):has(#profile-p4fClassSelect)'),/grid-template-columns:minmax\(0,1.55fr\) minmax\(0,1fr\)!important/);
 assert.match(read('workspace-learning.js'),/Learning filters/);
 assert.match(read('workspace-learning.js'),/sel\.onchange=\(\)=>\{source\.value=sel\.value;source\.dispatchEvent/);
 assert.match(read('dashboard-tools.js'),/person\.append\(roleText\)/);
 assert.match(read('school.html'),/p4fa-school-drawer-v3/);
 for(const f of ['admin.html','teacher.html','student.html','school.html'])assert.match(read(f),/account-profile\.css\?v=20261229\.polished2/);
});
