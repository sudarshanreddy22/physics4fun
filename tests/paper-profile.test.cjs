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
  assert.match(studio,/host\.insertBefore\(drivePanel,host\.querySelector\('#p4fLibraryMenu'\)\)/);
  assert.match(studio,/if\(state\?\.phase==='connected'&&state\.folder\)/);
  assert.match(studio,/openDriveProfile\(\);\s*report\('Connect Google Drive and choose a folder in Profile/);
  assert.match(studio,/root\.disconnectDrive=\(\)=>\{[^\n]+disposed=true;paperStore\.dispose\(\);drive\?\.disconnect\(\);drivePanel\.remove\(\);root\.remove\(\)\}/);
  assert.match(studio,/<details class="ps-pattern" id="ps-pattern">/);
  assert.match(studio,/if\(\$\('#ps-pattern'\)\.contains\(invalid\)\)\$\('#ps-pattern'\)\.open=true/);
  for(const dashboard of ['admin.html','teacher.html']){
    const html=read(dashboard);
    assert.match(html,/paper-studio\.css\?v=12/);
    assert.match(html,/paper-studio\.js\?v=12/);
    assert.match(html,/dashboard-tools\.js\?v=12/);
  }
});


