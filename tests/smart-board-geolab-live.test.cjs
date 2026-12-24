// Exercise real GeoLab UI/session code with a small DOM + renderer test double.
// This does not claim to validate browser WebGL or visual fidelity.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Core=require('../smart-board-geolab-core.js');
const mountains=require('../smart-board-geolab-mountains.json');
class Node{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={};this.dataset={};this.attributes={};this.listeners={};this.hidden=false;this.disabled=false;this.value='';this.clientWidth=660;this.clientHeight=420;this.width=660;this.height=420;this.textContent='';this.classList={contains:()=>true};}
 append(...ns){for(const n of ns){n.remove?.();this.children.push(n);n.parent=this}}
 add(n){this.append(n)}
 replaceChildren(...ns){for(const n of this.children)n.parent=null;this.children=[];this.append(...ns)}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]}
 addEventListener(k,fn){this.listeners[k]=fn}
 showModal(){this.open=true}
 close(){this.open=false;this.listeners.close?.()}
 click(){if(!this.disabled)return this.onclick?.()}
 contains(n){return n===this||this.children.some(c=>c.contains(n))}
 querySelector(tag){return all(this).find(n=>n!==this&&n.tagName===tag)||null}
 getBoundingClientRect(){return {left:0,top:0,width:660,height:420}}
 getContext(){return {fillRect(){},drawImage(){},fillText(){},save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){}}}
 toDataURL(){return 'data:image/png;base64,dGVzdA=='}
}
function all(root){return [root,...root.children.flatMap(all)]}
const named=(root,t)=>all(root).find(n=>n.tagName==='button'&&n.textContent===t);
class FakeMap{
 constructor(o){this.container=o.container;this.style=o.style;this.sources={};this.layers={};this.events={};this.center=o.center;this.zoom=o.zoom;this.pitch=o.pitch;this.bearing=o.bearing;this.canvas=new Node('canvas');this.container.append(this.canvas);FakeMap.last=this;setImmediate(()=>this.emit('load'))}
 addControl(){} on(k,fn){(this.events[k]||=[]).push(fn)} emit(k,e={}){for(const f of this.events[k]||[])f(e)}
 getStyle(){return this.style} addSource(id,o){this.sources[id]={...o,setData(d){this.data=d}}} getSource(id){return this.sources[id]} removeSource(id){delete this.sources[id]}
 addLayer(o){this.layers[o.id]=o}getLayer(id){return this.layers[id]}removeLayer(id){delete this.layers[id]}setLayoutProperty(id,k,v){(this.layers[id].layout||={})[k]=v}setPaintProperty(id,k,v){(this.layers[id].paint||={})[k]=v}
 setTerrain(t){this.terrain=t}setProjection(){}stop(){}resize(){}remove(){this.removed=true;this.canvas.remove()}
 getZoom(){return this.zoom} getPitch(){return this.pitch}getBearing(){return this.bearing}getCenter(){return {lng:this.center[0],lat:this.center[1]}}
 jumpTo(o){this.easeTo(o)}flyTo(o){this.easeTo(o)}easeTo(o){Object.assign(this,o);this.emit('moveend')}fitBounds(bounds,o){this.center=[(bounds[0][0]+bounds[1][0])/2,(bounds[0][1]+bounds[1][1])/2];this.zoom=8;this.pitch=o.pitch??this.pitch;this.emit('moveend')}
 areTilesLoaded(){return true}getCanvas(){return this.canvas}project(q){return {x:((q[0]-68)/30)*660,y:((36-q[1])/28)*420}}
}
class Popup{setLngLat(){return this}setDOMContent(){return this}addTo(){return this}remove(){}}
function env({dedicated=false,brokenMap=false}={}){
 const body=new Node('body'),head=new Node('head'),html=new Node('html');html.append(body,head);
 const c=new Node('canvas');body.append(c);const page={bg:'Black',items:[]},board={id:'b',index:0,pages:[page]};
 let selected=null,saves=0;
 const context={window:{P4FGeoLabCore:Core,P4FBoardIcons:{render(){}},P4FBoardUserId:'test',addEventListener(){},maplibregl:{Map:FakeMap,NavigationControl:class{},ScaleControl:class{},Popup},mlcontour:{DemSource:class{setupMaplibre(){}contourProtocolUrl(){return 'test-contours://{z}/{x}/{y}'}}}},document:{body,head,documentElement:html,createElement:t=>new Node(t),querySelector:()=>null,getElementById:()=>null,addEventListener(){}},P4FBoardPopups:{header:()=>new Node('header')},MutationObserver:class{observe(){}},Option:class extends Node{constructor(name,value){super('option');this.textContent=name;this.value=value}},AbortSignal,fetch:async url=>({ok:true,json:async()=>url.includes('mountains.json')?mountains:{version:8,sources:{},layers:[]},text:async()=>JSON.stringify({type:'FeatureCollection',features:[]})}),c,board,p:()=>page,zoom:1,ox:0,oy:0,tool:'pen',status(){},snapshot(){},change(){context.draw()},save(){saves++},choose(t){context.tool=t;context.draw()},draw(){},$:()=>new Node('button'),setTimeout:(f,t)=>t>2000?0:setTimeout(f,t),clearTimeout,requestAnimationFrame:f=>{setImmediate(f);return 1},cancelAnimationFrame(){},matchMedia:()=>({matches:false}),performance,console};
 if(brokenMap)context.window.maplibregl.Map=class{constructor(){throw Error('Map unavailable')}};
 if(dedicated)context.window.P4FGeoTerrain={create(host,opts){const model={ready:false,camera:{yaw:14,pitch:47,distance:1.65,relief:1.35},canvas:new Node('canvas'),credits:'Real DEM test',load:async(center,zoom,title,saved)=>{model.location=center;model.zoom=zoom;model.ready=true;if(saved)model.camera=saved;opts.onReady(true);return true},setContours(){},stop(){},orbit(){model.camera.yaw=180;opts.onChange()},reset(){},resize(){},dispose(){model.disposed=true}};host.append(model.canvas);context.model=model;return model}};
 context.window.P4FBoardSelection={current:()=>context.tool==='select'?selected:null,select(item){selected=item;context.choose('select')},mutate(fn){fn(selected);context.change()},addControl:()=>new Node('button')};
 vm.runInNewContext(fs.readFileSync('smart-board-geolab.js','utf8'),context);
 return {context,body,page,saves:()=>saves};
}
const tick=()=>new Promise(r=>setImmediate(r));
test('insert moves the running terrain map onto the page; controls change its camera and closing returns to writing',async()=>{
 const {context,body,page,saves}=env();
 context.window.P4FGeoLab.open();
 for(let i=0;i<4;i++)await tick();
 const dialog=all(body).find(n=>n.tagName==='dialog'),search=all(dialog).find(n=>n.placeholder==='Find hills, rivers, cities, states or districts');
 search.value='Aravali hills';search.oninput();named(dialog,'Aravalli Hills / Aravalli Range').click();
 for(let i=0;i<4;i++)await tick();
 const map=FakeMap.last;assert.ok(map.getSource('geo-mask').data.features.length>0);
 await named(dialog,'Explore in 3D').click();
 for(let i=0;i<4;i++)await tick();
 assert.ok(map.terrain);assert.ok(map.getSource('geo-detail'));assert.ok(map.getSource('geo-contours'));
 await named(dialog,'Insert live map').click();
 assert.equal(page.items.length,1);assert.equal(page.items[0].geoInteractive,true);
 const frame=all(body).find(n=>n.className==='geo-live-map');assert.ok(frame);assert.ok(frame.contains(map.container));assert.equal(dialog.open,false);assert.equal(map.removed,undefined);
 named(frame,'Contours').click();map.flyTo({center:[72.8,24.7],zoom:13,pitch:61});named(frame,'Write / close').click();
 assert.equal(context.tool,'pen');assert.equal(map.removed,true);assert.ok(!all(body).includes(frame));assert.equal(page.items[0].geoLab.contours,false);assert.ok(Math.abs(page.items[0].geoLab.center[0]-72.8)<1e-8);assert.ok(saves()>0);
});

test('a catalog place opens and saves the dedicated 3D mesh even when the 2D map renderer is unavailable',async()=>{
 const {context,body,page}=env({dedicated:true,brokenMap:true});context.window.P4FGeoLab.open();for(let i=0;i<4;i++)await tick();
 const dialog=all(body).find(n=>n.tagName==='dialog'),search=all(dialog).find(n=>n.placeholder==='Find hills, rivers, cities, states or districts');search.value='Aravali hills';search.oninput();named(dialog,'Aravalli Hills / Aravalli Range').click();for(let i=0;i<4;i++)await tick();
 assert.deepEqual(Array.from(context.model.location),[72.78,24.65]);assert.ok(context.model.ready);assert.equal(named(dialog,'Insert live map').disabled,false);
 await named(dialog,'Insert live map').click();assert.equal(page.items[0].geoLab.scene3d,true);assert.equal(page.items[0].geoInteractive,true);
 const frame=all(body).find(n=>n.className==='geo-live-map');assert.ok(frame.contains(context.model.canvas));named(frame,'360°').click();named(frame,'Write / close').click();assert.equal(page.items[0].geoLab.sceneCamera.yaw,180);assert.ok(context.model.disposed);
 context.window.P4FGeoLab.openLive(page.items[0]);for(let i=0;i<4;i++)await tick();assert.equal(context.model.camera.yaw,180);
});
