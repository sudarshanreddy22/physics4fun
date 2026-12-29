const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'boards/iit-foundation/grade6/prime-time');
const lab=require(path.join(dir,'prime-time-lab.js'));
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(dir,'others.js'),'utf8'),ctx);
const questions=ctx.window.iitOthersData.worksheets[0].questions;
const q=n=>questions[n-1];

test('all 87 Prime Time questions have a worked explanation and a supported interactive model',()=>{
  assert.equal(questions.length,87);
  for(const question of questions){
    assert.match(question.explanation,/class="prime-time-title"/);
    assert.match(question.explanation,/<ol class="prime-time-steps">/);
    assert.ok((question.explanation.match(/<li>/g)||[]).length>=2,question.no);
    assert.ok(lab.types.includes(question.primeLab.type),question.no);
    assert.ok(question.primeLab.prompt,question.no);
    assert.match(lab.markup(question),/data-prime-lab="/);
    assert.ok(!lab.markup(question).includes('<iframe'),question.no);
  }
  assert.equal(lab.markup({question:'Another chapter'}),'');
});

test('LCM and HCF selection is explained only when needed, including mixed problems',()=>{
  const lcm=[14,27,29,30,34,36,39,41,42,43,45,47,48,55,58,67,70,73,86];
  const hcf=[10,11,19,26,28,31,35,37,40,46,49,52,64,66,87];
  for(const n of lcm){assert.equal(q(n).method,'LCM');assert.match(q(n).explanation,/Why LCM only\?/);}
  for(const n of hcf){assert.equal(q(n).method,'HCF');assert.match(q(n).explanation,/Why HCF only\?/);}
  for(const n of [61,74]){assert.equal(q(n).method,'LCM and HCF');assert.match(q(n).explanation,/Why LCM and HCF\?/);}
  assert.equal(questions.filter(x=>x.method).length,lcm.length+hcf.length+2);
  assert.match(q(84).explanation,/Why common factors\?/);
  assert.equal(q(33).method,undefined);
});
test('common multiple and factor models use the exact worksheet values',()=>{
  const lcms={14:6,27:60,29:72,30:24,34:12,36:200,39:45,42:432,43:63,45:24,47:42,48:24,55:144,58:60,67:360,73:60,86:12};
  const hcfs={10:1,19:14,26:12,28:18,31:14,35:6,37:16,40:15,46:21,49:30,64:41,87:6};
  for(const [n,expected] of Object.entries(lcms))assert.equal(lab.commonMultiple(q(n).primeLab.nums),expected,n);
  for(const [n,expected] of Object.entries(hcfs))assert.equal(lab.commonFactor(q(n).primeLab.nums),expected,n);
  const targets={30:24,43:63,45:25,48:984,55:137,58:59,67:9723,73:1022};
  for(const [n,target] of Object.entries(targets)){
    const model=q(n).primeLab;
    assert.ok(lab.checkMultiple(target,model.nums,model.offset).every(c=>c.remainder===0),n);
  }
  assert.deepEqual(lab.cycleEvents([14,21],135).filter(x=>x%42===0),[0,42,84,126]);
  assert.equal(1517/41*902/41,814);
  assert.equal(24/6*18/6,12);
});
test('factor trees, grids, prime counts and powers are mathematically consistent',()=>{
  const treeMatches=node=>node.length===1?lab.isPrime(node[0]):
    node[0]===node.slice(1).reduce((p,x)=>p*x[0],1)&&node.slice(1).every(treeMatches);
  for(const {no,primeLab} of questions.filter(x=>x.primeLab.type==='tree'))assert.ok(treeMatches(primeLab.tree),no);
  assert.deepEqual(lab.primeFactors(1800),[2,2,2,3,3,5,5]);
  assert.deepEqual(lab.factors(18).filter(v=>lab.factors(24).includes(v)),[1,2,3,6]);
  assert.deepEqual(lab.pairs(36),[[1,36],[2,18],[3,12],[4,9],[6,6]]);
  assert.equal(Array.from({length:19},(_,i)=>11+i).filter(lab.isPrime).length,6);
  assert.equal(lab.combinations(q(59).primeLab.min,q(59).primeLab.max).length,18);
  assert.equal(lab.combinations(q(68).primeLab.min,q(68).primeLab.max).length,24);
  assert.equal(q(83).primeLab.matrix[1].reduce((a,b)=>a*b),143);
});
test('chapter-specific laboratory is inserted in the written solution and pauses when closed',()=>{
  const html=fs.readFileSync(path.join(root,'learning-interface.html'),'utf8');
  const engine=fs.readFileSync(path.join(root,'learning-engine.js'),'utf8');
  assert.match(html,/prime-time-lab\.js/);
  assert.match(html,/prime-time-lab\.css/);
  assert.ok(html.indexOf('prime-time-lab.js')<html.lastIndexOf('/learning-engine.js?v='));
  assert.match(engine,/q\.primeLab&&window\.P4FPrimeTimeLab\?window\.P4FPrimeTimeLab\.markup\(q\)/);
  assert.match(engine,/if\(on\)window\.P4FPrimeTimeLab\.mount\(primeLab\);else window\.P4FPrimeTimeLab\.unmount\(primeLab\)/);
  assert.match(engine,/worksheetSlug === 'prime-time' \? '\?v=20261229.prime-lab.1'/);
});

/* Exercise each renderer and its controls without depending on a browser binary.
   The small test DOM supports only the APIs used by the lab itself. */
function fakeDom(){
  const nodes=[];
  class FakeNode {
    constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attrs={};this.events={};this.style={setProperty(k,v){this[k]=v;}};this.className='';this.textContent='';this.disabled=false;this.isConnected=true;
      this.classList={add:name=>{this.className+=' '+name;}};nodes.push(this);}
    append(...args){this.children.push(...args);}
    replaceChildren(...args){this.children=args;}
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(name,fn){this.events[name]=fn;}
    contains(n){return n===this||this.children.some(x=>x.contains?.(n));}
    querySelectorAll(sel){const tags=sel.split(',').map(x=>x.trim().toUpperCase());return this.children.flatMap(x=>[...(tags.includes(x.tagName)?[x]:[]),...(x.querySelectorAll?.(sel)||[])]);}
    focus(){}
    get allText(){return [this.textContent,...this.children.map(x=>x.allText)].join(' ');}
  }
  return {createElement:tag=>new FakeNode(tag),activeElement:null,nodes};
}
test('all 87 models mount and respond to controls; contextual outputs agree with worked answers',()=>{
  const document=fakeDom(),timerCallbacks=new Map();let nextTimer=0;
  const sandbox={document,globalThis:{},setInterval(fn){timerCallbacks.set(++nextTimer,fn);return nextTimer;},clearInterval(id){timerCallbacks.delete(id);}};
  vm.runInNewContext(fs.readFileSync(path.join(dir,'prime-time-lab.js'),'utf8'),sandbox);
  const api=sandbox.globalThis.P4FPrimeTimeLab;
  function mount(n){const host=document.createElement('div');host.dataset.primeLab=JSON.stringify(q(n).primeLab);api.mount(host);return host;}
  const getButton=(host,name)=>host.querySelectorAll('button').find(b=>b.textContent===name);
  const click=(host,name)=>{const b=getButton(host,name);assert.ok(b,'missing control '+name);b.events.click();};
  for(let n=1;n<=87;n++){
    const host=mount(n);assert.match(host.allText,/Interactive simulation/);
    const buttons=host.querySelectorAll('button');assert.ok(host.querySelectorAll('button,input').length>=2,n);
    const control=buttons.find(b=>b.textContent!=='Reset'&&!b.disabled);
    if(control)control.events.click();
    assert.ok(host.primeLabInstance.body.children.length>0,n);
    api.unmount(host);
  }
  let host=mount(26);click(host,'12');assert.match(host.allText,/12 boxes × 3 per box/);assert.match(host.allText,/12 boxes × 4 per box/);
  host=mount(27);while(!getButton(host,'Next event →').disabled)click(host,'Next event →');assert.match(host.allText,/9:00 AM/);assert.match(host.allText,/Target reached/);
  host=mount(64);click(host,'41');assert.match(host.allText,/37 columns × 22 rows = 814 whole tiles/);
  host=mount(69);click(host,'Reveal all');assert.match(host.allText,/a \+ b \+ c = 3 \+ 2 \+ 2 = 7/);
  host=mount(86);click(host,'▶ Play');assert.equal(timerCallbacks.size,1);for(let i=0;i<4;i++)for(const fn of [...timerCallbacks.values()])fn();
  assert.match(host.allText,/Target reached: all coincide at 12 units/);
  assert.equal(timerCallbacks.size,0);
  host=mount(86);click(host,'▶ Play');api.unmount(host);assert.equal(timerCallbacks.size,0);
  host=mount(63);const a=host.querySelectorAll('input')[0];a.value='9';a.events.change();assert.match(host.allText,/9229 = 11 × 839/);
});
