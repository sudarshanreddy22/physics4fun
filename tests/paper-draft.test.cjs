const test=require('node:test'),assert=require('node:assert/strict');
require('../paper-math');require('../paper-draft');require('../paper-export');
const D=globalThis.P4FPaperDraft,M=globalThis.P4FPaperMath,E=globalThis.P4FPaperExport;
const f={board:'IIT Foundation',topics:'Motion',subtopic:'Vectors',grade:9};
const plan=Array.from({length:20},()=>({type:'MCQ',marks:1,section:'A',sectionName:'Multiple-choice questions'}));
const item=n=>({question:String.raw`Find $\vec{A}_`+n+String.raw`$ (A) $\frac{1}{2}$ (B) $\sqrt{2}$ (C) $3$ (D) $4$`,answer:'(A)',solution:String.raw`$x=\frac{1}{2}$`,chapter:'Motion'});
test('twenty MCQs retain order and prior batches after error and resume only missing questions',async()=>{
  const job={plan,f,offset:0};let rows=[],calls=0,no=0;
  const batch=(p,exclude)=>{assert.equal(p.length,5);assert.equal(exclude.length,rows.length);calls++;if(calls===3)throw Error('Temporary provider failure');return p.map(()=>item(++no))};
  const update=list=>rows=list;
  await assert.rejects(D.continueJob(job,rows,batch,update,()=>{}),/Temporary/);
  assert.equal(job.offset,10);assert.equal(rows.length,10);
  const preserved=rows.slice();
  await D.continueJob(job,rows,batch,update,()=>{});
  assert.equal(rows.length,20);assert.equal(job.offset,20);assert.equal(calls,5);assert.deepEqual(rows.slice(0,10),preserved);
  assert.ok(rows.every(q=>q.question.includes('\n(A) ')));
});
test('first failed batch preserves an earlier paper, and repeated questions are rejected',async()=>{
  const job={plan,f,offset:0};let rows=[{question:'Earlier paper'}];
  await assert.rejects(D.continueJob(job,rows,()=>{throw Error('timeout')},x=>rows=x,()=>{}),/timeout/);
  assert.equal(rows[0].question,'Earlier paper');assert.equal(job.offset,0);
  assert.throws(()=>D.prepare(plan.slice(0,1),[item(1)],f,[item(1)].map(q=>({...q,question:M.questionText(q.question,'MCQ')}))),/repeated/);
});
test('typed equations expose exact source offsets, including old undelimited notation',()=>{
  const q=String.raw`Value $\sqrt{2}$ or \frac{1}{2} and \(x^2\).`;
  const expr=M.segments(q).filter(p=>p.math);
  assert.deepEqual(expr.map(x=>q.slice(x.start,x.end)),[String.raw`$\sqrt{2}$`,String.raw`\frac{1}{2}`,String.raw`\(x^2\)`]);
  const p=expr[1],edited=q.slice(0,p.start)+String.raw`$\frac{3}{4}$`+q.slice(p.end);
  assert.match(M.mathml(M.segments(edited).filter(x=>x.math)[1].math),/<mn>3<\/mn>/);
});
test('question numbering and options, without type/mark badges, carry native equations into export',()=>{
  const q={...item(1),...plan[0]},blocks=E.blocks(f,[q]);
  const question=blocks.find(x=>x.kind==='question');
  assert.equal(question.number,1);assert.match(question.text,/^Find/);assert.doesNotMatch(question.text,/MCQ|\[1 mark\]/);
  assert.match(blocks.find(x=>x.kind==='options').text,/^\(A\) .*\n\(B\) .*\n\(C\) .*\n\(D\)/);
  assert.match(blocks.find(x=>x.kind==='section').text,/1 mark each/);
});
test('math formula click targets the exact original equation',()=>{
  const el={ownerDocument:{createTextNode:text=>({text}),createElement:()=>({classList:{add(){}},setAttribute(){}})},children:[],replaceChildren(){this.children=[]},append(x){this.children.push(x)}};
  let clicked;
  const value=String.raw`Find $\vec{A}$ and $\sqrt{2}$`;
  M.render(el,value,p=>clicked=p);el.children[3].onclick();
  assert.equal(value.slice(clicked.start,clicked.end),String.raw`$\sqrt{2}$`);
});
test('equation editor replaces one formula and keeps question prose and options',()=>{
  const fs=require('node:fs'),vm=require('node:vm'),s=fs.readFileSync(require('node:path').join(__dirname,'../paper-studio.js'),'utf8');
  class El{
    constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];this.value='';this.selectionStart=0;this.selectionEnd=0;this.style={};this.classList={add(){}}}
    append(x){this.children.push(x)} replaceChildren(){this.children=[]} setAttribute(){}
    focus(){} select(){this.setSelectionRange(0,this.value.length)}
    setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}
    setRangeText(v,a,b){this.value=this.value.slice(0,a)+v+this.value.slice(b);this.setSelectionRange(a+v.length,a+v.length)}
    get ownerDocument(){return {createTextNode:text=>new El('text',text),createElement:tag=>new El(tag)}}
  }
  const node=(p,t,text)=>{const e=new El(t,text);p.append(e);return e};
  const button=(p,text,fn)=>{const e=node(p,'button',text);e.onclick=fn;return e};
  const context=vm.createContext({node,button,labeled:(p,text,tag)=>node(node(p,'label',text),tag),showMath:M.render,grow:()=>{},scheduleSave:()=>{}});
  vm.runInContext(s.slice(s.indexOf('  function mathEditor('),s.indexOf('  function exportFile('))+'\nthis.create=mathEditor;',context);
  const parent=new El('div'),q={question:String.raw`Find $\sqrt{2}$ (A) 3 (B) 4 (C) 5 (D) 6`};
  const ed=context.create(parent,'Question',q,'question'),part=M.segments(q.question).find(p=>p.math);
  ed.openEquation(part);
  const list=e=>[e,...e.children.flatMap(list)],elements=list(parent);
  const formula=elements.filter(e=>e.tag==='textarea')[1];formula.value=String.raw`\frac{5}{2}`;formula.oninput();
  elements.find(e=>e.textContent==='Apply equation').onclick();
  assert.equal(q.question,String.raw`Find $\frac{5}{2}$ (A) 3 (B) 4 (C) 5 (D) 6`);
  assert.ok(list(parent).some(e=>e.innerHTML?.includes('<mfrac>')));
});

