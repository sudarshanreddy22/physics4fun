'use strict';
const assert=require('node:assert/strict');
class Node{
 constructor(tag){this.tagName=tag;this.children=[];this.parent=null;this.textContent='';this.attrs={};this.listeners={};this.className='';this.style={setProperty(){}};this.classList={add:c=>this.className+=' '+c,contains:c=>this.className.split(' ').includes(c)}}
 append(...nodes){for(const n of nodes){n.remove();n.parent=this;this.children.push(n)}}
 prepend(...nodes){for(const n of nodes.reverse()){n.remove();n.parent=this;this.children.unshift(n)}}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
 get isConnected(){return this===body||!!this.parent?.isConnected}
 setAttribute(k,v){this.attrs[k]=String(v)}
 addEventListener(k,fn){this.listeners[k]=fn}
 focus(){document.activeElement=this}
 showModal(){this.open=true}
 close(){this.open=false;this.listeners.close?.()}
}
const body=new Node('body');
global.window=global;
global.location={pathname:'/student.html'};
global.document={body,documentElement:new Node('html'),activeElement:body,readyState:'loading',addEventListener(){},createElement:t=>new Node(t),createElementNS:(_,t)=>new Node(t)};
require('../p4f-ui.js');
const find=(n,f)=>f(n)?n:n.children.map(c=>find(c,f)).find(Boolean);
const button=t=>find(body,n=>n.tagName==='button'&&n.textContent===t);
const dialogs=()=>body.children.filter(n=>n.tagName==='dialog');
(async()=>{
 const p=P4FUI.confirm('Delete this saved paper?');
 const q=P4FUI.confirm('Publish to students?');
 assert.equal(dialogs().length,1);
 button('Cancel').onclick();assert.equal(await p,false);
 await new Promise(r=>queueMicrotask(r));assert.ok(button('Publish'));button('Publish').onclick();assert.equal(await q,true);
 const esc=P4FUI.confirm('Discard unsaved changes?');dialogs()[0].listeners.cancel({preventDefault(){}});assert.equal(await esc,false);
 const msg='<img src=x onerror=alert(1)>';
 const a=P4FUI.alert(msg);const text=find(body,n=>n.className==='p4f-message-body');assert.equal(text.textContent,msg);button('OK').onclick();await a;assert.equal(dialogs().length,0);
 const i=P4FUI.icon('Maths4Physics'),j=P4FUI.icon('Maths4Physics');assert.equal(i.attrs.viewBox,'0 0 32 32');assert.notEqual(i.children[0].children[0].attrs.id,j.children[0].children[0].attrs.id);
 assert.equal(P4FUI.symbol('x²').children.at(-1).textContent,'x²');
 const header=P4FUI.headerIcon('AI Studio');
 assert.equal(header.attrs.viewBox,'0 0 24 24');assert.equal(header.children[0].attrs.fill,'currentColor');assert.equal(header.children[0].attrs.stroke,'none');assert.equal(header.children.length,1);
 const menu=P4FUI.headerIcon('menu');assert.equal(menu.attrs.stroke,'currentColor');assert.equal(menu.attrs.fill,'none');assert.equal(menu.children.length,1);
 console.log('Shared violet dialog: cancel, confirm, queue, Escape, literal messages and independent icon IDs passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
