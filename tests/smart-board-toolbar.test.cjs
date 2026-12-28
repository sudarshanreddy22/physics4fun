const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8');
test('outline icons are distinct and cover writing, grouped tools, and teaching commands',()=>{
 const window={};vm.runInNewContext(read('smart-board-icons.js'),{window});
 const names=['pen','highlight','erase','lasso','undo','redo','shapes','pan','files','insert','tools','teach','view','images2D','images3D','lab','classroom','ai','resource','replay','laser','remote','screen','text','math','dictionary','mindMap','exit'];
 const svgs=names.map(k=>window.P4FBoardIcons.svg(k));
 assert.equal(new Set(svgs).size,names.length);assert.ok(svgs.every(s=>s.includes('stroke="currentColor"')&&s.includes('viewBox="0 0 24 24"')));
});
test('compact toolbar preserves actual button callbacks, reaches all controls, and exposes labelled groups',()=>{
 const html=read('smart-board.html'),js=read('smart-board-toolbar.js'),css=read('smart-board-toolbar.css');
 assert.ok(html.indexOf('smart-board-toolbar.js')>html.indexOf('smart-board-books.js'));
 for(const k of ['pen','highlight','lasso','undo','redo','pan'])assert.ok(js.includes("findByKey('"+k+"')"));assert.match(js,/modeButton\('erase'/);assert.match(js,/\['shapes','Shapes'\]/);
 for(const k of ['Files','Insert','Edit','Teach','View'])assert.ok(js.includes("name:'"+k+"'"));
 assert.match(js,/grid.append\(b\)/);assert.doesNotMatch(js,/cloneNode\(/);
 assert.match(js,/leftovers=controls.filter/);assert.match(js,/drawer.addEventListener\('click'/);
 assert.match(css,/backdrop-filter:none!important/);assert.match(css,/max-width:700px/);
});

test('the left toolbar remains a single vertical column on every screen size',()=>{
 const css=read('smart-board-toolbar.css'),html=read('smart-board.html');
 assert.match(css,/\.sb-quick-tools,\.sb-tool-categories\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
 assert.match(css,/--studio-rail:52px/);assert.match(css,/--studio-rail:50px/);
 assert.match(css,/@media\(max-height:470px\)/);assert.match(css,/overflow-x:hidden/);
 assert.match(css,/\.sb-tool-grid\{display:grid;grid-template-columns:repeat\(2,/);
 assert.match(html,/smart-board-toolbar\.css\?v=glass1/);
});



test('Smart Board loader animates real board features before scripts and stops for authorization or an error',()=>{
 const html=read('smart-board.html'),books=read('smart-board-books.js');
 assert.doesNotMatch(html,/Opening your Smart Board/);
 assert.match(html,/id="sb-access" role="status" aria-label="Loading Smart Board" aria-busy="true"/);
 for(const feature of ['ink','geometry','select','pendulum','laser'])assert.match(html,new RegExp('class="sb-loading-'+feature+'"'));
 assert.match(html,/#sb-access\[hidden\]\{display:none!important\}/);
 assert.match(html,/prefers-reduced-motion:reduce/);
 assert.match(books,/function deny\(message\)\{gate.hidden=false;gate.setAttribute\('aria-busy','false'\);gate.removeAttribute\('aria-label'\);gate.setAttribute\('role','alert'\);gate.replaceChildren/);
 assert.match(books,/gate.setAttribute\('aria-busy','false'\);gate.hidden=true/);
 assert.match(html,/smart-board-books\.js\?v=loader1/);
});

test('both compact toolbars adopt static glass without live backdrop blur or sizing changes',()=>{
 const css=read('smart-board-toolbar.css'),glass=css.slice(css.indexOf('/* Lightweight glass:'));
 assert.match(glass,/--sb-glass-surface:linear-gradient\([^;]+rgba\(/);
 assert.match(glass,/\.studioRailFrame \.studioRail,\s*body\.sb-compact-tools footer\.sb-primary-dock\{[^}]+background:var\(--sb-glass-surface\)!important;[^}]+backdrop-filter:none!important;[^}]+-webkit-backdrop-filter:none!important/);
 assert.match(glass,/\.studioRailFrame \.studioCollapse\{[^}]+background:var\(--sb-glass-violet\)/);
 assert.match(glass,/\.sb-dock-button[^\n]+:is\(\.active,\[aria-expanded=true\],\[aria-pressed=true\]\)[\s\S]+background:var\(--sb-glass-violet\)!important;color:#fff!important/);
 assert.doesNotMatch(glass,/(?:^|[;{])\s*(?:width|height|padding|margin|animation|transition|filter):/);
 assert.doesNotMatch(glass,/backdrop-filter:\s*(?!none\b)[^;]+/);
});
