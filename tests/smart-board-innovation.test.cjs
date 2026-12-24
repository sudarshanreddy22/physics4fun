const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const M=require('../smart-board-next-core.js'),L=require('../smart-board-labs.js'),C=require('../smart-board-innovation-core.js');
test('all thirteen new lab models produce finite diagrams at field limits',()=>{
 assert.equal(Object.keys(L.labs).length,13);
 for (const [id,m] of Object.entries(L.labs)){
  for(const vals of [{},Object.fromEntries(m.fields.map(f=>[f.id,f.min])),Object.fromEntries(m.fields.map(f=>[f.id,f.max]))]){
   const r=M.render(id,vals,1.25);assert.match(r.svg,/^<svg/);assert.doesNotMatch(r.svg,/NaN|Infinity|undefined/);assert.ok(r.result&&r.formula,id);
  }
 }
});
test('mechanics, mathematics and social studies models get reference cases right',()=>{
 assert.match(M.render('incline',{angle:30,mass:2,mu:0}).result,/4\.9(?:[01])? /);
 assert.match(M.render('pulley',{m1:4,m2:4}).result,/a = 0 /);
 assert.match(M.render('lever',{load:40,loadArm:1,effortArm:2}).result,/Effort = 20 N/);
 assert.match(M.render('powers',{base:2,exp:5}).result,/32/);
 assert.match(M.render('mapscale',{distance:5,scale:10}).result,/50 km/);
 assert.match(M.render('timezone',{utc:23,long:30}).result,/01:00/);
 assert.match(M.render('lens',{u:12,focus:12}).result,/infinity/);
 assert.equal(L.match('Inclined plane'),'incline');assert.equal(L.match('Pulley'),'pulley');assert.equal(L.match('Unknown'),null);
});
test('search spans chapters and pages but excludes deleted boards and hidden layers',()=>{
 const b={id:'01',name:'Motion',grade:'9',pages:[{title:'Acceleration',items:[{type:'text',text:'constant velocity'},{type:'text',text:'hidden answer',layer:'solution'}],hiddenLayers:['solution']}]};
 assert.equal(C.search({a:b},'class 9 constant').length,1);
 assert.equal(C.search({a:b},'hidden answer').length,0);
 assert.equal(C.search({a:{...b,deletedAt:123}},'Motion').length,0);
 assert.equal(C.search({a:b},'').length,0);
});
test('checkpoints are isolated, bounded and restore without losing current checkpoint list',()=>{
 const b={id:'b',name:'Motion',bookId:'class-9',index:0,pages:[{title:'original',items:[]}]};
 for(let n=0;n<7;n++)b.checkpoints=C.version(b,'Checkpoint '+n,100+n);
 assert.equal(b.checkpoints.length,5);b.pages[0].title='changed';
 const restored=C.restored(b,b.checkpoints.at(-1));assert.equal(restored.pages[0].title,'original');assert.equal(restored.bookId,'class-9');assert.equal(restored.checkpoints.length,5);
 assert.throws(()=>C.version({...b,pages:[{items:[{text:'x'.repeat(1000000)}]}]},'big'),/too large/);
});
test('selected handwriting bounds are finite including single-point ink',()=>{
 assert.equal(C.inkBounds([]),null);assert.deepEqual(C.inkBounds([{width:2,points:[{x:10,y:20}]}]),{x:8,y:18,w:4,h:4});
});
test('new modules are loaded after dependencies and retain protected board entry',()=>{
 const html=fs.readFileSync('smart-board.html','utf8');assert.ok(html.indexOf('smart-board-labs.js')<html.indexOf('smart-board-next.js'));assert.ok(html.indexOf('smart-board-innovation-core.js')<html.indexOf('smart-board-innovation.js'));assert.match(html,/html:not\(\.sb-authorized\)/);
});
