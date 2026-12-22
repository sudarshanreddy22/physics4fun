const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const M=require('../smart-board-next-core.js');
test('every teaching model renders valid bounded controls and SVG at initial and extreme inputs',()=>{
  assert.equal(Object.keys(M.models).length,12);
  for(const [id,m] of Object.entries(M.models)){
    for(const values of [{},Object.fromEntries(m.fields.map(f=>[f.id,f.min])),Object.fromEntries(m.fields.map(f=>[f.id,f.max])),Object.fromEntries(m.fields.map(f=>[f.id,10000]))]){
      let r=M.render(id,values,2.5);assert.match(r.svg,/^<svg[\s\S]+<\/svg>$/);assert.doesNotMatch(r.svg,/NaN|Infinity|undefined/);assert.ok(r.result&&r.formula);
    }
  }
});
test('vector resultant respects 0, 90 and 180 degree cases',()=>{
  assert.equal(M.render('vectors',{a:3,b:4,angle:0}).result,'R = 7.00 units');
  assert.equal(M.render('vectors',{a:3,b:4,angle:90}).result,'R = 5.00 units');
  assert.equal(M.render('vectors',{a:4,b:4,angle:180}).result,'R = 0.00 units');
});
test('physics and math models use correct results',()=>{
  assert.equal(M.render('circuit',{voltage:12,resistance:4}).result,'I = 3.00 A');
  assert.equal(M.render('fractions',{num:4,den:8}).result,'4/8 = 0.500');
  assert.equal(M.render('area',{w:7,h:4}).result,'A = 28 cm²   ·   P = 22 cm');
  assert.match(M.render('binary',{value:13}).result,/00001101/);
  assert.equal(M.render('logic',{a:1,b:1,gate:2}).result,'XOR → 0');
  assert.match(M.render('pendulum',{length:1,amplitude:15}).result,/2\.01 s/);
});
test('ink recognition distinguishes straight line, ellipse, rectangle and ambiguous strokes',()=>{
  assert.equal(M.recognise(Array.from({length:20},(_,i)=>({x:i*5,y:2*i}))).type,'line');
  assert.equal(M.recognise(Array.from({length:101},(_,i)=>({x:90+60*Math.cos(i/100*Math.PI*2),y:80+40*Math.sin(i/100*Math.PI*2)}))).type,'ellipse');
  const corners=[[0,0],[100,0],[100,70],[0,70],[0,0]],square=[];
  for(let k=0;k<4;k++)for(let i=0;i<20;i++){let a=corners[k],b=corners[k+1];square.push({x:a[0]+(b[0]-a[0])*i/20,y:a[1]+(b[1]-a[1])*i/20})}
  square.push({x:0,y:0});assert.equal(M.recognise(square).type,'rect');
  assert.equal(M.recognise([{x:0,y:0},{x:1,y:1}]),null);
  assert.equal(M.segmentDistance({x:5,y:3},{x:0,y:0},{x:10,y:0}),3);
});
test('page assets exist and core precedes feature module',()=>{
  for(const name of ['smart-board.html','smart-board-remote.html']){
    const html=fs.readFileSync(path.join(__dirname,'..',name),'utf8');
    for(const m of html.matchAll(/(?:src|href)="(smart-board[^"?]+)(?:\?[^"]*)?"/g))assert.ok(fs.existsSync(path.join(__dirname,'..',m[1])),m[1]);
  }
  const html=fs.readFileSync(path.join(__dirname,'../smart-board.html'),'utf8');assert.ok(html.indexOf('smart-board-next-core.js')<html.indexOf('smart-board-next.js'));
  assert.ok(html.indexOf('smart-board-layout.js')<html.indexOf('smart-board-next.js'));
});
