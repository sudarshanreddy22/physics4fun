const {test}=require('node:test'),assert=require('node:assert/strict'),O=require('../simulations-optics.js');
test('all four optics produce correct Gaussian images and ray intersection',()=>{
 for(const id of O.ids)for(const distance of [3,5,9,10,11,20,25,35]){
  const p={focus:10,distance,height:3},s=O.solve(id,p);
  if(s.atInfinity){assert.equal(distance,s.f);const r=O.rays(id,p);assert.equal((r[0].end[1]-r[0].hit[1]),(r[1].end[1]-r[1].hit[1]));continue}
  assert.ok(Math.abs(1/s.f-1/distance-1/s.v)<1e-10);
  assert.equal(s.real,s.v>0);assert.equal(s.imageY,s.m*p.height);
  for(const r of O.rays(id,p)){const y=r.hit[1]+(r.end[1]-r.hit[1])*(s.imageX/r.end[0]);assert.ok(Math.abs(y-s.imageY)<1e-8,id)}
  if(id==='concave-lens'||id==='convex-mirror'){assert.ok(s.v<0);assert.ok(s.m>0&&s.m<1)}
 }
});
test('unit magnification at twice the focus and virtual upright inside focus',()=>{
 for(const id of ['lens','concave-mirror']){
  assert.equal(O.solve(id,{focus:10,distance:20,height:3}).m,-1);
  assert.equal(O.solve(id,{focus:10,distance:5,height:3}).m,2);
 }
});
