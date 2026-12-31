const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'preboard-review.html'),'utf8');
const home=fs.readFileSync(path.join(root,'dashboard-home.js'),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(scripts.length,3);
assert(html.indexOf('id="nav"')<html.indexOf('id="view"'));
const eligible=home.match(/function preboardEligible\(\)\{[\s\S]*?\n\}/)[0];
for(const [board,grade,expected] of [['cbse-board','cbse-g10',true],['cbse-board','cbse-g9',false],['iit-foundation-board','iit-f-g10',false],['iit-foundation-board','cbse-g10',false],['cbse-board','',false],['','10',false],['cbse','cbse-g10',false]]){
 const menu={querySelector(selector){return {value:selector.includes('Board')?board:grade}}};
 assert.equal(vm.runInNewContext(eligible+'\npreboardEligible()', {menu}),expected);
}
class El{
 constructor(){this.innerHTML='';this.hidden=false;this.style={};this.dataset={};this.children={};this.classList={toggle(){},contains(){return false}}}
 querySelector(sel){return this.children[sel]??=new El()}
 querySelectorAll(){return []}
 setAttribute(){} focus(){} replaceWith(){} scrollIntoView(){}
}
function setup(uid,storage,desktop=false){
 const els={},listeners={};
 const document={getElementById(id){if(id==='simRoot'&&!els.view?.innerHTML.includes('id="simRoot"'))return null;return els[id]??=new El()},querySelector(){return new El()},addEventListener(type,fn){listeners[type]=fn},body:new El()};
 const window={parent:{p4fTools:{reviewScope:()=>uid}},matchMedia(){return {matches:desktop}},scrollTo(){},print(){}};
 const c=vm.createContext({console,document,window,localStorage:{getItem(k){return storage[k]??null},setItem(k,v){storage[k]=v}}});
 vm.runInContext(scripts.join('\n')+'\n globalThis.ui={go,doSet,render,printReport,makeSim,getQ,markingPlan,markingTotals,examDiagram,questionTextHtml,activeReviewGroups,activeQuestion};',c);
 return {c,els,ui:c.ui,listeners};
}
const storage={}, {c,els,ui,listeners}=setup('student-a',storage);
assert(els.nav.innerHTML.includes('Previous'));assert(els.nav.innerHTML.includes('Next'));
assert(els.view.innerHTML.includes('Question 30'));assert(els.view.innerHTML.includes('fit-question-card'));
assert(!els.view.innerHTML.includes('id="simRoot"'));assert(!els.view.innerHTML.includes('id="workedAnswer"'));
assert(!els.nav.innerHTML.includes('Papers'));assert(!els.view.innerHTML.includes('data-action="hint"'));
assert(html.includes('html,body{width:100%;height:100%;margin:0;overflow:hidden}'));
assert(home.includes('p4f-preboard-fit'));assert(home.includes('iframe[data-preboard-review]{width:100%!important;height:100%!important'));
function click(dataset){listeners.click({target:{closest:(sel)=>sel==='button'?{dataset,disabled:false}:null}})}
function tapQuestion(){listeners.click({target:{closest:(sel)=>sel==='.question-tap'?{}:null}})}
tapQuestion();assert(els.view.innerHTML.includes('id="workedAnswer"'));assert(els.view.innerHTML.includes('id="simRoot"'));
assert(!els.view.innerHTML.includes('fit-question-card'));assert(els.view.innerHTML.includes('p4fm-solution-grid has-lab'));
click({mobile:'lab'});assert(els.view.innerHTML.includes('has-lab show-lab'));click({mobile:'written'});assert(els.view.innerHTML.includes('has-lab show-written'));
click({action:'solution'});assert(els.view.innerHTML.includes('fit-question-card'));assert(!els.view.innerHTML.includes('id="workedAnswer"'));
assert.equal((els.nav.innerHTML.match(/class="sv-circle /g)||[]).length,10);
click({q:'31'});assert(els.view.innerHTML.includes('Question 31'));assert(els.nav.innerHTML.includes('aria-label="Question 31" aria-current="true"'));
click({answer:'1'});assert(els.view.innerHTML.includes('Correct option'));assert(els.view.innerHTML.includes('id="simRoot"'));
click({q:'39'});assert(els.view.innerHTML.includes('Option A'));click({choice:'B'});assert(els.view.innerHTML.includes('concave mirror'));tapQuestion();assert(els.view.innerHTML.includes('Option B — Concave mirror'));click({lab:'diagram'});assert(els.view.innerHTML.includes('Object between F and P'));assert(!els.view.innerHTML.includes('id="simRoot"'));click({lab:'sim'});assert(els.view.innerHTML.includes('id="simRoot"'));
click({action:'solution'});assert(els.view.innerHTML.includes('concave mirror'));
click({q:'38'});click({choice:'D'});assert(els.view.innerHTML.includes('suggest two ways'));tapQuestion();assert(els.view.innerHTML.includes('Option D'));assert(els.view.innerHTML.includes('Total for selected choice'));
let states=0,diagramCount=0,paths=0;
for(let s=1;s<=3;s++){
 ui.doSet(s);
 for(let n=30;n<=39;n++){
  ui.go('review',n);assert(els.view.innerHTML.includes('Question '+n));assert(!els.view.innerHTML.includes('id="simRoot"'));
  assert(!els.view.innerHTML.includes('id="workedAnswer"'));
  assert(!els.view.innerHTML.includes('data-action="hint"'));
  const question=ui.getQ(s,n);for(const total of ui.markingTotals(question)){assert.equal(total,question.m,'Marking route '+s+'/'+n);paths++}
  const rows=ui.markingPlan(question).flatMap(g=>g.rows);assert(rows.every(r=>Number.isInteger(r.marks*2)&&r.marks>=0&&r.text));
  if(ui.examDiagram(question)){assert(els.view.innerHTML.includes('class="exam-svg"'));diagramCount++}
  if(n===34||n===38||n===39){assert(els.view.innerHTML.includes('class="fit-choice"'));assert(ui.questionTextHtml(question).includes('class="question-part'))}

  tapQuestion();assert(!els.view.innerHTML.includes('fit-question-card'));assert(els.view.innerHTML.includes('id="workedAnswer"'));
  assert(els.view.innerHTML.includes('Indicative step-wise marking'));assert(els.view.innerHTML.includes('Common mistake'));assert(els.view.innerHTML.includes('id="simRoot"'));
  const q=ui.getQ(s,n),sim=ui.makeSim(q);const models=sim.tabs?sim.tabs.map(([k])=>sim.builders[k]()):[sim];
  for(const model of models){
   const check=()=>{const result=model.draw(model.S);assert(result.svg.startsWith('<svg'));assert(!/NaN|undefined|Infinity/.test(result.svg));states++};
   check();for(const control of model.controls(model.S).slice()){const prev={...model.S};for(const value of control.type==='buttons'?control.options.map(x=>x[0]):[control.min,control.max,(control.max+control.min)/2]){model.S[control.key]=value;model.on?.(model.S,control.key);check()}Object.assign(model.S,prev)}
  }
  click({action:'solution'});assert(els.view.innerHTML.includes('fit-question-card'));
 }
 ui.go('analysis');assert(!els.nav.innerHTML.includes('Papers'));assert(els.view.innerHTML.includes('Set '+s+' solutions'));ui.printReport('solutions');
 assert.equal((els.printContent.innerHTML.match(/class="print-question"/g)||[]).length,10);
}
ui.go('analysis');assert(els.view.innerHTML.includes('Difficulty heatmap'));assert(els.view.innerHTML.includes('Learner perspectives'));ui.printReport('analysis');assert.equal((els.printContent.innerHTML.match(/class="paperpage"/g)||[]).length,3);
ui.go('review',30);click({q:'34'});assert(els.view.innerHTML.includes('Question 34'));
listeners.change({target:{id:'reviewSet',value:'2'}});assert.equal(vm.runInContext('set',c),2);
tapQuestion();listeners.change({target:{id:'selfmark',value:'2'}});assert.equal(vm.runInContext('scores[key()]',c),2);assert(Object.keys(storage).some(k=>k.endsWith(':student-a')));
const desktop=setup('desktop-user',storage,true);desktop.ui.go('review',37);desktop.listeners.click({target:{closest:(sel)=>sel==='.question-tap'?{}:null}});assert(desktop.els.view.innerHTML.includes('p4fm-solution-grid has-lab'));assert(desktop.els.view.innerHTML.includes('id="simRoot"'));
const other=setup('student-b',storage);assert.equal(vm.runInContext('Object.keys(scores).length',other.c),0);
assert.equal(diagramCount,10);assert.equal(paths,39);console.log('PASS: 30 question views, '+paths+' marking routes sum correctly, '+diagramCount+' inline exam diagrams, '+states+' simulation states, fixed-height PYQ question/solution swap, internal choices, separate simulation, curriculum gate, account-separated progress and A4 reports.');
