/* Dependency-free interaction tests. If native canvas is installed, also render the actual diagrams. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
let nativeCanvas;
try{nativeCanvas=require('@napi-rs/canvas').createCanvas}catch(_){}
const events=()=>new Map();
class Element{
  constructor(tag){
    this.tagName=tag.toUpperCase();this.nodes={};this.children=[];this.events=events();this.attrs={};this.hidden=false;
    this.style={setProperty:(k,v)=>this.style[k]=v};this.isConnected=true;this.clientWidth=350;this.clientHeight=290;
    const classes=new Set();this.classList={contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,v)=>v?classes.add(k):classes.delete(k)};
    if(tag==='canvas'){
      this.width=350;this.height=290;
      this.native=nativeCanvas?.(350,290);
      this.drawCount=0;
      this.fakeContext=new Proxy({createRadialGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*7})},{get:(o,k)=>o[k]||(()=>this.drawCount++)});
    }
  }
  set innerHTML(value){
    this.markup=value;
    if(value.includes('p4fm-stage')){
      this.nodes={canvas:new Element('canvas'),'.p4fm-legend':new Element('div'),'.p4fm-controls':new Element('div'),'.p4fm-result':new Element('div'),'.p4fm-zoom':new Element('div')};
    }
  }
  querySelector(selector){return this.nodes[selector]||null}
  querySelectorAll(){return []}
  closest(selector){return selector==='.p4fm-explanation'?this.solution:null}
  setAttribute(k,v){this.attrs[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  append(...items){this.children.push(...items)}
  replaceChildren(...items){this.children=items}
  addEventListener(k,fn){if(!this.events.has(k))this.events.set(k,new Set());this.events.get(k).add(fn)}
  removeEventListener(k,fn){this.events.get(k)?.delete(fn)}
  dispatch(k,props={}){for(const fn of this.events.get(k)||[])fn({preventDefault(){},...props})}
  getClientRects(){return this.hidden?[]:[{}]}
  getContext(){return this.native?this.native.getContext('2d'):this.fakeContext}
  setPointerCapture(){}
  focus(){this.focused=true}
}
const doc=new Element('document');
doc.head=new Element('head');doc.getElementById=()=>null;doc.createElement=t=>new Element(t);doc.createTextNode=t=>t;doc.hidden=false;
let frames=new Map(),id=0,ms=0;
const window={document:doc,requestAnimationFrame:fn=>(frames.set(++id,fn),id),cancelAnimationFrame:i=>frames.delete(i),devicePixelRatio:1};
const context=vm.createContext({window,document:doc,escapeWorksheetLabel:s=>String(s)});
function read(file){return fs.readFileSync(path.join(root,file),'utf8')}
vm.runInContext(read('boards/cbse/grade10/magnetic-effects/pyqs.js'),context);
vm.runInContext(read('cbse-pyq-concepts.js'),context);
vm.runInContext(read('cbse-pyq-solutions.js'),context);
vm.runInContext(read('magnetic-pyq-lab.js'),context);
const engine=read('learning-engine.js');
vm.runInContext(engine.slice(engine.indexOf('function setMagneticPYQSolution('),engine.indexOf('function renderObjectiveSection(')),context);
vm.runInContext('const PYQ_VIEW={mode:"practice",index:{}};'+engine.slice(engine.indexOf('function applyPyqViewMode('),engine.indexOf('function pyqJump(')),context);
const tick=()=>{ms+=32;const list=[...frames.values()];frames.clear();list.forEach(fn=>fn(ms))};
function cardFor(q){
  const card=new Element('div'),exp=new Element('div'),question=new Element('div'),trigger=new Element('div'),close=new Element('button'),lab=q.magneticLab?new Element('div'):null,primary=new Element('div');
  question.nodes['.p4fm-question-tap']=trigger;exp.nodes={'.p4fm-close':close,'.p4fm-lab':lab,'.p4fm-primary':primary};card.nodes={'.p4fm-explanation':exp,'.p4fm-question-content':question};
  card._magneticLab=q.magneticLab;if(lab)lab.solution=exp;
  return {card,exp,question,trigger,close,lab,primary};
}
function click(element){assert.ok(element,'Control exists');element.dispatch('click')}
let count=0;
for(const [idx,q] of window.pyqsData.mcq.entries()){
  const x=cardFor(q),{card,exp,question,trigger,close,lab,primary}=x;
  const html=context.magneticPYQSolutionHTML(q,idx,q.acceptedAnswers||[q.answer]);
  assert.match(html,/p4fm-toolbar/);assert.match(html,/Return to question/);
  assert.equal(html.includes('p4fm-primary'),!!q.magneticLab);
  context.setMagneticPYQSolution(card,true,true);
  assert.equal(question.hidden,true);assert.equal(exp.attrs['aria-hidden'],'false');assert.equal(trigger.attrs['aria-expanded'],'true');assert.equal(close.focused,true);
  if(lab){
    count++;
    const api=window.P4FMagneticPYQLab.mount(lab,q.magneticLab);
    const canvas=lab.nodes.canvas;
    assert.equal(primary.children.length,6);assert.equal(api.state.run,false);
    tick();
    if(nativeCanvas)assert.ok(canvas.native.toBuffer('image/png').length>3500);
    else assert.ok(canvas.drawCount>0);
    const button=label=>primary.children.find(b=>b.attrs['aria-label']===label);
    click(button('Play simulation'));tick();tick();assert.equal(api.state.run,true);assert.ok(api.state.time>0);
    click(button('Pause simulation'));tick();assert.equal(api.state.run,false);
    click(button('Toggle 3D view'));tick();assert.equal(api.state.spatial,false);assert.equal(api.state.yaw,0);
    canvas.dispatch('pointerdown',{pointerId:1,clientX:100,clientY:100});canvas.dispatch('pointermove',{pointerId:1,clientX:150,clientY:120});canvas.dispatch('pointerup',{pointerId:1});tick();
    assert.equal(api.state.spatial,true);assert.notEqual(api.state.yaw,0);
    canvas.dispatch('pointerdown',{pointerId:1,clientX:100,clientY:100});canvas.dispatch('pointerdown',{pointerId:2,clientX:140,clientY:100});canvas.dispatch('pointermove',{pointerId:2,clientX:180,clientY:100});canvas.dispatch('pointerup',{pointerId:1});canvas.dispatch('pointerup',{pointerId:2});tick();assert.ok(api.state.zoom>1);
    click(button('Reset simulation'));tick();assert.equal(api.state.zoom,1);assert.equal(api.state.time,0);assert.equal(api.state.run,false);
    if(q.magneticLab.kind==='solenoid'){
      const control=label=>lab.nodes['.p4fm-controls'].children.find(b=>b.attrs['aria-label']===label);
      const strength=()=>window.P4FMagneticPYQLab.solenoidStrength(api.state);
      const save=name=>{if(process.env.P4FM_PREVIEW_DIR&&nativeCanvas)fs.writeFileSync(path.join(process.env.P4FM_PREVIEW_DIR,'solenoid-'+(idx+1)+'-'+name+'.png'),canvas.native.toBuffer('image/png'))};
      const original=strength();
      click(control('Switch off'));tick();assert.equal(api.state.energized,false);assert.equal(strength(),0);save('off');
      click(control('Switch on'));tick();assert.equal(strength(),original);
      click(control('Reverse current'));tick();assert.equal(api.state.reverse,true);assert.equal(strength(),original);save('reversed');
      click(control('See inside'));tick();assert.equal(api.state.inside,true);save('inside');
      click(control('Field: All'));tick();assert.equal(api.state.fieldMode,1);save('field-inside');
      click(control('Field: Inside'));tick();assert.equal(api.state.fieldMode,2);save('field-outside');
      if(q.magneticLab.strength){
        click(control('Coil: Narrow'));tick();assert.equal(api.state.wide,true);assert.equal(strength(),original);save('wide');
        click(control('Current: Medium'));tick();assert.ok(strength()>original);
        click(control('Turns: Medium'));tick();assert.equal(api.state.turnLevel,2);
        click(control('Core: Air'));tick();assert.ok(api.state.core);
      }
      click(button('Reset simulation'));tick();assert.equal(strength(),original);
    }
    if(q.magneticLab.probe){
      const ctl=lab.nodes['.p4fm-controls'].children.find(b=>b.attrs['aria-label']==='Point: Below wire');
      click(ctl);tick();assert.equal(api.state.probeAbove,true);assert.match(lab.nodes['.p4fm-result'].textContent,/north/);
      click(button('Reset simulation'));tick();
    }
    // Browser without native full-screen uses an expanded view. Verify enter/exit and cleanup.
    click(button('Full screen simulation'));assert.equal(exp.classList.contains('p4fm-expanded'),true);
    assert.ok(button('Exit full screen'));click(button('Exit full screen'));assert.equal(exp.classList.contains('p4fm-expanded'),false);
    for(const b of lab.nodes['.p4fm-controls'].children.filter(el=>el.tagName==='BUTTON'&&!el.hidden)){click(b);tick()}
    click(button('Reset simulation'));tick();
    if(process.env.P4FM_PREVIEW_DIR&&nativeCanvas&&[0,2,3,13,15,17,18,19,22,25,26].includes(idx))fs.writeFileSync(path.join(process.env.P4FM_PREVIEW_DIR,'magnetic-q'+(idx+1)+'.png'),canvas.native.toBuffer('image/png'));
    click(button('Full screen simulation'));
  }
  context.setMagneticPYQSolution(card,false,true);
  assert.equal(question.hidden,false);assert.equal(exp.attrs['aria-hidden'],'true');assert.equal(trigger.attrs['aria-expanded'],'false');assert.equal(trigger.focused,true);assert.equal(exp.classList.contains('p4fm-expanded'),false);
  assert.equal(primary.children.length,0);assert.equal(frames.size,0);
}
assert.equal(count,12);
const first=cardFor(window.pyqsData.mcq[0]),second=cardFor(window.pyqsData.mcq[1]);
context.setMagneticPYQSolution(first.card,true);
const sec={id:'pyq-mcq',querySelectorAll:()=>[first.card,second.card]};
vm.runInContext('PYQ_VIEW.index.mcq=1',context);
context.applyPyqViewMode(sec);
assert.equal(first.question.hidden,false);assert.equal(first.card.style.display,'none');assert.equal(second.card.style.display,'');
assert.equal(first.primary.children.length,0);
console.log('35 magnetic tap/close views, 12 simulation toolbars, play/pause, reset, 3D/front view, drag, pinch, full-screen fallback and navigation passed'+(nativeCanvas?' (native canvas rendering).':'.'));

let extraQuestions=0,extraLabs=0;
for(const [chapter,expectedCount,expectedLabs] of [['light',6,3],['human-eye',73,10],['electricity',58,11]]){
  vm.runInContext(read('boards/cbse/grade10/'+chapter+'/pyqs.js'),context);
  const original=window.pyqsData;
  const data=window.P4FCBSEPYQSolutions.apply(chapter,original);
  assert.equal(data.mcq.length,expectedCount);
  assert.equal(data.mcq.filter(q=>q.magneticLab).length,expectedLabs);
  assert.equal(data.mcq.filter(q=>q.magneticSolution&&q.explanation&&/^[A-D]$/.test(q.answer)).length,expectedCount);
  assert.equal(data.ar,original.ar);
  if(chapter==='human-eye'){
    assert.equal(data.mcq[11].answer,'D');assert.equal(data.mcq[17].answer,'C');assert.equal(data.mcq[51].answer,'B');
    assert.match(data.mcq[52].question,/q43-2.png/);assert.doesNotMatch(data.mcq[51].question,/q43-2.png/);
  }
  if(chapter==='electricity')assert.equal(data.mcq[13].answer,'B');
  for(const [idx,q] of data.mcq.entries()){
    extraQuestions++;
    const {card,exp,question,trigger,lab,primary}=cardFor(q);
    context.setMagneticPYQSolution(card,true,true);assert.equal(question.hidden,true);
    assert.match(context.magneticPYQSolutionHTML(q,idx,[q.answer]),/p4fm-answer/);
    if(lab){
      extraLabs++;const api=window.P4FMagneticPYQLab.mount(lab,q.magneticLab),canvas=lab.nodes.canvas;
      assert.equal(primary.children.length,6);assert.equal(api.state.spatial,false);
      tick();assert.ok(lab.nodes['.p4fm-result'].textContent.length>8);
      const save=state=>{if(process.env.P4FM_PREVIEW_DIR&&nativeCanvas)fs.writeFileSync(path.join(process.env.P4FM_PREVIEW_DIR,chapter+'-q'+(idx+1)+'-'+state+'.png'),canvas.native.toBuffer('image/png'))};
      if(nativeCanvas)assert.ok(canvas.native.toBuffer('image/png').length>2500,chapter+' '+(idx+1));
      save('initial');
      for(const b of lab.nodes['.p4fm-controls'].children.filter(el=>el.tagName==='BUTTON'&&!el.hidden)){click(b);tick();assert.ok(lab.nodes['.p4fm-result'].textContent.length>8)}
      save('changed');
      const find=name=>primary.children.find(b=>b.attrs['aria-label']===name);
      click(find('Toggle 3D view'));tick();assert.equal(api.state.spatial,true);
      click(find('Zoom in'));tick();assert.ok(api.state.zoom>1);
      click(find('Play simulation'));tick();tick();assert.ok(api.state.time>0);
      click(find('Pause simulation'));tick();click(find('Reset simulation'));tick();assert.equal(api.state.zoom,1);assert.equal(api.state.run,false);
      click(find('Full screen simulation'));assert.ok(exp.classList.contains('p4fm-expanded'));
    }
    context.setMagneticPYQSolution(card,false);assert.equal(question.hidden,false);assert.equal(primary.children.length,0);assert.equal(frames.size,0);
  }
}
assert.equal(extraQuestions,137);assert.equal(extraLabs,24);
console.log('137 additional solutions, 24 selected concept simulations, all unique/common controls and lifecycle passed.');
const optical=window.P4FCBSEConcepts;
assert.equal(optical.lensImage(116,58).distance,116);
assert.equal(optical.lensImage(116,58).magnification,-1);
assert.ok(optical.lensImage(35,58).distance<0);
const direction=[1/Math.hypot(1,.18),.18/Math.hypot(1,.18),0];
const slab=[[-49,-92,0],[49,-92,0],[49,92,0],[-49,92,0]];
const prism=[[-67,-75,0],[0,83,0],[67,-75,0]];
const beam=optical.traceGlass(slab,[-174,-29,0],direction,1.5);
assert.ok(Math.abs(beam.out[0]-direction[0])<1e-8&&Math.abs(beam.out[1]-direction[1])<1e-8);
const redRay=optical.traceGlass(prism,[-174,-29,0],direction,1.43);
const violetRay=optical.traceGlass(prism,[-174,-29,0],direction,1.574);
assert.ok(violetRay.out[1]<redRay.out[1]);
console.log('Optical checks: equal-size convex lens image, virtual image, parallel slab exit and prism colour deviation passed.');
