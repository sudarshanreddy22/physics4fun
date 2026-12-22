const test=require('node:test'),assert=require('node:assert/strict'),core=require('../smart-board-3d-core.js');
test('all 16 models render valid finite geometry at arbitrary rotations',()=>{
  assert.equal(Object.keys(core.models).length,16);
  for(const [id,model] of Object.entries(core.models)){
    for(const angle of [{yaw:0,pitch:0,roll:0},{yaw:153,pitch:-127,roll:71},{yaw:-180,pitch:180,roll:-178}]){
      const svg=core.render(id,angle);
      assert.ok(svg.startsWith('<svg ')&&svg.endsWith('</svg>')&&svg.includes('<polygon '),model.name);
      assert.ok(!/NaN|Infinity/.test(svg),model.name);
    }
  }
});
test('yaw, pitch and roll each change projection and accept full 360 degree turns',()=>{
  const a=core.render('cuboid',{yaw:12,pitch:23,roll:34});
  for(const k of ['yaw','pitch','roll']){const o={yaw:12,pitch:23,roll:34};o[k]+=77;assert.notEqual(core.render('cuboid',o),a)}
  assert.equal(core.render('cuboid',{yaw:372,pitch:383,roll:394}),a);
  assert.equal(core.options({zoom:43,color:'invalid'}).zoom,1.65);
  assert.equal(core.options({zoom:43,color:'invalid'}).color,'#805acb');
});
