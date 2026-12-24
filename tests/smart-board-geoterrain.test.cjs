const test=require('node:test'),assert=require('node:assert/strict'),T=require('../smart-board-geoterrain.js'),C=require('../smart-board-geolab-core.js'),S=require('../smart-board-geoterrain-mount-abu.json');
test('the bundled Mount Abu mesh decodes actual Terrarium elevations, has valid geometry and satellite data',()=>{
 const p=T.plan([72.78,24.65],12.6);assert.equal(p.z,13);assert.deepEqual([p.x,p.y],[S.plan.x,S.plan.y]);assert.ok(p.width>8000&&p.width<10000);
 const s=T.decode(S);assert.equal(s.n,97);assert.equal(Math.min(...s.heights),310);assert.equal(Math.max(...s.heights),1689);assert.match(s.imagery,/^data:image\/jpeg;base64,\/9j\//);
 const mesh=T.build(s);assert.equal(mesh.verts.length,97*97*7);assert.equal(mesh.indices.length,96*96*6);assert.ok(mesh.verts.every(Number.isFinite));assert.equal(Math.max(...mesh.indices),97*97-1);assert.equal(T.elevation(128,4,128),4.5);
});
test('perspective terrain rotation accepts 360 degrees and differentiates azimuth and elevation',()=>{
 const camera={yaw:-35,pitch:47,distance:1.65},p=T.project(.25,.14,.3,camera,1.5),full=T.project(.25,.14,.3,{...camera,yaw:325},1.5),other=T.project(.25,.14,.3,{...camera,yaw:55},1.5);assert.ok(p.every(Number.isFinite));assert.ok(p.every((x,i)=>Math.abs(x-full[i])<1e-9));assert.notDeepEqual(p,other);assert.notDeepEqual(p,T.project(.25,.14,.3,{...camera,pitch:80},1.5));
 const state=C.cleanState({scene3d:true,sceneCenter:[72.78,24.65],sceneZoom:13,sceneCamera:{yaw:365,pitch:82,distance:2,relief:2}});assert.equal(state.scene3d,true);assert.deepEqual(state.sceneCenter,[72.78,24.65]);assert.equal(state.sceneCamera.yaw,5);assert.equal(state.sceneCamera.pitch,82);
});
