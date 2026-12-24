const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'learning-engine.js'),'utf8');
const between=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)+1));

test('rich worksheet explanations stay intact instead of being split into broken HTML',()=>{
  const context={formatIITSolution:x=>x,mathify:x=>x};
  vm.createContext(context);
  vm.runInContext(between('function worksheetSolutionMethods(','function escapeWorksheetLabel('),context);
  const rich='<div>First sentence. Second sentence.</div><div class="p4f-correct-key">Option B: 1</div>';
  assert.equal(context.worksheetSolutionMethods({explanation:rich}),rich);
  const math=String.raw`\(x=2. A\)`;
  assert.equal(context.worksheetSolutionMethods({explanation:math}),math);
  assert.match(context.worksheetSolutionMethods({explanation:'First step. Second step.'}),/p4f-solution-step/);
});

function classList(){
 const set=new Set();
 return {toggle(name,on){if(on)set.add(name);else set.delete(name)},contains:name=>set.has(name),remove:name=>set.delete(name)};
}
function style(){
 const map=new Map();
 return {setProperty:(k,v)=>map.set(k,v),removeProperty:k=>map.delete(k),getPropertyValue:k=>map.get(k)};
}
function makeRoot(count,offset=0){
 const cards=Array.from({length:count},(_,i)=>({dataset:{qidx:String(i)},number:i+offset+1,style:style(),hidden:false,matches:s=>s==='.iit-q-card[data-qidx]',querySelectorAll:()=>[],querySelector:()=>null}));
 const dots=cards.map(c=>({classList:classList(),number:c.number,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},getBoundingClientRect:()=>({left:0,width:20})}));
 const palette={querySelectorAll:()=>dots,getBoundingClientRect:()=>({left:0,width:200}),scrollLeft:0};
 const nav={style:{}},progress={},prev={},next={};
 const container={children:cards,dataset:{},style:style(),classList:classList(),hidden:false};
 const lookup={'.iit-questions':container,'#iitPalette':palette,'#iitPracticeNav':nav,'#iitNavProgress':progress,'#iitPrevBtn':prev,'#iitNextBtn':next};
 return {cards,dots,container,nav,prev,next,progress,querySelector:s=>lookup[s]||null,querySelectorAll:s=>s==='#iitPalette .iit-palette-num'?dots:[]};
}
test('single view uses the same one original card per question, from first through 87th',()=>{
 const ws=makeRoot(87),examples=makeRoot(3,100),comp=makeRoot(5,200);
 const roots={iitOthBody:ws,iitExamplesBody:examples,compExamBody:comp};
 const data=ws.cards.map(c=>({no:c.number}));
 const context={
  CUR:{section:'iitoth'},IIT_PRACTICE:{index:0,mode:'practice'},ACTIVE_QARRAY:data,
  document:{getElementById:id=>roots[id]||null},
  window:{addEventListener(){}},typesetMathSafe(){},worksheetSolutionView(){},p4fPlaceQuestionTools(){},
  currentIITArray(){return context.ACTIVE_QARRAY}
 };
 vm.createContext(context);
 vm.runInContext(between('function activeQuestionCardsRoot(','function setIITObjectiveTab('),context);
 context.setGlobalViewMode('practice');
 for(let i=0;i<87;i++){
  context.jumpToIITQuestion(i);
  assert.equal(ws.cards.filter(c=>!c.hidden).length,1);
  assert.equal(ws.cards.find(c=>!c.hidden),ws.cards[i]);
  assert.equal(ws.cards[i].dataset.iitCurrent,'true');
  assert.equal(ws.cards[i].style.getPropertyValue('display'),'flex');
  assert.equal(ws.dots.filter(d=>d.classList.contains('current')).length,1);
  assert.equal(ws.dots[i]['aria-current'],'true');
 }
 assert.equal(ws.next.disabled,true);
 context.jumpToIITQuestion(32);
 context.prevIITQuestion();assert.equal(ws.cards.find(c=>!c.hidden).number,32);
 context.nextIITQuestion();assert.equal(ws.cards.find(c=>!c.hidden).number,33);
 context.setGlobalViewMode('list');assert.equal(ws.cards.filter(c=>!c.hidden).length,87);
 context.setGlobalViewMode('practice');assert.equal(ws.cards.find(c=>!c.hidden).number,33);
 assert.equal(ws.container.children,ws.cards);
 assert.equal(ws.container.children.length,87);
 context.CUR.section='iitexamples';
 context.ACTIVE_QARRAY=examples.cards.map(c=>({no:c.number}));
 context.setGlobalViewMode('practice');context.jumpToIITQuestion(1);
 assert.equal(examples.cards.find(c=>!c.hidden).number,102);
 assert.equal(ws.cards.find(c=>!c.hidden).number,33);
 context.CUR.section='iitcomp';context.ACTIVE_QARRAY=comp.cards.map(c=>({no:c.number}));
 context.setGlobalViewMode('practice');context.jumpToIITQuestion(4);
 assert.equal(comp.cards.find(c=>!c.hidden).number,205);
 assert.equal(examples.cards.find(c=>!c.hidden).number,102);
 context.CUR.section='notes';
 assert.equal(context.activeQuestionCardsRoot(),null);
});
test('reader corners are square without affecting normal dashboard cards',()=>{
 const css=fs.readFileSync(path.join(root,'workspace-menu.css'),'utf8');
 assert.match(css,/#p4fLibraryPanel:not\(\[hidden\]\)\{[^}]*border-radius:0!important/);
 assert.match(css,/#p4fLibraryPanel>iframe\{[^}]*border-radius:0!important/);
 const html=fs.readFileSync(path.join(root,'learning-interface.html'),'utf8');
 assert.match(html,/\.iit-questions\[data-iit-view="practice"\] > \.iit-q-card\[hidden\]\{display:none!important\}/);
 assert.match(html,/html\.p4f-learning-embedded body\{margin:0!important;padding:0!important/);
});
