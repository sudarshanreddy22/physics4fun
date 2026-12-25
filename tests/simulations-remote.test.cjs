const {test}=require('node:test'),assert=require('node:assert/strict'),P=require('../simulations-remote-protocol.js'),style=require('../simulations-style.js'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const state={experiment:'abc',parameters:[{type:'range',min:0,max:10,step:.5},{type:'choice',values:['On','Off']},{type:'action'}],actions:[{key:'reset'}],rotation:{yaw:0,pitch:0}};
const cmd=(kind,data)=>P.command(state,{kind,experiment:'abc',...data});
test('remote only accepts current experiment, bounded parameters and declared supported commands',()=>{
 assert.equal(P.command(state,{kind:'angle',experiment:'old',index:0,value:1}),null);
 assert.deepEqual(cmd('angle',{index:0,value:10.7}),{type:'parameter',index:0,value:10});
 assert.deepEqual(cmd('angle',{index:0,value:2.26}),{type:'parameter',index:0,value:2.5});
 for(const v of [NaN,Infinity,'2',null])assert.equal(cmd('angle',{index:0,value:v}),null);
 assert.equal(cmd('angle',{index:-1,value:2}),null);assert.equal(cmd('angle',{index:1,value:2}),null);
 assert.deepEqual(cmd('angle',{index:1,value:1}),{type:'parameter',index:1,value:'Off'});
 assert.deepEqual(cmd('angle',{index:2,value:1}),{type:'action',index:2});
 assert.equal(cmd('angle',{index:2,value:0}),null);
 assert.equal(cmd('mode',{action:'delete'}),null);assert.deepEqual(cmd('mode',{action:'reset'}),{type:'mode',action:'reset'});
 assert.deepEqual(cmd('rotation',{index:1,value:100}),{type:'rotation',index:1,value:85});
 assert.equal(P.command({...state,rotation:null},{kind:'rotation',experiment:'abc',index:0,value:10}),null);
});
test('pairing reuses private staff transport and validates sandbox source and session token',()=>{
 const host=read('simulations-remote-host.js'),app=read('simulations-app.js'),legacy=read('simulations-legacy-layout.js'),mobile=read('simulation-remote.js');
 assert.match(host,/context\.host/);assert.match(host,/P4FRemoteAccess\.createHost/);assert.match(mobile,/P4FRemoteAccess\.connect/);
 assert.match(app,/event\.source!==els\.frame\.contentWindow/);assert.match(app,/d\?\.token!==legacyToken/);assert.match(legacy,/e\.source!==parent/);assert.match(legacy,/e\.data\?\.token!==token/);
 assert.match(mobile,/experiment:state\.experiment/);
});
test('classroom ink is legible without replacing semantic hues',()=>{assert.equal(style.ink('#143141'),'#143141');assert.notEqual(style.ink('#ffffff'),'#ffffff');assert.match(style.ink('#ffeeaa88'),/^#[0-9a-f]{6}88$/)});
test('all 47 native models render in both classroom and realistic modes without exceptions',()=>{
 const win={P4FSimulationCore:require('../simulations-core.js'),P4FAdvanced:require('../simulations-advanced.js'),P4FOptics:require('../simulations-optics.js'),P4FLabStyle:style,dispatchEvent(){}};
 const gradient={addColorStop(){}},ctx=new Proxy({}, {get(o,k){return k in o?o[k]:k==='createLinearGradient'||k==='createRadialGradient'?()=>gradient:()=>{}},set(o,k,v){o[k]=v;return true}});
 const canvas={width:1000,height:600,getContext:()=>ctx};const globals={window:win,Image:class{},Math,console};for(const file of ['simulations-render.js','simulations-advanced-render.js'])vm.runInNewContext(read(file),globals);
 const C=win.P4FSimulationCore,A=win.P4FAdvanced,O=win.P4FOptics;
 for(const m of [...C.models,...A.models])for(const diagram of [true,false]){const p=C.defaults(m);assert.doesNotThrow(()=>{if(O.isOptic(m.id))O.draw(canvas,m.id,p,true,!diagram);else if(A.byId(m.id))win.P4FAdvancedRender.draw(canvas,m.id,p,.5,true,diagram);else win.P4FSimulationRender.draw(canvas,m.id,p,.5,null,true,diagram)},m.id)}
});
