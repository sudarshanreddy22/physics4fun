const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),html=read('simulations.html'),css=read('simulations.css'),app=read('simulations-app.js'),render=read('simulations-render.js'),legacy=read('simulations-legacy-layout.js');
test('every application ID exists once and selected scene keeps controls and readings in left rail',()=>{
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const m of app.matchAll(/\$\('([^']+)'\)/g))assert.ok(ids.includes(m[1]),m[1]);
  const rail=html.slice(html.indexOf('<aside class="controls"'),html.indexOf('</aside>'));
  for(const id of ['play','reset','speed','vision','view3d','detailsToggle','simulationRemote','rotationControls','params','readouts'])assert.ok(rail.includes('id="'+id+'"'),id);
  assert.ok(rail.indexOf('id="params"')<rail.indexOf('id="readouts"'));
});
test('full viewport layout has a non-scrolling shell, fixed left rail and portrait adaptation',()=>{
  assert.match(css,/html\.lab-open,body\.lab-open\{[^}]*100dvh[^}]*overflow:hidden/);
  assert.match(css,/\.workbench\{[^}]*grid-template-columns:clamp\(260px,24vw,400px\) minmax\(0,1fr\)/);
  assert.match(css,/#lab \.workbench\{grid-template-columns:minmax\(0,1fr\);grid-template-rows:minmax\(110px/);assert.match(css,/#lab \.stage\{grid-column:1;grid-row:1\}/);assert.match(css,/#lab \.controls\{grid-column:1;grid-row:3/);assert.match(css,/#lab \.rail-closed \.controls\{display:none\}/);assert.doesNotMatch(html,/class="hero"|id="filters"|Curriculum library/);
  assert.match(app,/classList\.add\('lab-open'\)/);
  assert.match(app,/classList\.remove\('lab-open'\)/);
  assert.match(app,/function launchNative\(id\)\{gate\(/);assert.doesNotMatch(app,/enterLabFullscreen/);assert.match(css,/\.controls\{grid-column:1;grid-row:1\}/);
  assert.match(app,/details'\)\.showModal\(\)/);
});
test('photo backgrounds are local and have fallback, and label toggles receive a boolean',()=>{
  assert.ok(fs.statSync(path.join(root,'simulations-backgrounds.webp')).size>1000);
  assert.match(render,/backgroundPhotos\.src='\/simulations-backgrounds\.webp'/);
  assert.match(render,/if\(schematic\|\|!backgroundReady/);
  assert.match(render,/\(g,p,labels\);else/);
  assert.match(render,/if\(id==='pendulum'\)pendulum\(g,p,t,state,labels\)/);
});
test('existing chapter layout wraps known content without modifying original experiment scripts',()=>{
  assert.match(legacy,/scene\.append\(canvas\[0\]\)/);
  assert.match(legacy,/rail\.append\(title,controls\[0\]\)/);
  assert.match(legacy,/return '<!doctype html>'\+doc\.documentElement\.outerHTML/);
  assert.match(legacy,/if\(unexpected\.length\)return html/);
});
