'use strict';
// Dependency-free DOM harness: exercises real event handlers, not visual rendering.
const assert=require('node:assert/strict');
class Node{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.parent=null;this._text='';this.dataset={};this.attributes={};this.className='';this.value='';this.classList={add:(s)=>this.className+=' '+s}}
 set textContent(t){this._text=String(t);this.replaceChildren()}get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children=n.parent.children.filter(x=>x!==n);n.parent=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attributes[k]=v}
 get lastChild(){return this.children[this.children.length-1]}
 get isConnected(){return !!(this===host||this.parent?.isConnected)}
 getContext(){return new Proxy({},{get(o,k){return o[k]??(()=>{})},set(o,k,v){o[k]=v;return true}})}
}
const host=new Node('main'),local=new Map();
global.window=global;
global.document={createElement:t=>new Node(t)};
global.localStorage={getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)};
global.P4FMathsCore=require('../maths4physics-core.js');
require('../maths4physics.js');
const find=(root,p)=>{const a=[];function visit(n){if(p(n))a.push(n);n.children.forEach(visit)}visit(root);return a};
const cls=(s)=>find(host,n=>n.className.split(' ').includes(s));
const btn=(s)=>find(host,n=>n.tagName==='BUTTON'&&n.textContent===s)[0];
const wait=()=>new Promise(r=>setImmediate(r));
(async()=>{
 const events=[];
 const ctx={uid:'qa-student',role:'student',profile:{board:'CBSE',grade:'8'},current:()=>true,db:{},fs:{doc:()=>({}),collection:()=>({}),where:()=>({}),query:()=>({}),getDoc:async()=>({exists:()=>false}),getDocs:async()=>({docs:[]})},record:async(...args)=>{events.push(args);return true}};
 P4FMaths.mount(host,ctx);
 assert.equal(cls('m4-tile').length,31);
 assert.equal(cls('m4-group').length,3);
 assert.equal(cls('m4-stat').length,0);
 const art=cls('m4-icon').map(n=>n.innerHTML);
 assert.equal(art.length,31);assert.equal(new Set(art.map(a=>a.replace(/m4Art\d+/g,'id'))).size,31);
 assert.equal(new Set(art.map(a=>a.match(/id="(m4Art\d+V)"/)[1])).size,31);
 assert.ok(art.every(a=>a.includes('<svg')&&a.includes('linearGradient')));
 btn('Advanced').onclick();assert.equal(cls('m4-tile').length,3);
 btn('All').onclick();assert.equal(cls('m4-tile').length,31);
 const search=find(host,n=>n.tagName==='INPUT'&&n.type==='search')[0];
 search.value='vector addition';search.oninput();assert.equal(cls('m4-tile').length,1);
 cls('m4-tile')[0].onclick();assert.ok(cls('m4-lesson-art').length);
 btn('←').onclick();
 assert.equal(cls('m4-tile').length,1);
 const restored=find(host,n=>n.tagName==='INPUT'&&n.type==='search')[0];assert.equal(restored.value,'vector addition');
 restored.value='';restored.oninput();assert.equal(cls('m4-tile').length,31);
 for(let i=0;i<31;i++){
  const tile=cls('m4-tile')[i];tile.onclick();
  if(tile.attributes['data-topic']==='tables'){
   const selects=find(host,n=>n.tagName==='SELECT');selects[0].value='20';selects[0].onchange();selects[1].value='20';selects[1].onchange();
   assert.equal(cls('m4-table-row').length,20);cls('m4-table-row')[19].onclick();assert.equal(cls('m4-formula')[0].textContent,'20 × 20 = 400');
  }else{
   const range=find(host,n=>n.tagName==='INPUT'&&n.type==='range')[0];assert.ok(range);range.value=range.max;range.oninput();assert.ok(cls('m4-formula')[0].textContent);btn('Reset').onclick();
  }
  btn('←').onclick();
 }
 cls('m4-tile').find(n=>n.attributes['data-topic']==='integers').onclick();btn('Play').onclick();
 for(let i=0;i<5;i++){cls('m4-option')[0].onclick();btn(i===4?'See results':'Next question →').onclick()}
 assert.ok(cls('m4-score').length);await wait();await wait();
 assert.equal(events.length,1);assert.equal(events[0][0],'learn');assert.equal(events[0][1].format,'Maths4Physics challenge');
 assert.ok(Number.isInteger(JSON.parse(local.get('p4f-maths:qa-student')).best.integers));
 host.replaceChildren();
 const calls=[];
 const teacher={uid:'qa-teacher',role:'teacher',profile:{},current:()=>true,db:{},fs:{collection:(_, ...p)=>p.join('/'),where:(...a)=>a,query:r=>r,getDocs:async r=>{calls.push(r);return {docs:r.includes('teachingAssignments')?[{id:'assigned',data:()=>({name:'Assigned Student',grade:'8'})}]:[{id:'g',data:()=>({kind:'learn',format:'Maths4Physics challenge',count:4,title:'Maths4Physics · Signed numbers · 4/5'})}]}}}};
 const headers=[];teacher.mathsHeader=(name,back,art)=>headers.push({name,back,art});
 P4FMaths.mount(host,teacher);
 assert.equal(btn('Student progress'),undefined);assert.equal(calls.length,0);
 cls('m4-tile').find(n=>n.attributes['data-topic']==='integers').onclick();
 assert.equal(headers.at(-1).name,'Signed Numbers');assert.ok(headers.at(-1).art().innerHTML.includes('<svg'));
 assert.equal(btn('←'),undefined);headers.at(-1).back();assert.equal(cls('m4-tile').length,31);
 console.log('31 unique SVG icons, navigation, simulation controls, tables, challenge and activity sync passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
