const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function environment(legacy=null,withToolbar=false){
 const observers=new Map(),events=new Map(),store=new Map();if(legacy)store.set('p4f-smart-board-stylus-v2',JSON.stringify(legacy));
 class Node{
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.attributes={};this.events={};this.dataset={};this.className='';this.hidden=false;this.style={setProperty(){}};this.offsetWidth=280;this.offsetHeight=42;this.clientWidth=380;this.clientHeight=700;this._text='';const names=()=>new Set(this.className.split(/\s+/).filter(Boolean));this.classList={add:(...ks)=>{const n=names();ks.forEach(k=>n.add(k));this.className=[...n].join(' ')},contains:k=>names().has(k),remove:(...ks)=>{const n=names();ks.forEach(k=>n.delete(k));this.className=[...n].join(' ')},toggle:(k,force)=>{const n=names(),value=force??!n.has(k);value?n.add(k):n.delete(k);this.className=[...n].join(' ');return value}}}
  set textContent(v){this._text=String(v);for(const cb of observers.get(this)||[])cb()} get textContent(){return this._text}
  setAttribute(k,v){this.attributes[k]=String(v)} getAttribute(k){return this.attributes[k]??null}
  get parentElement(){return this.parent||null}
  remove(){this.detach()}
  detach(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}
  append(...nodes){for(const n of nodes){n.detach();n.parent=this;this.children.push(n)}}
  prepend(n){n.detach();n.parent=this;this.children.unshift(n)}
  insertBefore(n,ref){n.detach();n.parent=this;this.children.splice(this.children.indexOf(ref),0,n)}
  replaceChildren(...ns){this.children.forEach(n=>n.parent=null);this.children=[];this.append(...ns)}
  before(n){const parent=this.parent;n.detach();parent.children.splice(parent.children.indexOf(this),0,n);n.parent=parent}
  contains(n){return this===n||this.children.some(c=>c.contains(n))}
  matches(s){if(s.startsWith('.'))return this.classList.contains(s.slice(1));if(s.startsWith('#'))return this.id===s.slice(1);if(s==='[data-tool]')return !!this.dataset.tool;const m=s.match(/^\[data-tool="([^"]+)"\]$/);if(m)return this.dataset.tool===m[1];if(s==='dialog[open]')return this.tagName==='DIALOG'&&this.open;return this.tagName===s.toUpperCase()}
  querySelectorAll(s){return this.children.flatMap(n=>[...(n.matches(s)?[n]:[]),...n.querySelectorAll(s)])}
  querySelector(s){return this.querySelectorAll(s)[0]||null}
  getBoundingClientRect(){const top=this.style.top?parseFloat(this.style.top)-this.offsetHeight/2:600;return {left:100,right:100+this.offsetWidth,width:this.offsetWidth,top,bottom:top+this.offsetHeight,height:this.offsetHeight}}
  setPointerCapture(){}
  dispatchEvent(e){this['on'+e.type]?.(e)}
  getContext(){return null}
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
 const board={id:'test',index:0,pages:[{title:'Intro',bg:'White',items:[]},{title:'Practice',bg:'Green',items:[]}]};
 const window={innerWidth:390,P4FBoardDockCore:require('../smart-board-dock-core.js'),P4FBoardBackground:require('../smart-board-background-core.js'),P4FBoardIcons:{render(b,k){if(b){b.classList.add('iconButton');b.dataset.iconKey=k}},svg:()=>'<svg/>',penTip:(c)=>'<svg stroke="'+c+'"/>'}};
 const document={body,documentElement:html,getElementById:$,querySelector:s=>html.querySelector(s),querySelectorAll:s=>html.querySelectorAll(s),createElement:tag=>new Node(tag),addEventListener:(k,fn)=>{events.set(k,[...(events.get(k)||[]),fn])}};
 class MutationObserver{constructor(fn){this.fn=fn}observe(n){observers.set(n,[...(observers.get(n)||[]),this.fn])}}
 const s={window,document,MutationObserver,$,board,p:()=>board.pages[board.index],change(){s.draw()},snapshot(){s.snapshots=(s.snapshots||0)+1},images:new Map(),innerHeight:700,innerWidth:390,Event:class{constructor(type){this.type=type}},setTimeout,c:canvas,P4FBoardSelection:{toolbar:obj},paths:{},iconize(){},choose(t){s.tool=t},tool:'pen',paint(){},draw(){const r=$('reset');if(r)r.textContent=Math.round(s.zoom*100)+'%'},zoom:1,ox:0,oy:0,addEventListener(){},clone:structuredClone,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},point:()=>({x:0,y:0}),console};
 $('bg').onchange=()=>{board.pages[board.index].bg=$('bg').value};
 vm.runInNewContext(read('smart-board-layout.js'),s);
 if(withToolbar){
  const rail=body.querySelector('.studioRail');for(const k of ['lasso','areaerase'])node('button',rail).dataset.tool=k;
  let diameter=36;window.P4FBoardEraser={get size(){return diameter},setSize(n){diameter=window.P4FBoardDockCore.eraserSize(n);return diameter}};
  window.P4FBoardAreaSelection={deleteButton:node('button',body,'delete-selected'),eraseOnSelect:false,setEraseOnSelect(v){this.eraseOnSelect=!!v}};
  const oldChoose=s.choose;s.choose=t=>{oldChoose(t);window.P4FBoardAreaSelection.eraseOnSelect=false};s.undo=[];s.redo=[];const clear=rail.querySelector('[data-tool="clear"]');clear.onclick=()=>{s.clearCalls=(s.clearCalls||0)+1};
  const notes=node('aside',body,'sb-notes');node('div',notes,null,'sb-notes-editor');node('input',header,'name');node('span',header,'sb-sync');node('button',header,'sb-books');
  vm.runInNewContext(read('smart-board-toolbar.js'),s);
 }
 const fire=(type,target)=>{for(const fn of events.get(type)||[])fn({target,key:'Escape',preventDefault(){}})};
 return {$,body,canvas,footer,swatches,store,s,fire};
}
test('the colour panel opens on demand and each stylus tip keeps an independent colour and thickness',()=>{
 const {$,footer,swatches,store,canvas,fire}=environment(),palette=$('studio-ink-palette'),presets=footer.querySelectorAll('.studioPreset'),colors=footer.querySelectorAll('.studioTipColor');
 assert.equal(presets.length,2);assert.equal(palette.hidden,true);assert.ok(palette.contains(swatches));assert.ok(palette.contains($('color')));assert.ok(palette.contains($('width')));assert.ok(!palette.contains($('bg')));assert.ok($('studio-background-panel').contains($('bg')));
 assert.equal($('color').value,'#ffffff');presets[1].click();assert.equal($('color').value,'#ffff00');assert.equal(palette.hidden,true);
 colors[1].click();assert.equal(palette.hidden,false);swatches.children.find(n=>n.dataset.ink==='#16a34a').click();assert.equal(palette.hidden,true);assert.equal($('color').value,'#16a34a');
 colors[1].click();assert.equal(palette.hidden,false);$('width').value='12';$('width').oninput();fire('pointerdown',canvas);assert.equal(palette.hidden,true);
 presets[0].click();assert.equal($('color').value,'#ffffff');assert.equal($('width').value,2.5);
 presets[1].click();assert.equal($('width').value,12);assert.equal($('color').value,'#16a34a');
 const saved=JSON.parse(store.get('p4f-smart-board-stylus-v3'));assert.equal(saved.thin.color,'#ffffff');assert.equal(saved.thick.color,'#16a34a');assert.equal(saved.thick.width,12);
});
test('zoom controls remain functional in their popup and opening each popup closes the other',()=>{
 const {$,footer,s,fire,canvas}=environment(),palette=$('studio-ink-palette'),zoomPanel=$('studio-zoom-panel'),zoom=footer.querySelector('.studioZoomToggle'),colors=footer.querySelectorAll('.studioTipColor');
 assert.equal(zoomPanel.hidden,true);assert.ok(zoomPanel.contains($('zoomin')));assert.ok(zoomPanel.contains($('zoomout')));assert.ok(zoomPanel.contains($('reset')));
 assert.ok(footer.querySelector('.studioPageBar').contains($('prev')));assert.ok(footer.querySelector('.studioPageBar').contains($('add')));
 colors[0].click();zoom.click();assert.equal(palette.hidden,true);assert.equal(zoomPanel.hidden,false);
 $('zoomin').click();assert.equal(s.zoom,1.2);assert.equal(zoom.children[1].textContent,'120%');$('reset').click();assert.equal(s.zoom,1);assert.equal(zoom.children[1].textContent,'100%');
 fire('keydown',canvas);assert.equal(zoomPanel.hidden,true);
});
test('compact responsive dock hides colour panels, keeps two preset icons, and preserves visual style',()=>{
 const css=read('smart-board-toolbar.css'),html=read('smart-board.html');
 assert.match(css,/\.sb-dock-strip\{[^}]*flex-wrap:nowrap[^}]*overflow-x:auto/);
 assert.match(css,/\.studioDockPopover\[hidden\]\{display:none!important\}/);assert.match(css,/@media\(max-width:560px\)/);
 assert.match(css,/studioTipControl/);assert.match(css,/studioBackgroundToggle/);assert.match(html,/smart-board-layout\.js\?v=board-revamp1/);
});

test('board background is independent of both tips and page preview is a working page picker',()=>{
 const {$,footer,s}=environment(),bg=footer.querySelector('.studioBackgroundToggle'),palette=$('studio-ink-palette'),panel=$('studio-background-panel');
 bg.click();assert.equal(panel.hidden,false);assert.equal(palette.hidden,true);panel.querySelectorAll('.studioBgChoice').find(b=>b.dataset.background==='Ivory').click();
 assert.equal(s.board.pages[0].bg,'Ivory');assert.equal($('bg').value,'Ivory');assert.equal(s.snapshots,1);assert.equal(panel.hidden,false);assert.equal($('color').value,'#ffffff');
 panel.querySelectorAll('.studioBgChoice').find(b=>b.dataset.background==='Ivory').click();assert.equal(s.snapshots,1);
 const preview=footer.querySelector('.studioPagePreview');preview.click();const pagePanel=$('studio-page-panel');assert.equal(pagePanel.hidden,false);pagePanel.querySelectorAll('.studioPageChoice')[1].click();assert.equal(s.board.index,1);assert.equal(pagePanel.hidden,true);assert.equal($('bg').value,'Green');
 bg.click();panel.querySelectorAll('.studioBgChoice').find(b=>b.dataset.background==='Ivory').click();assert.equal(s.board.pages[1].bg,'Ivory');assert.equal(s.snapshots,2);
});
test('dragging the glass handle saves position without toggling the rail',()=>{
 const {body,store}=environment(),handle=body.querySelector('.studioCollapse'),frame=body.querySelector('.studioRailFrame'),before=Number.parseFloat(frame.style.top);
 const start=frame.getBoundingClientRect().top+frame.offsetHeight/2;
 handle.onpointerdown({pointerType:'touch',pointerId:3,clientY:start});
 handle.onpointermove({pointerId:3,clientY:start-80});handle.onpointerup({pointerId:3});
 handle.click();assert.ok(Number.parseFloat(frame.style.top)<before);assert.equal(body.classList.contains('studioRailHidden'),true);assert.ok(store.has('p4f-board-toolbar-handle-v2'));handle.click();assert.equal(body.classList.contains('studioRailHidden'),false);assert.ok(frame.contains(body.querySelector('.studioRail')));
});

test('legacy defaults migrate once while custom tip choices and widths survive',()=>{
 const {store,$}=environment({thin:{color:'#2059c9',width:3},thick:{color:'#eab308',width:11},active:'thin',pressure:false});
 const saved=JSON.parse(store.get('p4f-smart-board-stylus-v3'));assert.equal(saved.thin.color,'#ffffff');assert.equal(saved.thin.width,3);assert.equal(saved.thick.color,'#eab308');assert.equal(saved.thick.width,11);assert.equal(saved.pressure,false);assert.equal($('color').value,'#ffffff');
});
test('new boards default to black and existing white pages are preserved',()=>{
 const {$,s}=environment();assert.equal(s.board.pages[0].bg,'White');
 const core=require('../smart-board-books-core.js');assert.equal(core.newPage().bg,'Black');assert.equal(core.newPage('Page 2','Ivory').bg,'Ivory');
 assert.match(read('smart-board.html'),/pages:\[\{bg:'Black',items:\[\]\}\]/);
});
test('eraser settings are attached to a split eraser with explicit modes and top header is hidden',()=>{
 const toolbar=read('smart-board-toolbar.js'),css=read('smart-board-toolbar.css'),icons=read('smart-board-icons.js');
 assert.match(toolbar,/eraserControl\.append\(eraserSettings\)/);assert.match(toolbar,/brush\.onclick=\(\)=>\{/);
 for(const mode of ['areaerase','erase','lasso'])assert.ok(toolbar.includes("modeButton('"+mode+"'"));
 assert.match(toolbar,/header\.hidden=true/);assert.match(toolbar,/dockButton\(exit,'Exit','exit',footer\)/);
 assert.match(css,/\.studioRail \.sb-labelled-tool,[\s\S]*?border:0!important/);assert.match(icons,/chevronDown:/);
});

test('split eraser popup switches mode, adjusts brush size and reuses selected mode on the next click',()=>{
 const {$,s,footer,body}=environment(null,true);
 const strip=footer.querySelector('.sb-dock-strip'),split=strip.querySelector('.sb-eraser-control'),brush=split.querySelector('.sb-dock-button'),arrow=split.querySelector('.sb-eraser-arrow'),panel=$('studio-eraser-panel'),modes=panel.querySelectorAll('.sb-eraser-mode'),size=panel.querySelector('input');
 assert.ok(strip.contains($('prev')));assert.ok(strip.contains(footer.querySelector('.studioWritingDock')));assert.equal(body.querySelector('header').hidden,true);assert.ok($('sb-notes').contains($('name')));assert.ok(footer.contains($('close')));
 assert.equal(panel.hidden,true);arrow.click();assert.equal(panel.hidden,false);assert.equal(modes[0].getAttribute('aria-pressed'),'true');assert.equal(size.disabled,false);
 size.value='54';size.oninput();assert.equal(s.window.P4FBoardEraser.size,54);
 modes[1].click();assert.equal(s.tool,'erase');assert.equal(size.disabled,true);assert.equal(modes[1].getAttribute('aria-pressed'),'true');
 s.choose('pen');brush.click();assert.equal(s.tool,'erase');assert.equal(panel.hidden,true);
 arrow.click();modes[2].click();assert.equal(s.tool,'lasso');assert.equal(size.disabled,true);assert.equal(brush.getAttribute('aria-pressed'),'true');assert.equal(strip.querySelector('[data-tool="lasso"]').getAttribute('aria-pressed'),'false');
 modes[0].click();assert.equal(s.tool,'areaerase');assert.equal(size.disabled,false);assert.equal(size.value,'54');
});


test('editing the alternate stylus does not activate it or change the selected background',()=>{
 const {$,footer,swatches,store,s}=environment(),colors=footer.querySelectorAll('.studioTipColor'),presets=footer.querySelectorAll('.studioPreset');
 assert.equal($('color').value,'#ffffff');colors[1].click();assert.equal($('color').value,'#ffff00');
 swatches.children.find(n=>n.dataset.ink==='#d93647').click();assert.equal($('color').value,'#ffffff');assert.equal(s.board.pages[0].bg,'White');
 assert.equal(JSON.parse(store.get('p4f-smart-board-stylus-v3')).active,'thin');
 presets[1].click();assert.equal($('color').value,'#d93647');assert.equal(s.board.pages[0].bg,'White');
});
test('both colour-separated nibs sit inside the writing group beside Write',()=>{
 const {footer}=environment(null,true),writing=footer.querySelector('.sb-write-group');
 assert.equal(writing.querySelectorAll('.studioPreset').length,2);assert.ok(writing.querySelector('[data-tool="pen"]'));assert.ok(writing.contains(footer.querySelector('.studioBackgroundToggle')));
});



test('Clear all is a single visible bottom-dock command using its original callback',()=>{
 const {footer,body,s}=environment(null,true),clear=footer.querySelector('[data-tool="clear"]');
 assert.ok(clear);assert.equal(clear.title,'Clear all content on this page');assert.equal(clear.dataset.iconKey,'clearAll');
 assert.equal(body.querySelectorAll('[data-tool="clear"]').length,1);clear.click();assert.equal(s.clearCalls,1);
 const lasso=footer.querySelector('[data-tool="lasso"]');assert.equal(lasso.title,'Freehand lasso selection');
});
