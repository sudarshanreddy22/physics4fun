/* Smart Board compact toolbar. Move existing controls, retaining their original behavior, IDs and audit labels. */
(()=>{
'use strict';
const rail=document.querySelector('.studioRail'),header=document.querySelector('header'),icons=window.P4FBoardIcons;if(!rail||!header||!icons)return;
const body=document.body;body.classList.add('sb-compact-tools');
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const controls=[...rail.querySelectorAll('button')],used=new Set();
const take=k=>controls.find(b=>!used.has(b)&&(b.id===k||b.dataset.tool===k||b.dataset.iconKey===k));
const mark=(b,caption)=>{if(!b)return;b.dataset.toolCaption=caption;icons.render(b,b.dataset.iconKey||b.dataset.tool||'more');b.classList.add('sb-labelled-tool');return b};
const findByKey=(key)=>{
 // Original select/pan/writing buttons have a data-tool; grouped controls use their icon key.
 const b=take(key);if(b)used.add(b);return b
};
const drawer=el('section','sb-tool-drawer');drawer.id='sb-tool-drawer';drawer.hidden=true;drawer.setAttribute('aria-labelledby','sb-tool-drawer-title');
const top=el('div','sb-tool-drawer-head'),title=el('strong','','Tools');title.id='sb-tool-drawer-title';const close=el('button','sb-tool-drawer-close','×');close.type='button';close.setAttribute('aria-label','Close tool group');top.append(title,close);drawer.append(top);body.append(drawer);
const parking=el('div','sb-tool-parking');parking.hidden=true;rail.replaceChildren();
const quick=el('div','sb-quick-tools'),categories=el('div','sb-tool-categories');quick.setAttribute('aria-label','Writing tools');categories.setAttribute('aria-label','Tool groups');rail.append(quick,categories,parking);
// Move the real organizer button, retaining its account-scoped book/chapter/page behavior.
const notes=document.getElementById('sb-books');if(notes){notes.classList.remove('sb-books-launch');notes.classList.add('iconButton','sb-group-trigger');notes.dataset.iconKey='file';notes.setAttribute('aria-label','Notes, books and chapters');mark(notes,'Notes');categories.append(notes)}
// Teaching controls belong in a compact bottom dock. Keep the actual command
// elements rather than adding proxies, so history, saving and keyboard shortcuts remain intact.
const dock=window.P4FBoardDock,footer=document.querySelector('footer'),pagebar=dock.pagebar;
footer.classList.add('sb-primary-dock');const primaryRow=el('div','sb-primary-controls'),writing=el('div','sb-dock-group sb-write-group'),selection=el('div','sb-dock-group sb-selection-group'),history=el('div','sb-dock-group sb-history-group');
primaryRow.append(writing,selection,history);
const strip=el('div','sb-dock-strip');strip.setAttribute('role','region');strip.setAttribute('aria-label','Teaching controls · scroll horizontally for more');strip.tabIndex=0;
const writingDock=dock.writingDock,pagesRow=pagebar.parentElement;
strip.append(primaryRow,writingDock,pagesRow);footer.prepend(strip);
strip.addEventListener('scroll',()=>dock.positionPanel(),{passive:true});
const dockControls=[];
function dockButton(b,label,icon,into){
 if(!b)return null;b.title=label;b.setAttribute('aria-label',label);b.dataset.toolCaption=label;icons.render(b,icon||b.dataset.iconKey||b.dataset.tool);b.classList.add('sb-dock-button');into.append(b);dockControls.push(b);return b
}
const pen=dockButton(findByKey('pen'),'Write','pen',writing);
// Keep both nibs next to Write, rather than separating them from the writing tools.
writing.append(dock.presets,writingDock);
const marker=findByKey('highlight');if(marker)parking.append(marker);
const eraserControl=el('div','sb-eraser-control');selection.append(eraserControl);
const brush=dockButton(findByKey('areaerase'),'Erase','erase',eraserControl);
const eraserSettings=el('button','sb-eraser-arrow');eraserSettings.type='button';eraserSettings.title='Eraser settings';eraserSettings.setAttribute('aria-label','Eraser settings');eraserSettings.innerHTML=icons.svg('chevronDown');eraserControl.append(eraserSettings);
const eraserPanel=dock.popover('studio-eraser-panel','Eraser settings',eraserSettings);
eraserPanel.panel.classList.add('sb-eraser-popover');
let eraserMode='areaerase';
const modeTitle=el('span','sb-eraser-label','Eraser type'),eraseModes=el('div','studioEraserModes');eraseModes.setAttribute('role','group');eraseModes.setAttribute('aria-label','Eraser type');eraserPanel.content.append(modeTitle,eraseModes);
const modeButtons={};
function setEraserMode(mode){
 eraserMode=mode;for(const [key,b] of Object.entries(modeButtons)){const selected=key===mode;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))}
 const adjustable=mode==='areaerase';slider.disabled=!adjustable;minus.disabled=!adjustable||window.P4FBoardEraser.size<=8;plus.disabled=!adjustable||window.P4FBoardEraser.size>=120;eraserSizeRow.classList.toggle('sb-size-disabled',!adjustable);
 brush.title='Erase · '+({areaerase:'Brush',erase:'Whole object',lasso:'Select & erase'})[mode];brush.setAttribute('aria-label',brush.title);
}
function modeButton(mode,label,icon,b=el('button','')){b.type='button';b.title=label;b.setAttribute('aria-label',label);b.dataset.toolCaption=label;icons.render(b,icon);b.classList.add('sb-eraser-mode');b.onclick=()=>{setEraserMode(mode);choose(mode);window.P4FBoardAreaSelection.setEraseOnSelect?.(mode==='lasso');refreshDock()};eraseModes.append(b);modeButtons[mode]=b;return b}
const brushMode=modeButton('areaerase','Brush','erase');
const objectErase=findByKey('erase');modeButton('erase','Whole object','objTrash',objectErase||undefined);
const selectAreaMode=modeButton('lasso','Select & erase','lasso');
const sizeLabel=el('span','sb-eraser-label','Brush size');
const eraserSizeRow=el('div','studioEraserSizeRow'),minus=el('button','', '−'),plus=el('button','', '+'),slider=el('input',''),value=el('output','studioEraserValue');
minus.type=plus.type='button';minus.setAttribute('aria-label','Decrease eraser size');plus.setAttribute('aria-label','Increase eraser size');slider.type='range';slider.min='8';slider.max='120';slider.step='2';slider.setAttribute('aria-label','Eraser diameter in pixels');eraserSizeRow.append(minus,slider,plus,value);eraserPanel.content.append(sizeLabel,eraserSizeRow);
function size(valuePx){const n=window.P4FBoardEraser.setSize(valuePx);slider.value=String(n);value.textContent=n+' px';minus.disabled=eraserMode!=='areaerase'||n<=8;plus.disabled=eraserMode!=='areaerase'||n>=120}
slider.oninput=()=>size(slider.value);minus.onclick=()=>size(window.P4FBoardEraser.size-4);plus.onclick=()=>size(window.P4FBoardEraser.size+4);size(window.P4FBoardEraser.size);setEraserMode(eraserMode);
brush.onclick=()=>{if(eraserMode==='lasso'&&window.P4FBoardAreaSelection.hasSelection){window.P4FBoardAreaSelection.deleteButton.click();return}choose(eraserMode);window.P4FBoardAreaSelection.setEraseOnSelect?.(eraserMode==='lasso');refreshDock();dock.closePanel()};
const selectionBtn=dockButton(findByKey('lasso'),'Lasso','lasso',selection);if(selectionBtn){selection.prepend(selectionBtn);selectionBtn.title='Freehand lasso selection';selectionBtn.setAttribute('aria-label','Freehand lasso selection')}
// Leave the original Delete in the selection actions alongside Clone and resize.
const clearAll=dockButton(findByKey('clear'),'Clear all','clearAll',selection);
if(clearAll){clearAll.title='Clear all content on this page';clearAll.setAttribute('aria-label',clearAll.title)}
const objectSelect=dockButton(findByKey('select'),'Select','select',selection);selection.prepend(objectSelect);const pan=dockButton(findByKey('pan'),'Move','pan',selection);
dockButton(findByKey('undo'),'Undo','undo',history);dockButton(findByKey('redo'),'Redo','redo',history);
dockButton(findByKey('save'),'Save','save',history);
const full=findByKey('full');if(full){dockButton(full,'Full screen','full',pagebar);full.classList.add('studioDockTool','sb-fullscreen');document.addEventListener('fullscreenchange',()=>{const active=!!document.fullscreenElement;full.title=active?'Exit full screen':'Full screen';full.setAttribute('aria-label',full.title);full.setAttribute('aria-pressed',String(active));full.classList.toggle('active',active);full.querySelector('.sb-tool-caption').textContent=active?'Exit full':'Full screen'})}
for(const [id,label,icon] of [['prev','Previous','prev'],['next','Next','next'],['add','Add page','add']]){const b=$(id);b.title=label;b.dataset.toolCaption=label;icons.render(b,icon);b.classList.add('sb-dock-button')}
const quickKeys=[['shapes','Shapes']];
for(const [k,label] of quickKeys){const b=findByKey(k);if(b){mark(b,label);quick.append(b)}}
const groups=[
 {name:'Files',icon:'files',items:[['new','New chapter'],['saveas','Save copy'],['edit','Rename'],['import','Import file'],['out','Export'],['drive','Google Drive'],['trash','Recycle bin']]},
 {name:'Insert',icon:'insert',items:[['images2D','2D images'],['images3D','3D models'],['image','Upload image'],['canva','Canva designs'],['mindMap','Mind map'],['text','Text on board'],['math','Math & text'],['dictionary','Dictionary']]},
 {name:'Edit',icon:'tools',items:[['layers','Layers']]},
 {name:'Teach',icon:'teach',items:[['studio','Teaching studio'],['lab','Simulations'],['classroom','Classroom'],['ai','AI assistant'],['resource','Resources'],['replay','Replay lesson'],['laser','Laser pointer']]},
 {name:'View',icon:'view',items:[['screen','Presentation'],['remote','Mobile remote'],['more','Page tools']]}
];
let current=null;
const records=[];
function hide(focus=false){if(!current)return;const previous=current;current=null;drawer.hidden=true;previous.grid.hidden=true;previous.trigger.setAttribute('aria-expanded','false');if(focus)previous.trigger.focus()}
function show(group){if(current===group){hide(true);return}hide();current=group;title.textContent=group.name;group.grid.hidden=false;drawer.hidden=false;group.trigger.setAttribute('aria-expanded','true')}
for(const group of groups){
 const grid=el('div','sb-tool-grid');grid.hidden=true;
 for(const [key,label] of group.items){const b=findByKey(key);if(b){mark(b,label);grid.append(b)}}
 if(!grid.children.length)continue;
 const trigger=el('button','sb-group-trigger');trigger.type='button';trigger.title=group.name+' tools';trigger.setAttribute('aria-label',group.name+' tools');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',drawer.id);mark(trigger,group.name);icons.render(trigger,group.icon);categories.append(trigger);drawer.append(grid);
 const record={name:group.name,grid,trigger};records.push(record);trigger.onclick=()=>show(record)
}
// The file-library alias is kept for compatibility; Notes now lives in the left toolbar.
const saved=findByKey('saved');if(saved)parking.append(saved);
const exit=findByKey('close');if(exit){exit.title='Return to AI Studio';exit.setAttribute('aria-label',exit.title);exit.dataset.iconKey='exit';dockButton(exit,'Exit','exit',footer);exit.classList.add('sb-toolbar-exit')}
// Keep every original command available, even if a future feature adds an unmapped tool.
const leftovers=controls.filter(b=>!used.has(b));
const editGroup=records.find(g=>g.name==='Edit');
for(const b of leftovers){if(b.hidden){parking.append(b);continue}const label=b.title||b.getAttribute('aria-label')||'Tool';mark(b,label);(editGroup?.grid||parking).append(b)}
// Header shortcuts duplicated the teaching and presentation groups.
document.querySelector('.next-top')?.remove();
// Keep board identity and autosave state available in Notes rather than on the canvas.
const notesPanel=document.getElementById('sb-notes');
if(notesPanel){const info=el('div','sb-board-info'),name=$('name'),sync=$('sb-sync'),status=$('status');if(name){const label=el('label','','Board name');label.setAttribute('for','name');info.append(label,name)}const state=el('div','sb-board-status');if(sync)state.append(sync);if(status){status.setAttribute('role','status');state.append(status)}info.append(state);notesPanel.insertBefore(info,notesPanel.querySelector('.sb-notes-editor'))}
header.hidden=true;
close.onclick=()=>hide(true);
drawer.addEventListener('click',e=>{const b=e.target.closest('.sb-tool-grid button');if(b&&!b.disabled)hide()},true);
document.addEventListener('pointerdown',e=>{if(current&&!drawer.contains(e.target)&&!categories.contains(e.target))hide()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current&&!document.querySelector('dialog[open]'))hide(true)});
const priorChoose=choose;
function activeGroup(){for(const g of records)g.trigger.classList.toggle('sb-has-active',!!g.grid.querySelector('button.active:not([hidden])'))}
let uiSignature='',historySignature='';
function refreshDock(){
 // Ordinary strokes only change whether undo/redo is available. Do not touch the
 // entire dock, background selectors and preset buttons after every pen lift.
 const historyStamp=[!!undo.length,!!redo.length].join('|');if(historyStamp!==historySignature){historySignature=historyStamp;const undoButton=dockControls.find(b=>b.dataset.tool==='undo'),redoButton=dockControls.find(b=>b.dataset.tool==='redo');if(undoButton)undoButton.disabled=!undo.length;if(redoButton)redoButton.disabled=!redo.length}
 const lassoErase=tool==='lasso'&&!!window.P4FBoardAreaSelection.eraseOnSelect;
 const stamp=[tool,eraserMode,lassoErase,board.id,board.index,board.pages.length,p()?.bg,p()?.pattern,board.backgroundImageScope,!!board.backgroundImage].join('|');
 if(stamp===uiSignature)return;uiSignature=stamp;
 for(const b of dockControls){if(!b.dataset.tool||['undo','redo'].includes(b.dataset.tool))continue;const active=b===brush?(tool==='areaerase'||tool==='erase'||lassoErase):b===selectionBtn?tool==='lasso'&&!lassoErase:b.dataset.tool===tool;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}
 for(const [key,b] of Object.entries(modeButtons)){b.classList.toggle('active',key===eraserMode);b.setAttribute('aria-pressed',String(key===eraserMode))}
 dock.syncDock()
}
choose=function(t){priorChoose(t);activeGroup();refreshDock()};activeGroup();
const priorDraw=draw,priorChange=change;draw=function(){const result=priorDraw();refreshDock();return result};change=function(){const result=priorChange();refreshDock();return result};refreshDock();
// Context controls remain in their existing selection strip; expose tooltips for each icon.
for(const b of document.querySelectorAll('.sb-object-bar button')){if(!b.getAttribute('aria-label')&&b.title)b.setAttribute('aria-label',b.title)}
})();

