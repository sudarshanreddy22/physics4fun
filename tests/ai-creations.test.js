'use strict';
const assert=require('node:assert/strict');
class Node{
 constructor(tag,text=''){this.tagName=tag.toUpperCase();this.children=[];this.parent=null;this._text=text;this.dataset={};this.attributes={};this.className='';this.value='';this.disabled=false;this.checked=false}
 set textContent(t){this._text=String(t);this.replaceChildren()}get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 append(...nodes){for(const n of nodes){if(n.parent)n.parent.children=n.parent.children.filter(x=>x!==n);n.parent=this;this.children.push(n)}}
 prepend(...nodes){this.append(...nodes);this.children.unshift(...this.children.splice(-nodes.length))}
 insertBefore(n,ref){n.parent=this;this.children.splice(this.children.indexOf(ref),0,n)}
 replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.append(...nodes)}
 setAttribute(k,v){this.attributes[k]=v}
 get isConnected(){return !!(this===host||this.parent?.isConnected)}
}
const host=new Node('main'),local=new Map();
global.window=global;
global.document={createElement:t=>new Node(t),createTextNode:t=>new Node('#text',t)};
global.localStorage={getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v)};
global.P4FNextCore={};
let allowed=false;global.P4FUI={confirm:async()=>allowed};
global.fetch=async()=>({ok:true,json:async()=>({text:'Reviewed draft example'})});
require('../next-learning.js');
const find=(root,p)=>{const a=[];function visit(n){if(p(n))a.push(n);n.children.forEach(visit)}visit(root);return a};
const btn=s=>find(host,n=>n.tagName==='BUTTON'&&n.textContent===s)[0];
const records=uid=>JSON.parse(local.get('p4f-next:'+uid+':ai-creations')||'[]');
const context=(uid,role)=>({uid,role,profile:{grade:'8'},current:()=>true,account:{getIdToken:async()=> 'mock-token'},record:()=>{}});
async function generate(ctx,tool){host.replaceChildren();P4FNext.mount(host,tool,ctx);find(host,n=>n.tagName==='TEXTAREA')[0].value='Motion';find(host,n=>n.tagName==='INPUT'&&n.type==='checkbox')[0].checked=true;await btn(ctx.role==='student'?'Ask tutor':'Generate draft').onclick()}
(async()=>{
 const teacher=context('teacher','teacher'),student=context('student','student');
 assert.ok(P4FNext.has('AI Creations'));await generate(teacher,'Notes Generator');assert.equal(records('teacher').length,1);assert.equal(records('teacher')[0].text,'Reviewed draft example');assert.equal(records('student').length,0);
 await generate(student,'AI Personal Tutor');assert.equal(records('student').length,0);btn('Save to AI Creations').onclick();assert.equal(records('student').length,1);
 host.replaceChildren();P4FNext.mount(host,'AI Creations',teacher);assert.ok(host.textContent.includes('Notes Generator'));assert.ok(!host.textContent.includes('AI Personal Tutor'));
 await btn('Delete').onclick();assert.equal(records('teacher').length,1);allowed=true;await btn('Delete').onclick();assert.equal(records('teacher').length,0);assert.equal(records('student').length,1);
 console.log('AI Creations: staff auto-save, learner opt-in, independent account storage, cancel/delete passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
