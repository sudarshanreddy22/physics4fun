const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const source=read('dashboard-tools.js');
function fixture(role){
  const created=[],profile={id:'p4fIntegratedResources'},parent={append(n){n.parentNode=this}},window={addEventListener(){}};
  const element=()=>({hidden:true,children:[],innerHTML:'',setAttribute(){},lastChild:{textContent:''},append(){},querySelector(){return null}});
  const doc={createElement:element,getElementById(id){return id==='p4fIntegratedResources'?profile:null}};
  window.createPaperStudio=account=>{
    const instance={uid:account.uid,mounted:0,activated:0,disposed:0,mountDriveProfile(host){assert.equal(host,profile);this.mounted++},activate(){this.activated++},disconnectDrive(){this.disposed++},querySelector(){return {open:false}}};
    created.push(instance);return instance;
  };
  const context=vm.createContext({window,document:doc,localStorage:{getItem(){return null}},sessionStorage:{getItem(){return null}},MutationObserver:class{observe(){}},setInterval(){return 1},clearInterval(){},setTimeout(){},clearTimeout(){}});
  vm.runInContext(source,context);
  const ui={home:element(),panel:element(),teacher:role==='teacher',admin:role==='admin',route:()=> 'overview',render(){},go(){}};
  window.p4fTools.bind(ui);
  return {api:window.p4fTools,created,parent,start:uid=>window.p4fTools.start({},uid,{role},{uid})};
}
for(const role of ['admin','teacher'])test(role+' gets Profile Drive before visiting Studio, and reuses that session',async()=>{
  const f=fixture(role);await f.start('staff1');assert.equal(f.created.length,1);const studio=f.created[0];assert.equal(studio.mounted,1);assert.equal(studio.activated,0);
  assert.equal(f.api.studio(f.parent),true);assert.equal(studio.parentNode,f.parent);assert.equal(studio.activated,1);
  await f.start('staff1');assert.equal(f.created.length,1);assert.equal(studio.disposed,0);
  f.api.stop();assert.equal(studio.disposed,1);
  await f.start('staff2');assert.equal(f.created.length,2);assert.notEqual(f.created[1],studio);assert.equal(f.created[1].uid,'staff2');
  f.api.stop();
});
test('students never instantiate the staff Drive access',async()=>{
  const f=fixture('student');await f.start('student1');assert.equal(f.created.length,0);assert.equal(f.api.studio(f.parent),false);f.api.stop();
});
test('Drive panel is moved to Profile; Save uses existing selected destination and redirects incomplete setup',()=>{
  const studio=read('paper-studio.js');
  assert.match(studio,/const drivePanel=\$\('#ps-drive-panel'\);\s*drivePanel\.remove\(\)/);
  assert.match(studio,/host\.append\(drivePanel,geminiPanel\)/);
  assert.match(studio,/if\(state\?\.phase==='connected'&&state\.folder\)/);
  assert.match(studio,/openDriveProfile\(\);\s*report\('Connect Google Drive and choose a folder in Profile/);
  assert.match(studio,/root\.disconnectDrive=\(\)=>\{[^\n]+disposed=true;[^\n]+geminiPanel\.remove\(\);paperStore\.dispose\(\);drive\?\.disconnect\(\);drivePanel\.remove\(\);root\.remove\(\)\}/);
  assert.match(studio,/<details class="ps-pattern" id="ps-pattern">/);
  assert.match(studio,/if\(\$\('#ps-pattern'\)\.contains\(invalid\)\)\$\('#ps-pattern'\)\.open=true/);
  for(const dashboard of ['admin.html','teacher.html']){
    const html=read(dashboard);
    assert.match(html,/paper-studio\.css\?v=15/);
    assert.match(html,/paper-studio\.js\?v=15/);
    assert.match(html,/dashboard-tools\.js\?v=12/);
  }
});




test('draft file tools use readable text beside vector icons and the solution toggle expands accessibly',()=>{
  const studio=read('paper-studio.js');
  const helpers=studio.slice(studio.indexOf('  function node('),studio.indexOf('  const isIIT='));
  const icons=studio.slice(studio.indexOf('  const iconPaths='),studio.indexOf('  function grow('));
  const sync=studio.match(/function syncSolutionToggle\(\)\{[^\n]+\}/)[0];
  function element(tag){
    return {tag,children:[],attributes:{},set textContent(v){this.children=v?[v]:[]},get textContent(){return this.children.filter(x=>typeof x==='string').join('')},append(...items){this.children.push(...items)},setAttribute(name,value){this.attributes[name]=value}};
  }
  const document={createElement:element},parent=element('div');
  const context=vm.createContext({document,parent});
  vm.runInContext(helpers+icons+sync+`
    globalThis.pdf=tool(parent,'pdf','Download PDF',()=>{},'ps-file-pdf','PDF');
    globalThis.docx=tool(parent,'docx','Download Word DOCX',()=>{},'ps-file-docx','DOCX');
    globalThis.solution={hidden:true};
    globalThis.toggle=button(parent,'',()=>{solution.hidden=!solution.hidden;syncSolutionToggle()});
    syncSolutionToggle();
  `,context);
  for(const name of ['pdf','docx']){
    const button=context[name];
    assert.equal(button.textContent,name.toUpperCase());
    assert.equal(button.children[0].className,'ps-icon-wrap');
    assert.match(button.children[0].innerHTML,/ps-brand-icon/);
    assert.doesNotMatch(button.children[0].innerHTML,/<text/);
  }
  assert.equal(context.toggle.textContent,'View Solution');
  assert.equal(context.toggle.attributes['aria-expanded'],'false');
  assert.match(context.toggle.children[1].innerHTML,/m6 9 6 6 6-6/);
  context.toggle.onclick();
  assert.equal(context.toggle.textContent,'Hide Solution');
  assert.equal(context.toggle.attributes['aria-expanded'],'true');
  context.toggle.onclick();
  assert.equal(context.toggle.textContent,'View Solution');
  assert.match(read('paper-studio.css'),/button\.ps-solution-toggle\{[^}]*font:650 12px\/1 system-ui/);
  assert.match(read('paper-studio.css'),/button\.ps-solution-toggle\[aria-expanded="true"\][^{]*\{transform:rotate\(180deg\)/);
});
