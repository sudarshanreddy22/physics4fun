const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {refraction,pendulum,wave,circuit,dayKey,curriculum,challenges}=require('../homepage.js');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const js=fs.readFileSync(path.join(__dirname,'../homepage.js'),'utf8');
test('Snell’s law and optical speed',()=>{
 assert.equal(refraction(45,1.5).angle.toFixed(1),'28.1');assert.equal(refraction(45,1.5).speed,2e8);
 for(const angle of [0,20,45,65])for(const index of [1,1.3,1.5,2]){const x=refraction(angle,index);assert.ok(Math.abs(Math.sin(angle*Math.PI/180)-index*Math.sin(x.angle*Math.PI/180))<1e-10);assert.ok(x.angle<=angle+1e-9)}
});
test('small-angle pendulum equations',()=>{const p=pendulum(1,12);assert.equal(p.period.toFixed(2),'2.01');assert.equal(p.frequency.toFixed(2),'0.50');assert.equal(pendulum(1,5).period,pendulum(1,15).period);assert.ok(pendulum(1.5,12).period>pendulum(.3,12).period)});
test('sound wavelength and period',()=>{assert.equal(wave(250,3).wavelength,1.36);assert.equal(wave(500,5).period,2);assert.ok(wave(100,1).wavelength>wave(500,1).wavelength)});
test('ideal DC circuit current and power',()=>{const x=circuit(6,10);assert.equal(x.current,.6);assert.ok(Math.abs(x.power-3.6)<1e-10);for(const v of [1,6,12])for(const r of [2,10,20]){const m=circuit(v,r);assert.equal(m.current,v/r);assert.equal(m.power,v*m.current)}});
test('homepage curriculum previews are physics-only, underlying resources are not modified',()=>{assert.deepEqual(Object.keys(curriculum.cbse),['6','7','8','9','10','11','12']);assert.deepEqual(Object.keys(curriculum['iit-foundation']),['6','7','8','9','10']);assert.ok(curriculum['iit-foundation']['6'].includes('Kinematics'));assert.ok(curriculum['iit-foundation']['9'].includes('Motion in a Plane'));const hiddenMath=['Prime Time','Exponents and Powers','Perimeter and Area','Fractions','Calculus'];for(const board of Object.values(curriculum))for(const chapters of Object.values(board)){assert.ok(chapters.length);assert.equal(new Set(chapters).size,chapters.length);for(const c of hiddenMath)assert.ok(!chapters.includes(c))}assert.doesNotMatch(html.slice(html.indexOf('<main id="homeMain"'),html.indexOf('</main>')),/Maths4Physics|MATHEMATICS|Physics \+ Maths|Projectile motion|smallest prime/i);assert.doesNotMatch(JSON.stringify(challenges),/prime number|co-prime|2⁶/i)});
test('daily physics questions rotate by Indian calendar date and have valid answers',()=>{assert.equal(dayKey(new Date('2026-12-24T18:30:00Z')),dayKey(new Date('2026-12-25T00:00:00Z')));assert.equal(dayKey(new Date('2026-12-24T18:29:59Z'))+1,dayKey(new Date('2026-12-24T18:30:00Z')));for(const q of challenges){assert.equal(q.a.length,4);assert.ok(q.correct>=0&&q.correct<4);assert.ok(q.why)}});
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
 let draws=0;const gradient={addColorStop(){}};const context=new Proxy({clearRect(){draws++},createLinearGradient(){return gradient},createRadialGradient(){return gradient}},{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
 get('homeLabCanvas').getContext=()=>context;
 const document={body:new Element(),readyState:'complete',hidden:false,getElementById:get,querySelectorAll:s=>s==='[data-board]'?boards:s==='[data-experiment]'?sims:[],addEventListener:(k,f)=>events[k]=f,createElement:()=>new Element()};
 let scheduled=0,cancelled=0;const window={document,innerWidth:1200,addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),requestAnimationFrame(){return ++scheduled},cancelAnimationFrame(){cancelled++}};
 vm.runInNewContext(js,{window,Option:class {constructor(label,value){Object.assign(this,{label,value})}},Intl,Date,setTimeout,clearTimeout});
 assert.equal(get('homeMetricA').textContent,'28.1°');assert.equal(get('homeMetricB').textContent,'2.00 × 10⁸ m/s');assert.ok(draws>0);
 sims[1].click();assert.equal(get('homeMetricA').textContent,'2.01 s');get('homeLabA').value='1.5';get('homeLabA').events.input();assert.equal(get('homeMetricA').textContent,pendulum(1.5,12).period.toFixed(2)+' s');
 sims[2].click();assert.equal(get('homeMetricA').textContent,'1.36 m');get('homeLabA').value='500';get('homeLabA').events.input();assert.equal(get('homeMetricA').textContent,'0.68 m');
 sims[3].click();assert.equal(get('homeMetricA').textContent,'0.60 A');get('homeLabB').value='20';get('homeLabB').events.input();assert.equal(get('homeMetricA').textContent,'0.30 A');
 get('homeLabMotion').click();assert.equal(get('homeLabMotion').attrs['aria-pressed'],'true');assert.ok(cancelled>0);get('homeLabMotion').click();assert.equal(get('homeLabMotion').attrs['aria-pressed'],'false');
 boards[1].click();assert.ok(!get('homeChapter').children.some(x=>x.value==='Prime Time'));assert.equal(get('homeCurriculumTitle').textContent,'Kinematics');
});
