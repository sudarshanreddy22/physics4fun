'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
class Node {
 constructor(tag,text=''){this.tagName=tag.toUpperCase();this.children=[];this.parent=null;this._text=text;this.dataset={};this.attributes={};this.className='';this.value='';this.disabled=false;this.checked=false;this.hidden=false;this.classList={remove:()=>{}}}
 set textContent(t){this.replaceChildren();this._text=String(t)}get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children=n.parent.children.filter(x=>x!==n);n.parent=this;this.children.push(n)}}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this._text='';this.append(...nodes)}
 setAttribute(k,v){this.attributes[k]=v}
 getAttribute(k){return this.attributes[k]}
 focus(){}
 get isConnected(){return this.tagName==='MAIN'||!!this.parent?.isConnected}
}
const find=(root,p)=>{const a=[];function visit(n){if(p(n))a.push(n);n.children.forEach(visit)}visit(root);return a};
const src=fs.readFileSync(require.resolve('../dashboard-home.js'),'utf8');
const catalogue=src.slice(src.indexOf('const aiCatalog=['),src.indexOf('function nextLevel('));
const local=new Map(),calls=[];
const document={createElement:t=>new Node(t),createTextNode:t=>new Node('#text',t)};
function sandbox(role){
 const home=new Node('main'),ctx={home,admin:role==='admin',teacher:role==='teacher',document,render:()=>{},openSubsection:(name,back)=>ctx.navigation={name,back},drawSectionIcon:()=>{},window:{scrollTo:()=>{},P4FNext:{has:()=>true},P4FUI:{alert:()=>assert.fail('Tool unavailable')},p4fTools:{nextFeature:(parent,name,back)=>{parent.replaceChildren();ctx.feature={name,back};return true}}}};
 vm.createContext(ctx);vm.runInContext(catalogue+'\nshowAiTools();',ctx);return ctx
}
const cards=h=>find(h,n=>n.className==='p4f-ai-card');
const filter=(h,name)=>find(h,n=>n.dataset.category===name)[0];
for(const role of ['admin','teacher','student']){
 const ctx=sandbox(role),h=ctx.home;
 assert.equal(cards(h).length,role==='admin'?14:role==='teacher'?13:2);
 if(role==='student'){assert.ok(h.textContent.includes('AI Personal Tutor'));continue}
 filter(h,'Planning').onclick();assert.equal(cards(h).length,2);
 assert.equal(filter(h,'Planning').getAttribute('aria-pressed'),'true');
 filter(h,'All').onclick();
 const search=find(h,n=>n.tagName==='INPUT'&&n.type==='search')[0];
 search.value='formula';search.oninput();assert.equal(cards(h).length,1);
 cards(h)[0].onclick();assert.equal(ctx.feature.name,'Formula Generator');
 ctx.feature.back();assert.equal(cards(h).length,1);
 const clear=find(h,n=>n.className==='p4f-ai-clear')[0];clear.onclick();assert.equal(cards(h).length,role==='admin'?14:13);
 const input=find(h,n=>n.type==='search')[0];input.value='unrelated';input.oninput();assert.equal(cards(h).length,0);assert.match(h.textContent,/No matching teaching tools/);
}
global.window=global;global.document=document;global.P4FNextCore={};
global.localStorage={getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)};
let fail=false;global.fetch=async(url,options)=>{calls.push(JSON.parse(options.body));return {ok:!fail,json:async()=>fail?{error:'Service unavailable'}:{text:'Draft content'}}};
require('../next-learning.js');
const host=new Node('main'),ctx={uid:'teacher',role:'teacher',profile:{grade:'8'},current:()=>true,account:{getIdToken:async()=> 'token'},record:()=>{}};
const button=text=>find(host,n=>n.tagName==='BUTTON'&&n.textContent===text)[0];
(async()=>{
 P4FNext.mount(host,'Simulation Plan',ctx);
 const prompt=find(host,n=>n.tagName==='TEXTAREA')[0],checkbox=find(host,n=>n.type==='checkbox')[0],result=find(host,n=>n.className.includes('nl-ai-result')&&n.tagName==='SECTION')[0];
 assert.equal(result.hidden,true);
 button('Use example').onclick();assert.match(prompt.value,/projectile motion/);
 assert.equal(calls.length,0);
 await button('Generate draft').onclick();assert.equal(calls.length,0);
 checkbox.checked=true;await button('Generate draft').onclick();
 assert.equal(calls.length,1);assert.equal(calls[0].tool,'simulation');assert.equal(calls[0].prompt,prompt.value);
 assert.equal(result.hidden,false);assert.match(result.textContent,/Draft content/);assert.ok(button('Saved to AI Creations').disabled);
 fail=true;await button('Generate draft').onclick();assert.equal(calls.length,2);assert.equal(result.hidden,false);assert.match(result.textContent,/Draft content/);assert.match(host.textContent,/Service unavailable/);
 console.log('AI teaching catalogue: role isolation, category, search, back state, example, consent, generation, autosave, error preservation passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
