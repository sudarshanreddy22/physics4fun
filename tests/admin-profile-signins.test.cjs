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
  get firstElementChild(){return this.children[0]||null}
  get lastElementChild(){return this.children.at(-1)||null}
  showModal(){this.open=true}
  close(){this.open=false;this.emit('close')}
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
  const context={document,console,Date,Intl,MathJax:{typesetPromise:async()=>{}},MutationObserver:Observer,P4FUI:{confirm:async()=>true},setInterval:()=>1,clearInterval(){}};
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

test('Admin Mocks uses three compact filters and expands one date-grouped assessment inline',async()=>{
  const {context,root}=setup(),old=new Date('2026-12-19T06:30:00+05:30').getTime(),recent=new Date('2026-12-30T19:07:00+05:30').getTime();
  const question={question:'What is the resistance?',options:['2 ohms','4 ohms','6 ohms','8 ohms'],answer:1,selected:0,correct:false,explanation:'Use Ohm’s law.'};
  const attempt=(id,title,chapter,time,score=0)=>snap(id,{date:time,data:JSON.stringify({title,chapter,board:'CBSE',grade:'10',testKey:id,score,total:1,seconds:15,items:[{...question,correct:score===1,selected:score===1?1:0}]})});
  const records=[attempt('a','Electricity · Grade 10 · Set 1','Electricity',recent,1),attempt('b','Electricity · Set 2','Electricity',recent-60000),attempt('c','Light · Set 1','Light',old,1)];
  const services={collection:(_,...keys)=>keys.join('/'),doc:(_,...keys)=>keys.join('/'),query:value=>value,orderBy(){},limit(){},getDocsFromServer:async ref=>({docs:ref.endsWith('dashboardAttempts')?records:[]}),getDocFromServer:async()=>({data:()=>({data:'[]'})})};
  const ledger={node:new Element('div'),restore(){},clearSession(){},bindSelector(){},setRange(){},isDeviceFiltered(){return false}};
  await context.P4FAdminActivity.render(root,{fs:services,db:{},uid:'sample',profile:account,hideIdentity:true,sessionLedger:ledger,canModerate:true,externalRecycle:true});
  root.querySelector('.p4f-admin-activity-nav').children[2].onclick();
  const cards=()=>root.querySelectorAll('.p4f-admin-mock-card'),days=()=>root.querySelectorAll('.p4f-admin-mock-day'),analysis=()=>root.querySelectorAll('.inlineMockAnalysis');
  assert.equal(days().length,2);assert.equal(cards().length,3);assert.equal(analysis().length,0);
  assert.doesNotMatch(root.textContent,/Grade 10|Chapter-wise performance|Mock-test-wise performance|Score progression|Completed attempts · day-wise|Last 10 scored|Today|7 days|30 days|Summary uses recorded attempts|Export/);
  assert.equal(root.querySelectorAll('.p4f-date-controls').length,0);
  const filters=()=>root.querySelector('.p4f-admin-mock-filters');assert.equal(filters().children.length,3);assert.equal(filters().querySelectorAll('.activityFieldLabel').length,0);
  cards()[0].onclick();assert.equal(analysis().length,1);assert.match(analysis()[0].textContent,/Correct|Incorrect|Unanswered|Time taken|Question-by-question review/);assert.equal(cards()[0].getAttribute('aria-expanded'),'true');
  assert.equal(analysis()[0].parentElement,cards()[0].parentElement);
  const review=analysis()[0].querySelector('.p4f-question-review');assert.equal(review.open,true);assert.equal(review.firstElementChild.hidden,false);review.ontoggle();
  assert.match(review.textContent,/What is the resistance\?|Correct · Selected|Use Ohm’s law/);
  cards()[1].onclick();assert.equal(analysis().length,1);assert.equal(cards()[0].getAttribute('aria-expanded'),'false');assert.equal(cards()[1].getAttribute('aria-expanded'),'true');
  cards()[1].onclick();assert.equal(analysis().length,0);
  const chosen=filters().children[0].children[0];chosen.value='electricity';chosen.onchange();assert.equal(cards().length,2);
  const exam=filters().children[1].children[0];exam.value=exam.children.find(o=>o.textContent.includes('Set 2')).value;exam.onchange();assert.equal(cards().length,1);assert.match(cards()[0].getAttribute('aria-label'),/Set 2/);assert.match(cards()[0].querySelector('.p4f-admin-mock-set').textContent,/02/);assert.equal(cards()[0].querySelector('.p4f-admin-mock-meta').firstElementChild.textContent,'07:06 PM');assert.equal(cards()[0].querySelector('.p4f-admin-mock-progress'),null);
  filters().children[2].onclick();let dialog=context.document.body.querySelector('.p4f-mock-date-dialog');assert.ok(dialog.open);
  assert.deepEqual(dialog.querySelector('.p4f-mock-date-presets').children.map(b=>b.textContent),['All dates','Today','Yesterday','7 days','30 days','Custom']);
  dialog.querySelector('.p4f-mock-date-presets').children[5].onclick();
  const dates=dialog.querySelector('.p4f-mock-date-fields').children.map(x=>x.children[1]);
  dates[0].value='2026-12-30';dates[1].value='2026-12-19';dialog.querySelector('.p4f-mock-date-actions').children[1].onclick();assert.match(dialog.textContent,/End date must be/);assert.equal(cards().length,1);
  dates[1].value='2026-12-30';dialog.querySelector('.p4f-mock-date-actions').children[1].onclick();assert.equal(cards().length,1);
  const resetChapter=filters().children[0].children[0];resetChapter.value='';resetChapter.onchange();assert.equal(cards().length,2);assert.equal(days().length,1);
  filters().children[2].onclick();dialog=context.document.body.querySelector('.p4f-mock-date-dialog');dialog.querySelector('.p4f-mock-date-presets').children[0].onclick();
  assert.equal(cards().length,3);assert.equal(days().length,2);
});

test('Worksheet tickets preserve recorded set identity and date presets include exact IST calendar days',async()=>{
  const {context,root}=setup();
  const now=new Date('2027-01-02T00:20:00+05:30').getTime();
  class FixedDate extends Date {constructor(...args){super(...(args.length?args:[now]))}static now(){return now}}
  context.Date=FixedDate;
  const attempt=(id,title,chapter,days,testId='',worksheet='')=>snap(id,{date:now-days*86400000,data:JSON.stringify({title,chapter,board:'CBSE',grade:'10',testKey:id,testId,worksheet,score:1,total:1,items:[]})});
  const records=[
    attempt('a','Electricity · Chapter Review · Set 1','Electricity',0,'cbse-g10|electricity|Chapter Review|Set 1'),
    attempt('b','Electricity · WS-2 · WS-3 · Set 4','Electricity',1,'cbse-g10|electricity|WS-2|WS-3 · Set 4'),
    attempt('c','Electricity · WS-2 · Set 4','Electricity',6,'cbse-g10|electricity|WS-2|Set 4'),
    attempt('d','Kinematics · Set 1','',8),
    attempt('e','Light · Chapter Review · Set 5','Light',29),
    attempt('f','Light · Set 2','Light',30),
    attempt('g','Exponents and Powers · WS-2 · WS-3 · Set 2','Exponents and Powers',31)
  ];
  const services={collection:(_,...keys)=>keys.join('/'),doc:(_,...keys)=>keys.join('/'),query:value=>value,orderBy(){},limit(){},getDocsFromServer:async ref=>({docs:ref.endsWith('dashboardAttempts')?records:[]}),getDocFromServer:async()=>({data:()=>({data:'[]'})})};
  const ledger={node:new Element('div'),restore(){},clearSession(){},bindSelector(){},setRange(){},isDeviceFiltered(){return false}};
  await context.P4FAdminActivity.render(root,{fs:services,db:{},uid:'sample',profile:account,hideIdentity:true,sessionLedger:ledger,canModerate:true,externalRecycle:true});
  root.querySelector('.p4f-admin-activity-nav').children[2].onclick();
  const cards=()=>root.querySelectorAll('.p4f-admin-mock-card'),names=()=>cards().map(c=>c.getAttribute('aria-label'));
  assert.match(names()[0],/Electricity · Review · Set 1/);
  assert.match(names()[1],/Electricity · WS-3 · Set 4/);assert.doesNotMatch(names()[1],/WS-2/);
  assert.match(names()[2],/Electricity · WS-2 · Set 4/);
  assert.match(names()[3],/Kinematics · Set 1/);assert.doesNotMatch(names()[3],/WS-/);
  assert.match(names()[6],/Worksheet unclear · Set 2/);
  assert.equal(cards()[1].querySelector('.p4f-admin-mock-set').textContent,'SET 04');
  assert.equal(cards()[1].querySelector('.p4f-admin-mock-progress'),null);
  assert.equal(cards()[1].querySelector('.p4f-admin-mock-meta').firstElementChild.textContent,'12:20 AM');
  assert.equal(cards()[1].querySelector('.p4f-admin-mock-meta').children[1].textContent,'WS-3');
  assert.match(cards()[1].getAttribute('aria-label'),/12:20 AM/);
  const labels=root.querySelector('.p4f-admin-mock-filters').children[1].children[0].children.map(o=>o.textContent);
  assert.ok(labels.includes('Electricity · WS-2 · Set 4'));assert.ok(labels.includes('Electricity · WS-3 · Set 4'));
  const choose=key=>{root.querySelector('.p4f-mock-date-trigger').onclick();const dialog=context.document.body.querySelector('.p4f-mock-date-dialog');dialog.querySelector('.p4f-mock-date-presets').children.find(b=>b.dataset.preset===key).onclick()};
  choose('1');assert.equal(cards().length,1);assert.match(names()[0],/Review · Set 1/);
  choose('yesterday');assert.equal(cards().length,1);assert.match(names()[0],/WS-3 · Set 4/);
  choose('7');assert.equal(cards().length,3);choose('30');assert.equal(cards().length,5);choose('all');assert.equal(cards().length,7);
});
