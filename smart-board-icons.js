/* Original, consistent 24px 2D outline icons. Active controls inherit their white foreground. */
(()=>{
'use strict';
const path=d=>'<path d="'+d+'"/>';
const rect=(x,y,w,h,rx=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>';
const circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const ellipse=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>';
const doc=path('M6 3h8l5 5v13H6z M14 3v5h5');
const folder=path('M3 6h6l2 2h10v12H3z');
const save=path('M4 3h13l4 4v14H3V3z M7 3v6h10V3 M7 21v-8h10v8');
const trash=path('M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7');
const arrow=path('M12 3v13 M7 11l5 5 5-5');
const cube=path('M12 2.8 21 8v8l-9 5.2L3 16V8z M3 8l9 5.2L21 8 M12 13.2v8');
const monitor=rect(2.5,3,19,14)+path('M9 17l-1 4h8l-1-4 M6 21h12');
const layer=path('M12 3 22 9l-10 6L2 9z M2 13l10 6 10-6 M2 17l10 6 10-6');
const zoom=s=>circle(10,10,6.5)+path('m15 15 6 6 M7 10h6'+(s?' M10 7v6':''));
const g={
 pen:path('m4 16 12-12a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1z M13 7l4 4 M4 16l4 4')+path('M12 21h9'),
 highlight:path('m5 13 9-9 6 6-9 9z M7 15l4 4-5 1-2-2z M3 22h15'),
 erase:path('m4 12 8-8a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-7 7H8l-4-4a3 3 0 0 1 0-4z M8 8l9 9 M12 20h9'),
 areaerase:path('M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 m4-3 5-5 5 5-5 5z'),
 select:path('M4 3v17l5-5 4 7 3-2-4-7h8z'),
 lasso:path('M5 17c-4-2-3-9 2-12s13-2 14 4-6 9-11 7c-6-2-1-6 1-3s-2 8-6 9'),
 pan:path('M6 13V6a2 2 0 0 1 4 0v5-7a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v6c0 4-3 7-7 7h-2c-2 0-4-1-5-3l-5-6a2 2 0 0 1 3-2z'),
 undo:path('M9 4 3 10l6 6 M3 10h10a7 7 0 0 1 7 7v3'),
 redo:path('m15 4 6 6-6 6 M21 10H11a7 7 0 0 0-7 7v3'),
 line:path('M4 20 20 4')+circle(4,20,1.5)+circle(20,4,1.5),
 arrow:path('M4 20 20 4 M11 4h9v9'),
 rect:rect(3,5,18,14),ellipse:ellipse(12,12,9,7),
 shapes:rect(3,3,8,8,1)+circle(17,7,4)+path('m3 21 5-8 5 8z M15 14h6v7h-6z'),
 sketch:path('M2 17c3-10 5 7 9-3 M13 3h8v8h-8z M14 15l4 3 3-6'),
 clearAll:rect(2,4,20,16)+path('M5 8h5 M5 12h4 M5 16h2 m6-5 6 6 M13 17l6-6'),
 clear:path('m14 3-4 10 M8 12l7 2 4 6H4z M8 16l-1 4m6-3 1 3'),
 new:doc+path('M9 13h6m-3-3v6'),
 saved:folder+path('M7 11h10 M7 15h7'),
 save,saveas:save+path('M17 13h5m-2.5-2.5v5'),
 edit:doc+path('m9 16 7-7 2 2-7 7-3 1z'),
 import:path('M3 14v7h18v-7')+arrow,
 out:path('M3 14v7h18v-7 M12 16V3 M7 8l5-5 5 5'),
 file:doc+path('M9 12h6 M9 16h6'),
 trash,restore:path('M3 8h6v-6 M3 8a9 9 0 1 1 0 8 M12 7v5l4 2'),
 insert:rect(3,3,11,11)+path('M17 13v9m-4-4h9'),
 images2D:rect(3,3,18,18)+circle(16,8,2)+path('m3 17 5-5 4 4 3-3 6 6'),
 images3D:cube,rotate3D:cube+path('M2 12c-2-2 0-5 3-6 M19 18c3 0 4-4 1-6'),
 image:rect(3,4,18,16)+path('M3 15l5-5 5 5 3-3 5 5 M17 3v6m-3-3h6'),
 text:path('M4 4h16v3 M4 4v3 M12 4v16 M8 20h8'),
 math:path('M5 6h8 M9 2v8 M15 14l6 6 M15 20l6-6 M3 16h7 M3 20h7'),
 dictionary:path('M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2z M12 6v16 M5 8h4 M5 12h4 M15 8h4 M15 12h4'),
 mindMap:rect(9,9,6,6,1)+rect(1,2,6,5,1)+rect(17,2,6,5,1)+rect(1,17,6,5,1)+rect(17,17,6,5,1)+path('m7 7 2 2m6 0 2-2M7 17l2-2m6 0 2 2'),
 full:path('M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6'),
 close:path('M5 5l14 14 M19 5 5 19'),
 exit:path('M11 3H4v18h7 M9 12h13 M17 7l5 5-5 5'),
 add:doc+path('M9 15h6m-3-3v6'),
 prev:path('m15 5-7 7 7 7'),next:path('m9 5 7 7-7 7'),pageUp:path('m15 5-7 7 7 7'),pageDown:path('m9 5 7 7-7 7'),
 zoomin:zoom(true),zoomout:zoom(false),
 palette:path('M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 2 2 0 0 1 1.4-3.4H18a3 3 0 0 0 3-3c0-4.4-4-8.2-9-8.2z')+circle(7,10,1)+circle(10,6.7,1)+circle(15,7,1)+circle(17.5,11,1),
 settings:path('M10 2h4l.8 3.1 2.1.9 2.8-1.6 2 3.5-2.2 2.3v2.6l2.2 2.3-2 3.5-2.8-1.6-2.1.9L14 21h-4l-.8-3.1-2.1-.9-2.8 1.6-2-3.5 2.2-2.3v-2.6L2.3 7.9l2-3.5L7.1 6l2.1-.9z')+circle(12,11.5,3.5),
 chevronDown:path('m6 9 6 6 6-6'),
 objSmaller:path('M3 3h6v2H5v4 M21 21h-6v-2h4v-4 M7 7l4 4 M17 17l-4-4'),
 objLarger:path('M3 9V3h6 M21 15v6h-6 M3 3l7 7 M21 21l-7-7'),
 objRotate:path('M3 12a9 9 0 1 1 3 7 M3 12V5 M3 12h7'),
 objCopy:rect(8,8,13,13)+path('M16 5V3H3v13h2'),
 objLock:rect(5,10,14,11)+path('M8 10V6a4 4 0 0 1 8 0v4 M12 14v3'),
 objUnlock:rect(5,10,14,11)+path('M8 10V6a4 4 0 0 1 8 0 M12 14v3'),
 objLayer:layer,objStyle:path('M3 6h18 M3 12h18 M3 18h18')+circle(8,6,2)+circle(16,12,2)+circle(10,18,2),
 objTrash:trash,objLabel:path('M3 4h18v13H9l-6 4z M7 8h10 M7 12h6'),
 objMap:path('M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16'),
 obj3D:cube+path('M7 10 12 7l5 3'),deselect:path('M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M9 9l6 6m0-6-6 6'),
 more:circle(5,12,1)+circle(12,12,1)+circle(19,12,1),
 board:monitor,studio:monitor+path('M6 12l4-4 3 3 5-5'),
 lab:path('M9 3h6 M10 3v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3 M7 15h10'),
 physics:ellipse(12,12,10,4)+ '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/>'+circle(12,12,1),
 biology:path('M12 21C2 15 1 7 6 4c3-2 6 0 6 2 1-2 4-4 7-2 5 3 3 11-7 17z M5 12h4l2-4 2 8 2-4h4'),
 social:path('M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15'),
 language:folder+path('M7 12h10 M7 16h6'),
 computer:monitor+path('m8 7-3 3 3 3 M16 7l3 3-3 3 M13 6l-2 8'),
 threeD:cube,mind:rect(9,9,6,6)+circle(4,4,2)+circle(20,4,2)+circle(4,20,2)+circle(20,20,2)+path('M6 6l3 3m6 0 3-3M6 18l3-3m6 0 3 3'),
 classroom:circle(12,6,3)+circle(5,11,2)+circle(19,11,2)+path('M7 21v-4a5 5 0 0 1 10 0v4 M2 20v-3a3 3 0 0 1 3-3 M22 20v-3a3 3 0 0 0-3-3'),
 screen:monitor+path('m10 7 5 3-5 3z'),
 ai:path('m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8z M19 3v5m-2.5-2.5h5'),
 resource:path('M5 3h15v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M7 3v18 M10 8h6 M10 12h6'),
 replay:circle(12,12,9)+path('M12 6v6l4 3'),
 remote:rect(7,2,10,20,2)+path('M10 5h4 M11 19h2'),
 magic:path('m4 20 11-11 3 3L7 23z M17 2v5m-2.5-2.5h5 M6 3v6M3 6h6'),
 laser:path('m4 20 9-9 3 3-9 9z M14 2v4 M20 5l-3 3 M22 11h-4'),
 layers:layer,
 drive:path('M9 3h6l7 12-3 6H5l-3-6z M9 3l7 12H2 M15 3 8 15m8 0h6M8 15l-3 6'),canva:rect(3,3,18,18,4)+path('M16 8.5a5 5 0 1 0 0 7 M17 5v4m-2-2h4'),
 files:folder+path('M6 4h9l3 3'),tools:path('M5 3l5 5-3 3-5-5a5 5 0 0 0 7 6l8 8a2 2 0 0 0 3-3l-8-8a5 5 0 0 0-6-6z'),
 teach:monitor+path('M6 8h12 M6 12h7'),view:path('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z')+circle(12,12,3)
};
function svg(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(Object.hasOwn(g,k)?g[k]:g.more)+'</svg>'}
function render(b,k='more'){if(!b)return;const title=b.title||b.getAttribute('aria-label')||b.textContent.trim()||k;b.title=title;b.setAttribute('aria-label',title);b.classList.add('iconButton');b.innerHTML=svg(k);b.dataset.iconKey=k;if(b.dataset.toolCaption){const label=document.createElement('span');label.className='sb-tool-caption';label.textContent=b.dataset.toolCaption;b.append(label)}}
// Distinct two-dimensional stylus nibs; the body stays violet, the nib/trace
// show the selected ink (white and yellow remain legible on the violet inset).
function penTip(ink,thick){ink=/^#[0-9a-f]{6}$/i.test(ink)?ink:'#6d28d9';const body=thick?'<path d="M11 3.5h10a2 2 0 0 1 2 2V19l-3.5 4h-7L9 19V5.5a2 2 0 0 1 2-2Z" fill="#7c3aed"/><path d="M11 7h10v4H11z" fill="#c4b5fd"/><path d="M12.5 23h7v3.7l-7 1.6z" fill="'+ink+'" stroke="#4c1d95" stroke-width=".9"/>':'<path d="M13 3.5h6a1.8 1.8 0 0 1 1.8 1.8V19l-2.7 4h-4.2l-2.7-4V5.3A1.8 1.8 0 0 1 13 3.5Z" fill="#6d28d9"/><path d="M13 7h6v3.5h-6z" fill="#c4b5fd"/><path d="m13.9 23 2.1 5.8 2.1-5.8z" fill="'+ink+'" stroke="#4c1d95" stroke-width=".8"/>';return '<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><g transform="translate(3 0) rotate(35 16 16)">'+body+'</g><path d="M4 31h15" stroke="#c3b1e1" stroke-width="'+(thick?5:3)+'" stroke-linecap="round"/><path d="M4 31h15" stroke="'+ink+'" stroke-width="'+(thick?3.4:1.5)+'" stroke-linecap="round"/></svg>'}

window.P4FBoardIcons={svg,render,penTip};
})();

