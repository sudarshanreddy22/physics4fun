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
const actualLabels=['Simulations','Notes','Descriptive','Objective','PPTs','Play & Learn','Mind Maps','Glossary','Maths4Physics','IFP Teaching Mode','What If? Experiments','Resources','Chapters','Drafts','Student history','Doubts inbox','My resources','Manage questions'];
test('every section in the reported phone screenshots resolves to a separate solid illustration',()=>{
 const ui=api(),icons=actualLabels.map(x=>ui.icon(x,'M4 3h16v18H4z'));
 assert.ok(icons.every(x=>x.classList.contains('p4f-filled-art')));
 assert.equal(new Set(icons.map(x=>x.attrs['data-icon-art'])).size,actualLabels.length);
 const drawings=icons.map(x=>x.children.find(c=>c.tag==='g').innerHTML.replace(/p4f-ui-\d+/g,'ID'));
 assert.equal(new Set(drawings).size,actualLabels.length);
 assert.ok(drawings.every(x=>x.includes('fill="url(#ID')&&!x.includes('stroke="#5b21b6"')));
 assert.ok(icons.every(x=>x.attrs['aria-hidden']==='true'&&x.attrs.viewBox==='0 0 100 100'&&x.attrs.stroke==='none'));
});
test('solid artwork also covers school, account, assessments and progress metrics',()=>{
 const ui=api(),labels=['Learn','Worksheets','Mock Tests','Progress','Classroom','Schools','Students','Teachers','AI Studio','Doubts','Paper Library','Account security','Bulk Registration','Flashcards','Notifications','Average score','Best score','Least score','Accuracy','Worksheets visited','Worksheets completed','Grade rank','Learning streak','Personal details','Academic details','Account information','Preferences','Connected services','Subscription','Referrals'];
 const icons=labels.map(x=>ui.icon(x,'M4 4h16v16H4z'));
 assert.ok(icons.every(x=>x.classList.contains('p4f-filled-art')),labels.filter((x,i)=>!icons[i].classList.contains('p4f-filled-art')).join(', '));
 const ids=icons.flatMap(x=>flatten(x).map(n=>n.attrs.id).filter(Boolean));
 assert.equal(new Set(ids).size,ids.length);
 for(const icon of icons){
  const g=icon.children.find(c=>c.tag==='g');
  const refs=Array.from(g.innerHTML.matchAll(/url\(#([^)]*)\)/g),m=>m[1]);
  const valid=new Set(flatten(icon).map(n=>n.attrs.id));
  assert.ok(refs.every(id=>valid.has(id)),icon.attrs['data-icon-art']);
 }
});
test('a genuinely unknown control retains its supplied geometry without embossed outlines',()=>{
 const ui=api(),d='M2 7h19M5 8v12';const icon=ui.icon('Custom unnamed glyph',d);
 const paths=flatten(icon).filter(n=>n.tag==='path');
 assert.equal(paths.length,1);assert.equal(paths[0].attrs.d,d);
 assert.match(paths[0].attrs.stroke,/^url\(#p4f-ui-/);
 assert.ok(icon.classList.contains('p4f-compact-art'));
});
test('purple title bar uses the actual solid forms with rich violet faces and white highlights',()=>{
 const ui=api(),titles=['Learning Resources','Progress','Notifications','Download','Menu','Search','Filter','Refresh','Save','Back'];
 for(const label of titles){const icon=ui.headerIcon(label);assert.ok(icon.classList.contains('p4f-header-glyph'));assert.ok(icon.classList.contains('p4f-filled-art'));assert.ok(flatten(icon).some(n=>n.tag==='stop'&&n.attrs['stop-color']==='#fff'));assert.ok(flatten(icon).some(n=>n.tag==='stop'&&n.attrs['stop-color']==='#7c3aed'));assert.ok(!flatten(icon).some(n=>n.tag==='feMorphology'));assert.ok(!icon.children.find(n=>n.tag==='g').attrs.filter)}
});
test('original bottom-tab artwork stays unchanged; new artwork handles subsection cards',()=>{
 const s=read('dashboard-home.js');
 assert.match(s,/bar\.append\(button\(label,icon,\(\)=>go\(id\),true\)\)/);
 assert.match(s,/staticTab\?\(originalStyleArt\(label\)\|\|art\[icon\]\):null/);
 assert.match(s,/shared\.icon\(label,customPaths\[key\]\|\|sectionIcon\(key\)\?\.path\)/);
 assert.match(read('account-profile.js'),/global\.P4FUI\.icon\(key==='book'\?'Academic details':key\)/);
});
test('all roles and the learning page use the cache-busted art; specialists and brands are excluded',()=>{
 for(const f of ['admin.html','student.html','teacher.html','school.html','index.html','signin.html','learning-interface.html']){
  assert.match(read(f),/p4f-ui\.js\?v=(?:20261229\.polished2|20261230\.downloads1|20261230\.header2|20261230\.header3|20261230\.header4)/);
  assert.match(read(f),/p4f-ui\.css\?v=(?:20261229\.polished2|20261230\.downloads1|20261230\.header2|20261230\.header3|20261230\.header4)/);
 }
 assert.equal(api('/smart-board'),undefined);
 assert.match(source,/\.ps-brand-icon/);assert.match(source,/\.p4fa-avatar-grid/);
 assert.match(source,/\.sec-icon-3d svg/);assert.match(source,/new MutationObserver/);
});

test('bell and menu header glyphs have distinct sculpted artwork, not plain strokes',()=>{
 const ui=api();for(const key of ['bell','menu']){const icon=ui.headerIcon(key),normal=ui.icon(key);const art=icon.children.find(n=>n.tag==='g').innerHTML;assert.equal(icon.attrs['data-icon-art'],key);assert.ok(art.includes('fill="url(#'));assert.notEqual(art.replace(/p4f-ui-\d+/g,'ID'),normal.children.find(n=>n.tag==='g').innerHTML.replace(/p4f-ui-\d+/g,'ID'));assert.ok((art.match(/fill="url\(#/g)||[]).length>=6)}
 assert.match(read('dashboard-home.js'),/menu\.replaceChildren\(window\.P4FUI\.headerIcon\('menu'\)\)/);
 assert.match(read('dashboard-tools.js'),/bell\.append\(window\.P4FUI\.headerIcon\('bell'\),el\('small',''\)\)/);
 assert.match(read('dashboard-tools.js'),/bell\.lastChild\.textContent=total/);
});
test('five board names occupy one compact row without inheriting icon sizing',()=>{
 const h=read('dashboard-home.js'),css=read('dashboard-home.css');
 assert.match(h,/tabs\.dataset\.count=String\(count\)/);
 assert.match(h,/b\.onclick=\(\)=>change\(board,opt\.value\)/);
 assert.match(h,/b\.textContent=opt\.textContent\.trim\(\)/);
 assert.doesNotMatch(h,/p4fBoardLabel/);
 assert.match(css,/data-count="5"\]\{grid-template-columns:minmax\(42px,.76fr\)/);
 assert.doesNotMatch(css.slice(css.indexOf('/* Compact board selector')), /grid-column:span/);
 assert.match(css,/font-size:clamp\(9px,2.75vw,12px\)/);
 assert.match(css,/overflow-wrap:normal!important;word-break:normal!important;hyphens:none!important/);
});

test('dashboard headers do not mirror generic search, select or refresh controls',()=>{
 const h=read('dashboard-home.js');
 const block=h.slice(h.indexOf('function placeBack('),h.indexOf('backButton.onclick='));
 assert.doesNotMatch(block,/const controls=|querySelector\('input\[type=search\]|querySelector\('select'\)|button\[id\^=refresh\]/);
 assert.match(block,/of pendingHeaderActions/);
 assert.match(block,/syncHeaderContext\(id\)/);
 const tools=read('dashboard-tools.js');
 assert.match(tools,/headerAction\?\.\('Mark all read'/);
 assert.match(tools,/headerAction\?\.\('Publish notice'/);
});
test('global notification shortcut is only visible on actual top-level tabs',()=>{
 const h=read('dashboard-home.js'),src=h.slice(h.indexOf('function syncHeaderContext('),h.indexOf('function openSubsection('));
 const cases=[['overview',true,false,false],['learn',true,false,false],['learn',false,false,true],['learn',true,true,true],['news',true,false,true],['staffDoubts',true,false,true],['accountProfile',true,false,true]];
 for(const [id,hidden,sub,expected] of cases){
  let state;
  const header={classList:{toggle:(name,on)=>{assert.equal(name,'p4f-contextual-header');state=on}}};
  const tabs=['overview','learn','assessments','space','aiStudio'].map(x=>['',0,x]);
  const fn=new Function('panel','subsection','tabs','header','id',src+'\n syncHeaderContext(id);');
  fn({hidden},sub?{}:null,tabs,header,id);assert.equal(state,expected,id);
 }
 assert.match(h,/body:has\(#p4fLibraryPanel\)>header\.p4f-right-shell\.p4f-contextual-header #p4fWorkspaceDisplay #hubBell:not\(\[hidden\]\)\{display:none!important\}/);
});
