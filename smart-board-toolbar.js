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
// The original fullscreen command belongs in the bottom dock, not a nested group.
const full=findByKey('full');if(full){full.title='Full screen';full.setAttribute('aria-label','Full screen');full.classList.add('studioDockTool','sb-fullscreen');icons.render(full,'full');const dock=document.querySelector('.studioPageBar')||document.querySelector('footer');dock.append(full);document.addEventListener('fullscreenchange',()=>{const active=!!document.fullscreenElement;full.title=active?'Exit full screen':'Full screen';full.setAttribute('aria-label',full.title);full.setAttribute('aria-pressed',String(active));full.classList.toggle('active',active)})}

const quickKeys=[['pen','Pen'],['highlight','Marker'],['erase','Eraser'],['lasso','Lasso'],['undo','Undo'],['redo','Redo'],['shapes','Shapes'],['pan','Pan']];
for(const [k,label] of quickKeys){const b=findByKey(k);if(b){mark(b,label);quick.append(b)}}
const groups=[
 {name:'Files',icon:'files',items:[['new','New chapter'],['save','Save'],['saveas','Save copy'],['edit','Rename'],['import','Import file'],['out','Export'],['drive','Google Drive'],['trash','Recycle bin']]},
 {name:'Insert',icon:'insert',items:[['images2D','2D images'],['images3D','3D models'],['image','Upload image'],['canva','Canva designs'],['mindMap','Mind map'],['text','Text on board'],['math','Math & text'],['dictionary','Dictionary']]},
 {name:'Edit',icon:'tools',items:[['select','Select object'],['areaerase','Area eraser'],['clear','Clear page'],['layers','Layers']]},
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
const exit=findByKey('close');if(exit){exit.title='Return to AI Studio';exit.setAttribute('aria-label',exit.title);icons.render(exit,'exit');exit.classList.add('sb-toolbar-exit');header.append(exit)}
// Keep every original command available, even if a future feature adds an unmapped tool.
const leftovers=controls.filter(b=>!used.has(b));
const editGroup=records.find(g=>g.name==='Edit');
for(const b of leftovers){if(b.hidden){parking.append(b);continue}const label=b.title||b.getAttribute('aria-label')||'Tool';mark(b,label);(editGroup?.grid||parking).append(b)}
// Header shortcuts duplicated the teaching and presentation groups.
document.querySelector('.next-top')?.remove();
close.onclick=()=>hide(true);
drawer.addEventListener('click',e=>{const b=e.target.closest('.sb-tool-grid button');if(b&&!b.disabled)hide()},true);
document.addEventListener('pointerdown',e=>{if(current&&!drawer.contains(e.target)&&!categories.contains(e.target))hide()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current&&!document.querySelector('dialog[open]'))hide(true)});
const priorChoose=choose;
function activeGroup(){for(const g of records)g.trigger.classList.toggle('sb-has-active',!!g.grid.querySelector('button.active:not([hidden])'))}
choose=function(t){priorChoose(t);activeGroup()};activeGroup();
// Context controls remain in their existing selection strip; expose tooltips for each icon.
for(const b of document.querySelectorAll('.sb-object-bar button')){if(!b.getAttribute('aria-label')&&b.title)b.setAttribute('aria-label',b.title)}
})();
