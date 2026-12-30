const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const dir=path.join(root,'boards/iit-foundation/grade6/prime-time');
const lab=require(path.join(dir,'prime-time-lab.js'));
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'boards/cbse/grade6/prime-time/objective.js'),'utf8'),ctx);
const questions=ctx.window.objectiveData;
const q=n=>questions[n-1];

const selectedSimulations=[5,16,17,19,24,26,27,28,29,31,34,35,36,37,39,40,42,44,46,47,49,51,59,63,64,68,69,75,76,77,78,79,80,81,82,83,84,85,86,87];
test('all 87 questions have stepwise explanations; only selected visual questions have simulations',()=>{
  assert.equal(questions.length,87);
  assert.deepEqual(Array.from(questions.filter(x=>x.primeLab),x=>x.no),selectedSimulations);
  for(const question of questions){
    assert.match(question.explanation,/class="prime-time-title"/);
    assert.match(question.explanation,/<ol class="prime-time-steps">/);
    assert.ok((question.explanation.match(/<li>/g)||[]).length>=2,question.no);
    assert.equal((question.explanation.match(/<li>/g)||[]).length,(question.explanation.match(/<\/li>/g)||[]).length,question.no);
    assert.doesNotMatch(question.explanation,/[\u0000-\u001f]/);
    if(question.primeLab){
      assert.ok(lab.types.includes(question.primeLab.type),question.no);
      assert.ok(question.primeLab.prompt,question.no);
      assert.match(lab.markup(question),/data-prime-lab="/);
      assert.ok(!lab.markup(question).includes('<iframe'),question.no);
    }else assert.equal(lab.markup(question),'',question.no);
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
test('LCM and HCF arithmetic uses the actual worksheet values, with or without simulations',()=>{
  const lcms={14:[[2,3],6],27:[[12,15,20],60],29:[[18,24],72],30:[[8,12],24],34:[[4,6],12],36:[[25,40],200],39:[[9,15],45],41:[[5,10],10],42:[[48,72,108],432],43:[[7,9],63],45:[[6,8],24],47:[[14,21],42],48:[[6,8,12],24],55:[[12,16,18,24],144],58:[[3,4,5],60],67:[[5,6,8,9],360],73:[[4,6,10,15],60],86:[[4,6],12]};
  const hcfs={10:[[8,9],1],19:[[28,70],14],26:[[36,48],12],28:[[72,90],18],31:[[42,56,70],14],35:[[18,12],6],37:[[64,80],16],40:[[45,60],15],46:[[84,105],21],49:[[120,150],30],64:[[1517,902],41],87:[[24,18],6]};
  for(const [n,[nums,expected]] of Object.entries(lcms)){
    assert.equal(lab.commonMultiple(nums),expected,n);
    if(q(n).primeLab)assert.deepEqual(Array.from(q(n).primeLab.nums),nums,n);
  }
  for(const [n,[nums,expected]] of Object.entries(hcfs)){
    assert.equal(lab.commonFactor(nums),expected,n);
    if(q(n).primeLab)assert.deepEqual(Array.from(q(n).primeLab.nums),nums,n);
  }
  const targets={30:[24,[8,12],0],43:[63,[7,9],0],45:[25,[6,8],1],48:[984,[6,8,12],0],55:[137,[12,16,18,24],-7],58:[59,[3,4,5],-1],67:[9723,[5,6,8,9],3],73:[1022,[4,6,10,15],2]};
  for(const [n,[target,nums,offset]] of Object.entries(targets)){
    assert.ok(lab.checkMultiple(target,nums,offset).every(c=>c.remainder===0),n);
  }
  assert.deepEqual(lab.cycleEvents([14,21],135).filter(x=>x%42===0),[0,42,84,126]);
  assert.equal(1517/41*902/41,814);
  assert.equal(24/6*18/6,12);
});
test('every rendered division ladder has valid prime divisors and correct consecutive rows',()=>{
  let count=0;
  for(const {no,method,explanation} of questions){
    // Only numeric division ladders (c|rr...) are tested here; prime-product grids are separate.
    const match=explanation.match(/\\begin\{array\}\{c\|r+\}([\s\S]*?)\\end\{array\}/);
    if(!match)continue;
    count++;
    const rows=match[1].split('\\\\').map(row=>row.replace('\\hline','').split('&'));
    assert.ok(rows.length>=2,no);
    let product=1;
    const original=rows[0].slice(1).map(Number);
    for(let i=0;i<rows.length-1;i++){
      const d=Number(rows[i][0]),old=rows[i].slice(1).map(Number),next=rows[i+1].slice(1).map(Number);
      assert.ok(lab.isPrime(d),no);
      assert.ok(method==='HCF'?old.every(n=>n%d===0):old.some(n=>n%d===0),no);
      assert.deepEqual(next,old.map(n=>n%d===0?n/d:n),no);product*=d;
    }
    const final=rows.at(-1).slice(1).map(Number);
    if(method==='LCM'){assert.ok(final.every(n=>n===1),no);assert.equal(product,lab.commonMultiple(original),no);}
    else {assert.equal(lab.commonFactor(final),1,no);assert.equal(product,lab.commonFactor(original),no);}
  }
  assert.ok(count>=20,count);
  assert.match(q(55).explanation,/4\\times4\\times9/);
  assert.match(q(55).explanation,/16\\times9/);
});
test('factor trees, grids, prime counts and powers are mathematically consistent',()=>{
  const treeMatches=node=>node.length===1?lab.isPrime(node[0]):
    node[0]===node.slice(1).reduce((p,x)=>p*x[0],1)&&node.slice(1).every(treeMatches);
  for(const {no,primeLab} of questions.filter(x=>x.primeLab?.type==='tree'))assert.ok(treeMatches(primeLab.tree),no);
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
  assert.match(engine,/requestedSlug==='prime-time' \? '\?v=20261230.prime-time-objective.1'/);
  assert.match(engine,/function syncObjectivePrimeLab\(card, open\)/);
  assert.match(engine,/\$\{mathify\(q\.explanation\)\}\$\{lab\}/);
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
test('selected models mount and respond to controls; contextual outputs agree with worked answers',()=>{
  const document=fakeDom(),timerCallbacks=new Map();let nextTimer=0;
  const sandbox={document,globalThis:{},setInterval(fn){timerCallbacks.set(++nextTimer,fn);return nextTimer;},clearInterval(id){timerCallbacks.delete(id);}};
  vm.runInNewContext(fs.readFileSync(path.join(dir,'prime-time-lab.js'),'utf8'),sandbox);
  const api=sandbox.globalThis.P4FPrimeTimeLab;
  function mount(n){const host=document.createElement('div');host.dataset.primeLab=JSON.stringify(q(n).primeLab);api.mount(host);return host;}
  const getButton=(host,name)=>host.querySelectorAll('button').find(b=>b.textContent===name);
  const click=(host,name)=>{const b=getButton(host,name);assert.ok(b,'missing control '+name);b.events.click();};
  for(const n of selectedSimulations){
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
