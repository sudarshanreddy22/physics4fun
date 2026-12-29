const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
class Element{
 constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.innerHTML='';this.classList={add:(...cs)=>{this.attrs.class=[this.attrs.class,...cs].filter(Boolean).join(' ')},contains:c=>(this.attrs.class||'').split(' ').includes(c)}}
 setAttribute(k,v){this.attrs[k]=String(v)}
 append(...children){this.children.push(...children)}
}
const source=read('p4f-ui.js');
function api(route='/teacher'){
 const context={window:{},location:{pathname:route},document:{createElementNS:(ns,tag)=>new Element(tag),documentElement:new Element('html'),readyState:'loading',addEventListener:()=>{}}};
 vm.runInNewContext(source,context);return context.window.P4FUI;
}
function flatten(n){return [n,...n.children.flatMap(flatten)]}
test('section art is dimensional, untiled, distinct and uses bottom-navigation violet materials',()=>{
 const ui=api(),labels=['Learn','Notes','Worksheets','Mock Tests','PPTs','Simulations','Games','Progress','Classroom','Schools','AI Studio','Doubts','Paper Library','Account security','Bulk Registration','Maths4Physics','Mind Map','Flashcards','Notifications'];
 const art=labels.map(x=>ui.icon(x));
 assert.ok(art.every(x=>x.classList.contains('p4f-filled-art')));
 const drawings=art.map(x=>x.children.find(c=>c.tag==='g').innerHTML.replace(/p4f-ui-\d+/g,'ID'));
 assert.equal(new Set(drawings).size,labels.length);
 const ids=art.flatMap(x=>flatten(x).map(n=>n.attrs.id).filter(Boolean));
 assert.equal(new Set(ids).size,ids.length);
 assert.ok(art.every(x=>x.attrs['aria-hidden']==='true'&&x.attrs.viewBox==='0 0 32 32'));
});
test('unknown subsection uses its own supplied semantic path and layered bevel',()=>{
 const ui=api(),d='M2 7h19M5 8v12';const art=ui.icon('Custom chapter resource',d);
 const paths=flatten(art).filter(n=>n.tag==='path');
 assert.equal(paths.length,3);assert.ok(paths.every(n=>n.attrs.d===d));
 assert.match(paths[1].attrs.stroke,/^url\(#p4f-ui-/);assert.equal(paths[2].attrs.stroke,'#fff');
});
test('title and toolbar glyphs preserve contrast and have no backing tile',()=>{
 const ui=api(),art=ui.headerIcon('Notifications');
 assert.ok(art.classList.contains('p4f-header-glyph'));
 assert.ok(flatten(art).some(n=>n.tag==='stop'&&n.attrs['stop-color']==='#fff'));
 assert.ok(!flatten(art).some(n=>n.tag==='rect'));
});
test('original static navigation art retained; numbered fallback not reused for submenu cards',()=>{
 const s=read('dashboard-home.js');
 assert.match(s,/bar\.append\(button\(label,icon,\(\)=>go\(id\),true\)\)/);
 assert.match(s,/originalStyleArt\(label\)\|\|\(staticTab\?art\[icon\]:null\)/);
 assert.match(s,/customPaths\[key\]\|\|sectionIcon\(key\)\?\.path/);
});
test('all roles and learning page share cache-busted renderer and preserve specialist/brand assets',()=>{
 for(const f of ['admin.html','student.html','teacher.html','school.html','index.html','signin.html','learning-interface.html']){
  assert.match(read(f),/p4f-ui\.js\?v=20261229\.depth1/);
  assert.match(read(f),/p4f-ui\.css\?v=20261229\.depth1/);
 }
 assert.equal(api('/smart-board'),undefined);
 assert.match(source,/\.ps-brand-icon/);assert.match(source,/\.p4fa-avatar-grid/);
 assert.match(source,/\.sec-icon-3d svg/);assert.match(source,/new MutationObserver/);
});
