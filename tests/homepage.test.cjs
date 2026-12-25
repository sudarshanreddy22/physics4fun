const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {refraction,pendulum,pendulumCycle,wave,circuit,dayKey,curriculum,challenges}=require('../homepage.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const js=fs.readFileSync(path.join(__dirname,'../homepage.js'),'utf8');
test('Snell’s law, both directions, 0–90°, and total internal reflection',()=>{
 assert.equal(refraction(45,1.5).angle.toFixed(1),'28.1');assert.equal(refraction(45,1.5).speed,2e8);
 for(const direction of ['rarer-denser','denser-rarer'])for(const angle of [0,20,45,65,90])for(const index of [1,1.3,1.5,2]){
  const x=refraction(angle,index,direction);
  if(x.tir){assert.equal(x.angle,null);assert.ok(x.n1*Math.sin(angle*Math.PI/180)>x.n2)}
  else assert.ok(Math.abs(x.n1*Math.sin(angle*Math.PI/180)-x.n2*Math.sin(x.angle*Math.PI/180))<1e-9);
 }
 const reverse=refraction(25,1.5,'denser-rarer');assert.ok(reverse.angle>25);assert.equal(reverse.speed,3e8);
 const tir=refraction(45,1.5,'denser-rarer');assert.ok(tir.tir);assert.equal(tir.criticalAngle.toFixed(1),'41.8');
 assert.equal(refraction(tir.criticalAngle,1.5,'denser-rarer').angle.toFixed(1),'90.0');assert.equal(refraction(90,1.5).grazing,true);assert.equal(refraction(90,1).angle,90);
});
test('finite-amplitude pendulum period and integrated extrema',()=>{
 assert.equal(pendulum(1,0).period.toFixed(2),'2.01');assert.ok(pendulum(1,75).period>pendulum(1,5).period);assert.ok(pendulum(1.5,40).period>pendulum(.3,40).period);
 for(const length of [.3,1,1.5])for(const amplitude of [5,40,75]){
  const m=pendulum(length,amplitude),cycle=pendulumCycle(m),r=amplitude*Math.PI/180;
  assert.equal(cycle.length,361);assert.ok(Math.abs(cycle[90])<1e-5);assert.ok(Math.abs(cycle[180]+r)<1e-5);assert.ok(Math.abs(cycle[360]-r)<1e-5);
 }
});
test('sound wavelength and period',()=>{assert.equal(wave(250,3).wavelength,1.36);assert.equal(wave(500,5).period,2);assert.ok(wave(100,1).wavelength>wave(500,1).wavelength)});
test('ideal DC circuit current and power',()=>{const x=circuit(6,10);assert.equal(x.current,.6);assert.ok(Math.abs(x.power-3.6)<1e-10);for(const v of [1,6,12])for(const r of [2,10,20]){const m=circuit(v,r);assert.equal(m.current,v/r);assert.equal(m.power,v*m.current);assert.ok(m.brightness>0);const off=circuit(v,r,false);assert.equal(off.current,0);assert.equal(off.power,0);assert.equal(off.brightness,0)}});
test('homepage curriculum previews are physics-only, underlying resources are not modified',()=>{assert.deepEqual(Object.keys(curriculum.cbse),['6','7','8','9','10','11','12']);assert.deepEqual(Object.keys(curriculum['iit-foundation']),['6','7','8','9','10']);assert.ok(curriculum['iit-foundation']['6'].includes('Kinematics'));assert.ok(curriculum['iit-foundation']['9'].includes('Motion in a Plane'));const hiddenMath=['Prime Time','Exponents and Powers','Perimeter and Area','Fractions','Calculus'];for(const board of Object.values(curriculum))for(const chapters of Object.values(board)){assert.ok(chapters.length);assert.equal(new Set(chapters).size,chapters.length);for(const c of hiddenMath)assert.ok(!chapters.includes(c))}assert.doesNotMatch(html.slice(html.indexOf('<main id="homeMain"'),html.indexOf('</main>')),/Maths4Physics|MATHEMATICS|Physics \+ Maths|Projectile motion|smallest prime/i);assert.doesNotMatch(JSON.stringify(challenges),/prime number|co-prime|2⁶/i)});
test('daily physics questions rotate by Indian calendar date and have valid answers',()=>{assert.equal(dayKey(new Date('2026-12-24T18:30:00Z')),dayKey(new Date('2026-12-25T00:00:00Z')));assert.equal(dayKey(new Date('2026-12-24T18:29:59Z'))+1,dayKey(new Date('2026-12-24T18:30:00Z')));for(const q of challenges){assert.equal(q.a.length,4);assert.ok(q.correct>=0&&q.correct<4);assert.ok(q.why)}});
test('illustrations include nine distinct animated physics scenes and seven dispersion colours',()=>{assert.equal(new Set([...html.matchAll(/data-scene="([^"]+)"/g)].map(m=>m[1])).size,9);const spectrum=html.match(/<g class="home-dispersion-spectrum"[^>]*>(.*?)<\/g>/s)[1];assert.equal([...spectrum.matchAll(/<path /g)].length,7);assert.doesNotMatch(js,/arrow\([^;]*,[ ]*"#fff"/i)});
test('homepage maintains auth entry points and optional intro, has unique artwork',()=>{for(const id of ['p4fHomeSignIn','p4fStartExploring','p4fHomeAccount','p4fAuthOverlay','p4fAuthForm','p4fModalGoogle','p4fForgotPassword','p4f-home-firebase','homeLabCanvas','homeGrade','homeChapter','homeAnswers','homeLabMotion'])assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1,id);assert.match(html,/<div id="physicsIntro" hidden/);assert.match(html,/data-register-role="teacher"/);assert.match(html,/data-register-role="school"/);assert.match(html,/src="\/homepage.js/);assert.match(html,/href="\/homepage.css/);const icons=[...html.matchAll(/data-home-icon="([^"]+)"/g)].map(x=>x[1]);assert.equal(icons.length,17);assert.equal(new Set(icons).size,icons.length);for(const sim of ['optics','pendulum','wave','circuit'])assert.match(html,new RegExp('data-experiment="'+sim+'"'))});
test('guest controls switch between all four simulations and pause/resume rendering',()=>{
 class Element{
  constructor(){this.events={};this.dataset={};this.attrs={};this.children=[];this.value='';this.hidden=false;this.classList={toggle(){},add(){},remove(){}};this.span={textContent:''}}
  addEventListener(n,f){this.events[n]=f} click(){this.events.click?.({target:this})}
  setAttribute(k,v){this.attrs[k]=v} getAttribute(k){return this.attrs[k]}
  replaceChildren(...children){this.children=children;this.value=children[0]?.value??''}
  querySelector(){return this.span} focus(){}
 }
 const ids=new Map([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Element()]));
 const get=id=>ids.get(id);const events={};const boards=['cbse','iit-foundation'].map(board=>Object.assign(new Element(),{dataset:{board}}));const sims=['optics','pendulum','wave','circuit'].map(experiment=>Object.assign(new Element(),{dataset:{experiment}}));
 const directions=['rarer-denser','denser-rarer'].map(opticsDirection=>Object.assign(new Element(),{dataset:{opticsDirection}}));const switches=['on','off'].map(circuitSwitch=>Object.assign(new Element(),{dataset:{circuitSwitch}}));
 let draws=0;const gradient={addColorStop(){}};const context=new Proxy({clearRect(){draws++},createLinearGradient(){return gradient},createRadialGradient(){return gradient}},{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
 get('homeLabCanvas').getContext=()=>context;
 const document={body:new Element(),readyState:'complete',hidden:false,getElementById:get,querySelectorAll:s=>s==='[data-board]'?boards:s==='[data-experiment]'?sims:s==='[data-optics-direction]'?directions:s==='[data-circuit-switch]'?switches:[],addEventListener:(k,f)=>events[k]=f,createElement:()=>new Element()};
 let scheduled=0,cancelled=0;const window={document,innerWidth:1200,addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),requestAnimationFrame(){return ++scheduled},cancelAnimationFrame(){cancelled++}};
 vm.runInNewContext(js,{window,Option:class {constructor(label,value){Object.assign(this,{label,value})}},Intl,Date,setTimeout,clearTimeout});
 assert.equal(get('homeMetricA').textContent,'28.1°');assert.equal(get('homeMetricB').textContent,'2.00 × 10⁸ m/s');assert.ok(draws>0);assert.equal(get('homeLabA').min,0);assert.equal(get('homeLabA').max,90);assert.equal(get('homeCircuitMode').hidden,true);directions[1].click();assert.equal(get('homeGraphTag').textContent,'Total internal reflection');assert.equal(get('homeMetricB').textContent,'41.8°');get('homeLabA').value='25';get('homeLabA').events.input();assert.equal(get('homeMetricA').textContent,refraction(25,1.5,'denser-rarer').angle.toFixed(1)+'°');directions[0].click();
 sims[1].click();assert.equal(get('homeMetricA').textContent,pendulum(1,40).period.toFixed(2)+' s');assert.equal(get('homeLabB').max,75);assert.equal(get('homeOpticsMode').hidden,true);get('homeLabA').value='1.5';get('homeLabA').events.input();assert.equal(get('homeMetricA').textContent,pendulum(1.5,40).period.toFixed(2)+' s');
 sims[2].click();assert.equal(get('homeMetricA').textContent,'1.36 m');get('homeLabA').value='500';get('homeLabA').events.input();assert.equal(get('homeMetricA').textContent,'0.68 m');
 sims[3].click();assert.equal(get('homeMetricA').textContent,'0.60 A');get('homeLabB').value='20';get('homeLabB').events.input();assert.equal(get('homeMetricA').textContent,'0.30 A');assert.equal(get('homeCircuitMode').hidden,false);switches[1].click();assert.equal(get('homeMetricA').textContent,'0.00 A');assert.equal(get('homeMetricB').textContent,'0.00 W');assert.equal(get('homeGraphTag').textContent,'Open circuit');switches[0].click();assert.equal(get('homeMetricA').textContent,'0.30 A');
 get('homeLabMotion').click();assert.equal(get('homeLabMotion').attrs['aria-pressed'],'true');assert.ok(cancelled>0);get('homeLabMotion').click();assert.equal(get('homeLabMotion').attrs['aria-pressed'],'false');
 boards[1].click();assert.ok(!get('homeChapter').children.some(x=>x.value==='Prime Time'));assert.equal(get('homeCurriculumTitle').textContent,'Kinematics');
});
