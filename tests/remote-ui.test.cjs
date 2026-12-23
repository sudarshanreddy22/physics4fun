const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function harness({failStart=false,failClipboard=false}={}){
 class Node{
  constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.dataset={};this.events={};this.hidden=false;this.open=false;this.value='';this.textContent=''}
  setAttribute(k,v){this.attributes[k]=v}
  append(...kids){for(const k of kids){this.children.push(k);k.parent=this}}
  replaceChildren(...kids){this.children=[];this.append(...kids)}
  set innerHTML(source){this.nodes={};for(const key of ['[data-title]','.pair-status','.pair-qr','.pair-copy','.pair-end','.pair-retry','.pair-link','.pair-feedback','.pair-info','.pair-close'])this.nodes[key]=new Node(key)}
  querySelector(key){return this.nodes?.[key]||null}
  addEventListener(k,fn){this.events[k]=fn}
  showModal(){this.open=true}
  close(){this.open=false;this.events.close?.()}
  remove(){this.parent.children=this.parent.children.filter(k=>k!==this)}
  focus(){this.focused=true} select(){this.selected=true}
 }
 const window={},body=new Node('body'),head=new Node('head');
 const document={body,head,querySelector:()=>null,createElement:tag=>new Node(tag)};
 let copied='',starts=0,ends=0;
 const navigator={clipboard:{writeText:async s=>{if(failClipboard)throw Error('blocked');copied=s}}};
 vm.runInNewContext(read('remote-pairing.js'),{window,document,navigator});
 const opts={title:'Presentation remote',start:async()=>{starts++;if(failStart&&starts===1)throw Error('Unavailable');return{url:'https://example.test/remote#test'}},stop:async()=>{ends++},qr:()=>new Node('canvas')};
 const ui=window.P4FRemotePairing;
 const open=()=>ui.open(opts),current=()=>body.children.at(-1),settle=()=>new Promise(r=>setImmediate(r));
 return{ui,open,current,body,settle,get copied(){return copied},get starts(){return starts},get ends(){return ends}};
}
test('both hosts open the same pairing UI and preserve the original cloud pairing APIs',()=>{
 assert.match(read('smart-board-next.js'),/P4FRemotePairing\.open\(\{title:'Smart Board remote',start:\(\)=>window\.P4FBoardCloud\.host/);
 assert.match(read('ppt-remote-engine.js'),/P4FRemotePairing\.open\(\{title:'Presentation remote',start:startPairing,stop:endPairing,qr:pairingQR\}/);
 assert.match(read('smart-board.html'),/remote-pairing\.js\?v=1/);
 assert.match(read('smart-board-cloud.js'),/url\.hash=sid/);
 assert.match(read('ppt-remote-engine.js'),/ppt-remote\.html\?v=14#/);
});
test('pairing starts automatically; copy, close, end, and restart have distinct behavior',async()=>{
 const h=harness();h.open();await h.settle();const d=h.current(),q=s=>d.querySelector(s);
 assert.equal(h.starts,1);assert.equal(q('.pair-status').textContent,'Ready to pair');assert.equal(q('.pair-link').hidden,true);assert.equal(q('.pair-qr').children.length,1);
 await q('.pair-copy').onclick();assert.equal(h.copied,'https://example.test/remote#test');assert.equal(q('.pair-feedback').textContent,'Link copied');
 await q('.pair-end').onclick();assert.equal(h.ends,1);assert.equal(q('.pair-status').textContent,'Session ended');assert.equal(q('.pair-qr').children.length,0);
 await q('.pair-retry').onclick();assert.equal(h.starts,2);assert.equal(q('.pair-qr').children.length,1);
 q('.pair-close').onclick();assert.equal(h.ends,1);assert.equal(h.body.children.length,0);
});
test('failed startup can retry and clipboard fallback exposes only the selectable link',async()=>{
 const h=harness({failStart:true,failClipboard:true});h.open();await h.settle();const d=h.current(),q=s=>d.querySelector(s);
 assert.equal(q('.pair-status').textContent,'Unavailable');assert.equal(q('.pair-retry').hidden,false);
 await q('.pair-retry').onclick();assert.equal(q('.pair-status').textContent,'Ready to pair');
 await q('.pair-copy').onclick();assert.equal(q('.pair-link').hidden,false);assert.equal(q('.pair-link').selected,true);
});
test('handset pages retain all transport control hooks and avoid whole-page scaling',()=>{
 const ppt=read('ppt-remote.html'),board=read('smart-board-remote.html'),css=read('remote-control.css');
 for(const id of ['jump','slide','tool','color','width','typed','pad','preview','drawing','dynamicSim','angle','rotation','disconnect'])assert.match(ppt,new RegExp('id="'+id+'"'));
 for(const id of ['pages','pad','color','width','size','sim','notes','privateBtn','disconnect'])assert.match(board,new RegExp('id="'+id+'"'));
 for(const cmd of ['prev','next','clear','blank','mode','reverse','reset'])assert.match(ppt,new RegExp('data-command="'+cmd+'"'));
 for(const action of ['undo','redo','clear'])assert.match(board,new RegExp('data-action="'+action+'"'));
 for(const tool of ['pen','marker','pointer','eraser'])assert.match(board,new RegExp('data-tool="'+tool+'"'));
 assert.doesNotMatch(ppt,/fitRemote|transform='scale/);assert.match(css,/height:100dvh/);assert.match(css,/orientation:landscape/);
});
