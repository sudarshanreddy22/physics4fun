const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','admin-activity.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'..','admin.html'),'utf8');
class Element {
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attributes={};this.hidden=false;this.className='';this.value='';this.own='';this.style={setProperty(){}};this.classList={add:(...names)=>this.className+=' '+names.join(' '),contains:n=>this.className.split(/\s+/).includes(n),remove:n=>this.className=this.className.split(/\s+/).filter(x=>x!==n).join(' ')};this.listeners={}}
  get childNodes(){return this.children}
  get parentElement(){return this.parentNode}
  get isConnected(){return this.tagName==='BODY'||!!this.parentNode?.isConnected}
  get textContent(){return this.own+this.children.map(x=>x.textContent).join(' ')}
  set textContent(value){this.own=String(value);this.children=[]}
  append(...items){for(const item of items){item.remove();item.parentNode=this;this.children.push(item)}}
  prepend(...items){for(const item of items.reverse()){item.remove();item.parentNode=this;this.children.unshift(item)}}
  replaceChildren(...items){for(const child of this.children)child.parentNode=null;this.children=[];this.own='';this.append(...items)}
  remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null}}
  setAttribute(k,v){this.attributes[k]=String(v)}
  getAttribute(k){return this.attributes[k]}
  removeAttribute(k){delete this.attributes[k]}
  addEventListener(k,v){(this.listeners[k]??=[]).push(v)}
  emit(k,event={target:this}){for(const cb of this.listeners[k]||[])cb(event)}
  querySelectorAll(selector){return descendants(this).filter(n=>matches(n,selector))}
  querySelector(selector){return this.querySelectorAll(selector)[0]||null}
  closest(selector){return matches(this,selector)?this:this.parentNode?.closest(selector)||null}
  focus(){}
}
function descendants(node){return node.children.flatMap(n=>[n,...descendants(n)])}
function matches(node,selector){if(selector.startsWith('.'))return node.classList.contains(selector.slice(1));if(selector==='[data-p4f-profile-save]')return !!node.dataset.p4fProfileSave;if(selector==='button[aria-pressed]')return node.tagName==='BUTTON'&&'aria-pressed' in node.attributes;return false}
function setup(){
  const body=new Element('body'),head=new Element('head'),root=new Element('div');body.append(root);
  const document={body,head,createElement:tag=>new Element(tag),getElementById:()=>null,querySelectorAll:s=>body.querySelectorAll(s)};
  class Observer{observe(){}disconnect(){}}
  const context={document,console,Date,Intl,MutationObserver:Observer,P4FUI:{confirm:async()=>true},setInterval:()=>1,clearInterval(){}};
  context.window=context;
  // The unrelated learning-history renderer is not part of these profile tests.
  vm.runInNewContext(source.replace('if(mode!==\'schools\'||role===\'admin\')render(pane,options);return;', 'return;'),context);
  return {context,root};
}
const account={name:'Sample student',email:'sample@example.test',role:'student',status:'active',grade:'9',board:'CBSE',gender:'female',state:'Andhra Pradesh',country:'India',registrationId:'S00123'};
const snap=(id,value)=>({id,data:()=>value});
test('Admin profile facts and sign-in list are concise and preserve available metadata',()=>{
  const {context,root}=setup(),callbacks={};
  const services={collection:(_,...keys)=>keys.join('/'),doc:(_,...keys)=>keys.join('/'),query:(value)=>value,where(){},orderBy(){},limit(){},onSnapshot:(ref,opt,accept)=>{(callbacks[ref]??=[]).push(accept);return ()=>{}}};
  const identity=new Element('div'),editor=new Element('div');editor.hidden=true;
  const ledger=context.P4FAdminActivity.accountActivity(root,{fs:services,db:{},uid:'sample',profile:account,compact:true,identityPanel:identity,accessPanel:editor});
  assert.match(root.textContent,/Female/);assert.match(root.textContent,/CBSE/);assert.match(root.textContent,/Andhra Pradesh/);assert.match(root.textContent,/Not provided/);
  root.querySelectorAll('.p4f-account-tabs')[0].children[1].onclick();
  const now=Date.now(),authTime=Math.floor((now-600000)/1000);
  callbacks['accountActivity/sample/sessions'][0]({docs:[snap('device',{device:'Mobile',browser:'Chrome',os:'Android',state:'active',authTime,lastSeen:now-1000,country:'IN'})]});
  callbacks['accountActivity/sample/events'].at(-1)({docs:[snap('login',{kind:'sign-in',session:'device',authTime,country:'IN'})]});
  callbacks['users/sample/activityHistory'][0]({docs:[snap('sign-in-'+Math.floor((now-86400000)/1000),{kind:'sign-in',createdAt:now-86400000})]});
  const signins=ledger.node.textContent;
  assert.match(signins,/Mobile/);assert.match(signins,/Active now/);assert.match(signins,/India/);assert.match(signins,/IST/);assert.match(signins,/Unknown device/);assert.match(signins,/Past sign-ins/);
  assert.doesNotMatch(signins,/Device sessions|All times are IST|All sessions|Last 24 hours|Browser \/ OS not recorded|Status unknown/);
  const legacy=ledger.node.querySelectorAll('.p4f-session-card').find(n=>n.textContent.includes('Unknown device'));
  assert.doesNotMatch(legacy.textContent,/Session span|Last seen|Sign-in country/);
});
test('Modify lazily opens the editor, Save remains available on failed/cancelled saves, and Cancel hides it',async()=>{
  const {context,root}=setup();const services={collection:(_,...keys)=>keys.join('/'),doc:(_,...keys)=>keys.join('/'),getDocsFromServer:async()=>({docs:[snap('sample',account)]}),onSnapshot:()=>()=>{}};
  let opened=0,saveAttempts=0,success=false,editor;
  context.p4fAccountControls=async()=>{
    opened++;editor=new Element('div');const actions=new Element('div'),save=new Element('button');
    save.dataset.p4fProfileSave='true';save.onclick=async()=>{saveAttempts++;if(success)editor.emit('p4f-profile-saved')};actions.append(save);editor.append(actions);return editor;
  };
  await context.P4FAdminActivity.directory(root,{fs:services,db:{},uid:'admin',role:'admin',selectedUid:'sample'});
  const find=c=>root.querySelector(c),save=()=>find('.p4f-profile-save');
  assert.equal(opened,0);assert.equal(find('.p4f-user-access').hidden,true);assert.equal(save().hidden,true);
  await find('.p4f-profile-modify').onclick();assert.equal(opened,1);assert.equal(find('.p4f-user-access').hidden,false);assert.equal(save().hidden,false);assert.equal(save().disabled,false);
  await save().onclick();assert.equal(saveAttempts,1);assert.equal(find('.p4f-user-access').hidden,false);assert.equal(save().disabled,false);
  await find('.p4f-profile-cancel').onclick();assert.equal(find('.p4f-user-access').hidden,true);assert.equal(save().hidden,true);
  await find('.p4f-profile-modify').onclick();success=true;await save().onclick();await new Promise(resolve=>setImmediate(resolve));
  assert.equal(saveAttempts,2);assert.equal(find('.p4f-user-access').hidden,true);assert.equal(save().hidden,true);
  assert.match(html,/if\(Object\.keys\(patch\)\.length\)await update\(patch\);if\(controls\.closest\('\.p4f-user-access'\)\)\{controls\.dispatchEvent\(new CustomEvent\('p4f-profile-saved'\)\)\}/);
});
