const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const home=read('dashboard-home.js'), studio=read('paper-studio.js'), css=read('dashboard-home.css');
test('staff use sparkle while students retain Doubts',()=>{
  assert.match(home,/admin\|\|teacher\?'AI Studio':'Doubts',admin\|\|teacher\?'✦':'doubts'/);
  assert.match(css,/#roleTabs button>span\.studioSparkle/);
});
test('studio tabs remain sticky below the fixed header and switch accessibly',()=>{
  assert.match(css,/\.studioSubtabs\{position:sticky;top:var\(--p4f-title-height,56px\)/);
  const source=home.slice(home.indexOf("let studioMode='create'"),home.indexOf('function route()'));
  function element(tag){return {tag,children:[],attrs:{},append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes},setAttribute(k,v){this.attrs[k]=v},focus(){this.focused=true}}}
  const host=element('div'), calls=[],scrolls=[];
  const context=vm.createContext({document:{createElement:element},home:host,window:{p4fTools:{studio(...args){calls.push(args);return true}},scrollTo(...args){scrolls.push(args)}}});
  vm.runInContext(source+'\nstudioHome();',context);
  const [tabs,pane]=host.children,[create,library,toolkit]=tabs.children;
  assert.equal(tabs.attrs.role,'tablist');assert.equal(create.textContent,'Create Paper');assert.equal(library.textContent,'Paper Library');assert.equal(toolkit.textContent,'Teaching Toolkit');
  assert.equal(create.attrs['aria-selected'],'true');assert.equal(library.attrs['aria-selected'],'false');
  library.onclick();assert.equal(calls.at(-1)[0],pane);assert.equal(calls.at(-1)[1],'library');assert.equal(library.attrs['aria-selected'],'true');assert.equal(create.tabIndex,-1);
  library.onkeydown({key:'ArrowLeft',preventDefault(){}});assert.equal(calls.at(-1)[1],'create');assert.equal(create.focused,true);assert.equal(scrolls.length,2);create.onkeydown({key:'ArrowLeft',preventDefault(){}});assert.equal(toolkit.attrs['aria-selected'],'true');assert.equal(pane.children[0].src,'teaching-toolkit.html?embedded=1');toolkit.onkeydown({key:'ArrowRight',preventDefault(){}});assert.equal(create.attrs['aria-selected'],'true');
});
test('editor is always open, with no redundant heading or quota progress bar',()=>{
  assert.doesNotMatch(studio,/<details><summary class="ps-top"|ps-top-total|ps-quota-track/);
  assert.match(studio,/<fieldset>\s*<div id="ps-create-view">/);
  assert.match(studio,/<span>Daily AI requests<\/span><strong id="ps-quota-count"/);
  assert.match(studio,/q\.remaining\+' \/ '\+q\.limit\+' left'/);
  assert.match(studio,/\$\('#ps-mark-total'\)\.textContent=marks/);
  assert.doesNotMatch(read('dashboard-tools.js'),/#paperStudio > details/);
});
test('library retains searchable, filterable papers and all export actions',()=>{
  assert.match(studio,/<div class="ps-lib-toolbar"><input id="ps-lib-search"/);
  assert.match(studio,/<details class="ps-lib-filter-panel"><summary>Filters/);
  assert.match(studio,/<button type="button" id="ps-lib-clear">Clear filters/);
  assert.match(studio,/tool\(actions,'file','Download file'/);
  assert.match(studio,/tool\(actions,'drive','Save to Drive'/);
  assert.match(studio,/tool\(actions,'share','Share to WhatsApp'/);
  assert.match(studio,/tool\(extra,'print','Print paper'/);
  assert.match(studio,/tool\(extra,'publish'/);
});
