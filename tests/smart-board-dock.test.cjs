const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function environment(){
 const observers=new Map(),events=new Map(),store=new Map();
 class Node{
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.attributes={};this.events={};this.dataset={};this.className='';this.hidden=false;this.style={setProperty(){}};this.offsetWidth=280;this.offsetHeight=42;this.clientWidth=380;this.clientHeight=700;this._text='';const names=()=>new Set(this.className.split(/\s+/).filter(Boolean));this.classList={add:(...ks)=>{const n=names();ks.forEach(k=>n.add(k));this.className=[...n].join(' ')},contains:k=>names().has(k),toggle:(k,force)=>{const n=names(),value=force??!n.has(k);value?n.add(k):n.delete(k);this.className=[...n].join(' ');return value}}}
  set textContent(v){this._text=String(v);for(const cb of observers.get(this)||[])cb()} get textContent(){return this._text}
  setAttribute(k,v){this.attributes[k]=String(v)}
  detach(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}
  append(...nodes){for(const n of nodes){n.detach();n.parent=this;this.children.push(n)}}
  prepend(n){n.detach();n.parent=this;this.children.unshift(n)}
  replaceChildren(...ns){this.children.forEach(n=>n.parent=null);this.children=[];this.append(...ns)}
  before(n){const parent=this.parent;n.detach();parent.children.splice(parent.children.indexOf(this),0,n);n.parent=parent}
  contains(n){return this===n||this.children.some(c=>c.contains(n))}
  matches(s){if(s.startsWith('.'))return this.classList.contains(s.slice(1));if(s.startsWith('#'))return this.id===s.slice(1);if(s==='[data-tool]')return !!this.dataset.tool;const m=s.match(/^\[data-tool="([^"]+)"\]$/);if(m)return this.dataset.tool===m[1];if(s==='dialog[open]')return this.tagName==='DIALOG'&&this.open;return this.tagName===s.toUpperCase()}
  querySelectorAll(s){return this.children.flatMap(n=>[...(n.matches(s)?[n]:[]),...n.querySelectorAll(s)])}
  querySelector(s){return this.querySelectorAll(s)[0]||null}
  getBoundingClientRect(){return {left:100,width:this.offsetWidth}}
  addEventListener(k,fn){this.events[k]=fn}
  focus(){this.focused=true}
  click(){this.onclick?.()}
  showModal(){this.open=true}close(){this.open=false}
 }
 const body=new Node('body'),html=new Node('html');html.append(body);html.classList.add('sb-authorized');
 const node=(tag,parent,id,cls)=>{const n=new Node(tag);if(id)n.id=id;if(cls)n.className=cls;parent.append(n);return n};
 const header=node('header',body),footer=node('footer',body),filebar=node('div',header,null,'filebar'),tools=node('aside',body,'tools'),oldPalette=node('div',footer,null,'palettebar'),pagebar=node('div',footer,null,'pagebar'),swatches=node('div',oldPalette,null,'swatches');
 for(const k of ['new','saved','save','saveas','edit','import','out','insert','full','close'])node('button',filebar,k);
 for(const k of ['select','pan','pen','highlight','erase','line','arrow','rect','ellipse','text','undo','redo','clear','image'])node('button',tools).dataset.tool=k;
 for(const k of ['color','width','bg'])node('input',oldPalette,k);
 for(const k of ['prev','next','page','add','zoomout','zoomin','reset'])node('button',pagebar,k);
 const status=node('span',header,'status'),canvas=node('canvas',body,'canvas'),obj=node('div',body),$=id=>html.querySelector('#'+id);
 const window={innerWidth:390,P4FBoardIcons:{render(b,k){if(b){b.classList.add('iconButton');b.dataset.iconKey=k}},svg:()=>'<svg/>',penTip:(c)=>'<svg stroke="'+c+'"/>'}};
 const document={body,documentElement:html,querySelector:s=>html.querySelector(s),createElement:tag=>new Node(tag),addEventListener:(k,fn)=>{events.set(k,[...(events.get(k)||[]),fn])}};
 class MutationObserver{constructor(fn){this.fn=fn}observe(n){observers.set(n,[...(observers.get(n)||[]),this.fn])}}
 const s={window,document,MutationObserver,$,c:canvas,P4FBoardSelection:{toolbar:obj},paths:{},iconize(){},choose(t){s.tool=t},tool:'pen',paint(){},draw(){const r=$('reset');if(r)r.textContent=Math.round(s.zoom*100)+'%'},zoom:1,ox:0,oy:0,addEventListener(){},clone:structuredClone,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},point:()=>({x:0,y:0}),console};
 vm.runInNewContext(read('smart-board-layout.js'),s);
 const fire=(type,target)=>{for(const fn of events.get(type)||[])fn({target,key:'Escape',preventDefault(){}})};
 return {$,body,canvas,footer,swatches,store,s,fire};
}
test('the colour panel opens on demand and each stylus tip keeps an independent colour and thickness',()=>{
 const {$,footer,swatches,store,canvas,fire}=environment(),palette=$('studio-ink-palette'),presets=footer.querySelectorAll('.studioPreset'),paletteButton=footer.querySelector('.studioDockTool');
 assert.equal(presets.length,2);assert.equal(palette.hidden,true);assert.ok(palette.contains(swatches));assert.ok(palette.contains($('color')));assert.ok(palette.contains($('width')));assert.ok(palette.contains($('bg')));
 assert.equal($('color').value,'#2059c9');presets[1].click();assert.equal($('color').value,'#d93647');assert.equal(palette.hidden,true);
 presets[1].click();assert.equal(palette.hidden,false);swatches.children.find(n=>n.dataset.ink==='#16a34a').click();assert.equal(palette.hidden,true);assert.equal($('color').value,'#16a34a');
 paletteButton.click();assert.equal(palette.hidden,false);$('width').value='12';$('width').oninput();fire('pointerdown',canvas);assert.equal(palette.hidden,true);
 presets[0].click();assert.equal($('color').value,'#2059c9');assert.equal($('width').value,2.5);
 presets[1].click();assert.equal($('width').value,12);assert.equal($('color').value,'#16a34a');
 const saved=JSON.parse(store.get('p4f-smart-board-stylus-v2'));assert.equal(saved.thin.color,'#2059c9');assert.equal(saved.thick.color,'#16a34a');assert.equal(saved.thick.width,12);
});
test('zoom controls remain functional in their popup and opening each popup closes the other',()=>{
 const {$,footer,s,fire,canvas}=environment(),palette=$('studio-ink-palette'),zoomPanel=$('studio-zoom-panel'),zoom=footer.querySelector('.studioZoomToggle'),paletteButton=footer.querySelector('.studioDockTool');
 assert.equal(zoomPanel.hidden,true);assert.ok(zoomPanel.contains($('zoomin')));assert.ok(zoomPanel.contains($('zoomout')));assert.ok(zoomPanel.contains($('reset')));
 assert.ok(footer.querySelector('.studioPageBar').contains($('prev')));assert.ok(footer.querySelector('.studioPageBar').contains($('add')));
 paletteButton.click();zoom.click();assert.equal(palette.hidden,true);assert.equal(zoomPanel.hidden,false);
 $('zoomin').click();assert.equal(s.zoom,1.2);assert.equal(zoom.textContent,'120%');$('reset').click();assert.equal(s.zoom,1);assert.equal(zoom.textContent,'100%');
 fire('keydown',canvas);assert.equal(zoomPanel.hidden,true);
});
test('compact responsive dock hides colour panels, keeps two preset icons, and preserves visual style',()=>{
 const css=read('smart-board-toolbar.css'),html=read('smart-board.html');
 assert.match(css,/footer\.studioCompactDock\{flex-direction:row;flex-wrap:wrap/);
 assert.match(css,/\.studioDockPopover\[hidden\]\{display:none!important\}/);assert.match(css,/@media\(max-width:560px\)/);
 assert.match(css,/\.presetCaption\{display:none\}/);assert.match(html,/smart-board-layout\.js\?v=dock1/);
});
