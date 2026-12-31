/* Dependency-free interaction tests. If native canvas is installed, also render the actual diagrams. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
let nativeCanvas;
try{nativeCanvas=require('@napi-rs/canvas').createCanvas}catch(_){}
const events=()=>new Map();
const testWidth=Number(process.env.P4FM_TEST_WIDTH)||350,testHeight=Number(process.env.P4FM_TEST_HEIGHT)||290;
class Element{
  constructor(tag){
    this.tagName=tag.toUpperCase();this.nodes={};this.children=[];this.events=events();this.attrs={};this.hidden=false;
    this.style={setProperty:(k,v)=>this.style[k]=v};this.isConnected=true;this.clientWidth=testWidth;this.clientHeight=testHeight;
    const classes=new Set();this.classList={contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,v)=>v?classes.add(k):classes.delete(k)};
    if(tag==='canvas'){
      this.width=testWidth;this.height=testHeight;
      this.native=nativeCanvas?.(testWidth,testHeight);
      this.drawCount=0;
      this.fakeContext=new Proxy({createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*7})},{get:(o,k)=>o[k]||(()=>this.drawCount++)});
    }
  }
  set textContent(value){this.text=value;this.children=[]}
  get textContent(){return this.text||''}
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
vm.runInContext(read('cbse-pyq-advanced.js'),context);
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
    if(['particle','angle'].includes(q.magneticLab.kind)){
      const control=name=>lab.nodes['.p4fm-controls'].children.find(b=>b.attrs['aria-label']===name);
      click(control('Show hand rule'));tick();assert.equal(api.state.rule,true);assert.equal(api.state.spatial,true);
      if(process.env.P4FM_PREVIEW_DIR&&nativeCanvas)fs.writeFileSync(path.join(process.env.P4FM_PREVIEW_DIR,'hand-q'+(idx+1)+'.png'),canvas.native.toBuffer('image/png'));
      click(control('Show field diagram'));tick();assert.equal(api.state.rule,false);
      click(button('Reset simulation'));tick();
    }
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
for(const [chapter,expectedCount,expectedLabs] of [['light',6,4],['human-eye',73,10],['electricity',58,25]]){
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
      assert.equal(primary.children.length,6);assert.equal(api.state.spatial,!!q.magneticLab.spatial);
      tick();assert.ok(lab.nodes['.p4fm-result'].textContent.length>8);
      const save=state=>{if(process.env.P4FM_PREVIEW_DIR&&nativeCanvas)fs.writeFileSync(path.join(process.env.P4FM_PREVIEW_DIR,chapter+'-q'+(idx+1)+'-'+state+'.png'),canvas.native.toBuffer('image/png'))};
      if(nativeCanvas)assert.ok(canvas.native.toBuffer('image/png').length>2500,chapter+' '+(idx+1));
      save('initial');
      if(q.magneticLab.experiment==='pupil'){
        const ctrl=name=>lab.nodes['.p4fm-controls'].children.find(b=>b.attrs['aria-label']===name);
        click(ctrl('Dim light'));for(let i=0;i<24;i++)tick();save('dim-front');
        click(ctrl('Show light path'));tick();save('dim-cutaway');
        click(ctrl('Bright light'));for(let i=0;i<24;i++)tick();save('bright-cutaway');
        click(ctrl('Front view'));tick();
        click(primary.children.find(b=>b.attrs['aria-label']==='Toggle 3D view'));tick();save('globe');
        click(primary.children.find(b=>b.attrs['aria-label']==='Reset simulation'));tick();
      }
      for(const b of lab.nodes['.p4fm-controls'].children.filter(el=>el.tagName==='BUTTON'&&!el.hidden)){click(b);tick();assert.ok(lab.nodes['.p4fm-result'].textContent.length>8)}
      save('changed');
      if(q.magneticLab.experiment==='network'){
        const stepButton=lab.nodes['.p4fm-controls'].children.find(el=>/Equivalent/.test(el.textContent||''));
        click(stepButton);tick();assert.ok(api.state.step>=2);
        save('equivalent');
      }
      if(q.magneticLab.experiment==='cutWire'){
        const btns=lab.nodes['.p4fm-controls'].children,by=t=>btns.find(x=>x.attrs['aria-label']===t);
        click(by('Cut into 3'));tick();assert.equal(api.state.setting,1);
        click(by('Join series'));tick();assert.equal(api.state.setting,2);save('series');
        click(by('Join parallel'));tick();assert.equal(api.state.setting,3);save('parallel');
      }
      if(q.magneticLab.experiment==='lens'||q.magneticLab.experiment==='mirror'){
        const btns=lab.nodes['.p4fm-controls'].children,by=t=>btns.find(x=>x.attrs['aria-label']===t);
        click(by('At focus'));tick();assert.match(lab.nodes['.p4fm-result'].textContent,/at infinity/);save('focus');
        click(by('Inside focus'));tick();assert.match(lab.nodes['.p4fm-result'].textContent,/virtual/);save('virtual');
      }
      const find=name=>primary.children.find(b=>b.attrs['aria-label']===name);
      click(find('Toggle 3D view'));tick();assert.equal(api.state.spatial,!q.magneticLab.spatial);
      click(find('Zoom in'));tick();assert.ok(api.state.zoom>1);
      click(find('Play simulation'));tick();tick();assert.ok(api.state.time>0);
      click(find('Pause simulation'));tick();click(find('Reset simulation'));tick();assert.equal(api.state.zoom,1);assert.equal(api.state.run,false);
      click(find('Full screen simulation'));assert.ok(exp.classList.contains('p4fm-expanded'));
    }
    context.setMagneticPYQSolution(card,false);assert.equal(question.hidden,false);assert.equal(primary.children.length,0);assert.equal(frames.size,0);
  }
}
assert.equal(extraQuestions,137);assert.equal(extraLabs,39);
console.log('137 additional solutions, 39 selected concept simulations, all unique/common controls and lifecycle passed.');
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

const advanced=window.P4FCBSEAdvanced;
for(const [branches,expected] of [[[[12],[12,12,12]],9],[[[2],[3],[6]],1],[[[10],[10],[10],[10],[10]],2],[[[8,8,8,8]],32],[[[8],[8],[8],[8]],2],[[[20,80]],100],[[[20],[80]],16]])assert.ok(Math.abs(advanced.equivalent(branches)-expected)<1e-8);
assert.deepEqual(Array.from(advanced.networkSets,advanced.equivalent),[1,1,3,.25]);
assert.equal(advanced.wireRatio(3,1/3),9);assert.equal(advanced.wireRatio(2,2),1);assert.equal(advanced.wireRatio(2.5,5),.5);
assert.equal(advanced.cutResistance(3,'series'),1);assert.equal(advanced.cutResistance(3,'parallel'),1/9);
assert.deepEqual(Array.from(advanced.bandColors(12)),['#78350f','#dc2626','#1c1917','#d3a845']);
console.log('Exact circuit reductions, four original Q23 networks, resistance/area ratios, cut-wire joins and physical resistor bands passed.');
function mountQuestion(chapter,number){
  vm.runInContext(read('boards/cbse/grade10/'+chapter+'/pyqs.js'),context);
  const q=window.P4FCBSEPYQSolutions.apply(chapter,window.pyqsData).mcq[number-1],x=cardFor(q);
  context.setMagneticPYQSolution(x.card,true);tick();
  const api=window.P4FMagneticPYQLab.mount(x.lab,q.magneticLab);
  function press(label){const el=x.lab.nodes['.p4fm-controls'].children.find(b=>b.attrs['aria-label']===label);click(el);tick()}
  function stat(name){const row=x.lab.nodes['.p4fm-result'].children[0];const card=row?.children.find(c=>c.children[0]?.textContent===name);return card?.children[1]?.textContent}
  function close(){context.setMagneticPYQSolution(x.card,false);assert.equal(frames.size,0)}
  return {api,press,stat,close};
}
let check=mountQuestion('electricity',20);
check.press('3. Equivalent');assert.equal(check.stat('Equivalent resistance'),'2 Ω');
check.press('Join series');check.press('3. Equivalent');assert.equal(check.stat('Equivalent resistance'),'50 Ω');check.close();
check=mountQuestion('electricity',22);check.press('2. Rearrange parallel');check.press('3. Combine two');assert.equal(check.stat('Combined pair'),'1.2 Ω');check.press('4. Equivalent');assert.equal(check.stat('Equivalent resistance'),'1 Ω');check.close();
check=mountQuestion('electricity',23);for(const [c,v] of [['I','1 Ω'],['II','1 Ω'],['III','3 Ω'],['IV','1/4 Ω']]){check.press('Circuit '+c);check.press('3. Equivalent');assert.equal(check.stat('Equivalent resistance'),v)}check.close();
check=mountQuestion('electricity',37);check.press('3. Equivalent');assert.equal(check.stat('Series ÷ parallel'),'16');check.close();
check=mountQuestion('electricity',49);check.press('Double area');assert.equal(check.stat('Resistance'),'1 × original');check.press('Triple length');check.press('Half area');assert.equal(check.stat('Resistance'),'6 × original');check.close();
check=mountQuestion('electricity',56);check.press('Option D');assert.equal(check.api.state.factorA,.4);check.press('Option A');assert.equal(check.stat('Resistance'),'1/2 × original');check.close();
check=mountQuestion('electricity',10);check.press('Join parallel');assert.equal(check.stat('Original ÷ equivalent'),'9');check.press('Join series');assert.equal(check.stat('Original ÷ equivalent'),'1');check.close();
check=mountQuestion('light',1);assert.equal(check.stat('Image distance'),'30 cm');check.press('At focus');assert.equal(check.stat('Image distance'),'Infinity');check.close();
check=mountQuestion('human-eye',7);assert.equal(check.stat('Pupil'),'Small');check.press('Dim light');assert.equal(check.stat('Pupil'),'Large');for(let i=0;i<24;i++)tick();assert.ok(check.api.state.pupilVisual>.98);check.press('Show light path');assert.equal(check.api.state.inside,true);check.press('Bright light');for(let i=0;i<24;i++)tick();assert.ok(check.api.state.pupilVisual<.02);check.press('Front view');assert.equal(check.api.state.inside,false);check.close();
check=mountQuestion('human-eye',9);assert.equal(check.stat('Image focus'),'Behind retina');check.press('With corrective lens');assert.equal(check.stat('Image focus'),'On retina');check.press('Myopia');assert.equal(check.stat('Image focus'),'In front of retina');check.press('With corrective lens');assert.equal(check.stat('Image focus'),'On retina');check.close();
check=mountQuestion('human-eye',26);check.press('Large particles');assert.equal(check.stat('Scattered colour'),'Whitish');check.press('No particles');assert.equal(check.stat('Scattered colour'),'None');check.close();
check=mountQuestion('human-eye',28);check.press('Delayed sunset');assert.equal(check.stat('Effect'),'Delayed sunset');check.press('No refraction');assert.equal(check.stat('Apparent Sun'),'Not visible');check.close();
check=mountQuestion('human-eye',11);check.press('True solution');assert.equal(check.stat('Tyndall effect'),'No');check.press('Colloidal solution');assert.equal(check.stat('Tyndall effect'),'Yes');check.close();
console.log('Question-specific interactive statistics and reduction step values passed.');
