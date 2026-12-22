/* Physics4Fun's original, solid 2D pictogram set. Colour blocks, no gradients or shadows. */
(() => {
  'use strict';
  const C={
    violet:'#6940c6', lavender:'#b69aee', deep:'#45258d',
    teal:'#197d85', mint:'#83d4c6', darkTeal:'#15555f',
    indigo:'#5147a8', periwinkle:'#a6aceb', darkIndigo:'#353477',
    coral:'#cf625d', peach:'#f2b6a9', red:'#b83e55', pink:'#eda6c0',
    berry:'#a74885', lilac:'#db9aca', plum:'#63305f',
    green:'#368c69', sage:'#a9d9bb', forest:'#246347',
    slate:'#485170', soft:'#aeb8ce', navy:'#303950', white:'#fff'
  };
  const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
  const rect=(x,y,w,h,fill,r=1.8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
  const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const line=(d,stroke,w=1.7)=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const text=(x,y,value,fill,size=10)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-family="system-ui,sans-serif" font-weight="800" text-anchor="middle">'+value+'</text>';
  const plus=(x,y,fill,w=1.8)=>line('M'+(x-3)+' '+y+'h6m-3-3v6',fill,w);
  const doc=(main,accent)=>path('M5 2.5h9.5L20 8v13.5H5a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 5 2.5Z',main)+path('M14.5 2.5V8H20Z',accent);
  const save=(main,accent)=>path('M4.5 3H17l4 4v12.5A1.5 1.5 0 0 1 19.5 21h-15A1.5 1.5 0 0 1 3 19.5v-15A1.5 1.5 0 0 1 4.5 3Z',main)+rect(7,3,9,6.8,C.white,.7)+rect(7,13,10,8,accent,.8)+rect(13,4.5,1.7,3.6,main,.3);
  const zoom=(sign)=>circle(10.2,10.2,7.6,C.teal)+circle(10.2,10.2,4.9,'#e1f6ef')+path('m15.1 16.8 2-2 5.1 5.1a1.4 1.4 0 0 1-2 2Z',C.darkTeal)+line('M7.6 10.2h5.2'+(sign==='+'?'m-2.6-2.6v5.2':''),C.darkTeal,1.7);
  const deleteIcon=()=>path('M6.1 7.3h11.8l-.9 13a1.4 1.4 0 0 1-1.4 1.2H8.4A1.4 1.4 0 0 1 7 20.3Z',C.red)+rect(4,5,16,2.8,C.coral,1)+rect(9,2.5,6,3.7,C.red,1)+line('M10 10v7m4-7v7','#fff',1.45);
  const rotate=(main,accent)=>path('M3.3 4.1 3 11.5l7.5-.2-2.7-2.7A5.7 5.7 0 1 1 7 16l-3 1.9a9.2 9.2 0 1 0 1.2-11.6Z',main)+circle(13.1,12.1,2.5,accent);
  const g={
    shapes:rect(2.1,3,9.6,9.6,C.teal,1.6)+circle(17,7.8,4.9,C.lavender)+path('M2 21 7.7 12.8 13.2 21Z',C.coral)+path('M14 14h7.6v7.4H14Z',C.indigo),
    images2D:rect(2,3,20,18,C.indigo,2.4)+rect(4.1,5.1,15.8,13.8,'#e6ebfa',1.3)+circle(15.6,9,2.3,C.peach)+path('M4.1 18.9 9 11l4 4.3 2.3-2.9 4.6 6.5Z',C.teal),
    images3D:path('M12 1.8 22 7.6v8.8L12 22.3 2 16.4V7.6Z',C.violet)+path('M12 1.8 22 7.6 12 13.4 2 7.6Z',C.lavender)+path('M12 13.4 22 7.6v8.8L12 22.3Z',C.deep)+line('M12 13.4V22.3M2 7.6l10 5.8 10-5.8','#fff',.8),
    rotate3D:path('M12 5 19 9v7l-7 4-7-4V9Z',C.lavender)+path('M12 12.9 19 9v7l-7 4Z',C.violet)+path('M3 7.5 7.8 3.1l-.2 4L3.8 7Zm17.7 9-4 4.4-.1-4.1Z',C.teal)+line('M3.5 5.7C6.5 1.4 14 1.2 18.9 4.9M20.9 18.2C16.8 22.4 10 23 5.1 19.7',C.teal,1.8),
    clearAll:rect(2.3,4.8,19.4,15.4,C.peach,2.1)+line('M6 8h7m-7 4h5m-5 4h3',C.coral,1.7)+path('m11 17 6.4-9 5.1 3.6-6.4 9z',C.red)+path('m11 17 4.9 3.5-2.2 1.4-3-2.1Z',C.white),

    sketch:line('M2 18c1.3-5 3.1-7.6 5.8-5.8 2 1.4.8 4.8 3.1 4.6',C.berry,2.2)+path('M9.7 4.1 21 4.1v12.4H9.7Z',C.lavender)+rect(12,6.4,6.7,7.7,C.white,1.1)+path('m20.4 15 .8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8Z',C.teal)+path('m3.2 5.1.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z',C.coral),
    new:doc(C.violet,C.lavender)+circle(18.5,18.2,4.3,C.teal)+plus(18.5,18.2,C.white,1.6),
    saved:path('M2.5 6a2 2 0 0 1 2-2h5L12 7h7.5a2 2 0 0 1 2 2v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 19Z',C.deep)+path('M3.4 9.2h17.7a1 1 0 0 1 .9 1.2l-2.2 9.1a1.4 1.4 0 0 1-1.4 1H4a1.5 1.5 0 0 1-1.5-1.5Z',C.lavender)+rect(6.6,12,9.2,2.1,C.violet,.7),
    save:save(C.teal,C.mint),
    saveas:save(C.indigo,C.periwinkle)+circle(18.6,18.5,4.3,C.violet)+plus(18.6,18.5,C.white,1.65),
    edit:rect(3,3,15.5,18,C.pink,2)+line('M6 7h6M6 11h4M6 16h3',C.berry,1.4)+path('m9.6 17.2 1.1-4.4L20 3.5l3.1 3.1-9.3 9.3Z',C.berry)+path('m9.6 17.2 1.1-4.4 3.1 3.1Z',C.plum),
    import:path('M3 13h3v5h12v-5h3v7.5a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 20.5Z',C.teal)+path('M10.2 2h3.6v9.4l3.4-3.4 2.5 2.5-7.7 7.5-7.7-7.5L6.8 8l3.4 3.4Z',C.mint),
    out:path('M3 13h3v5h12v-5h3v7.5a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 20.5Z',C.indigo)+path('M10.2 17V8.8l-3.4 3.4-2.5-2.5L12 2l7.7 7.7-2.5 2.5-3.4-3.4V17Z',C.periwinkle),
    insert:rect(2.3,3.5,12,12,C.violet,2)+circle(17.9,7.5,4.6,C.mint)+path('M13.2 13.2h8.5v8.5h-8.5Z',C.berry)+path('m4.4 12 4.2-6 4.3 6Z',C.white)+plus(17.4,17.4,C.white,1.65),
    full:path('M3 3h7v3H6v4H3ZM14 3h7v7h-3V6h-4ZM3 14h3v4h4v3H3ZM18 14h3v7h-7v-3h4Z',C.slate),
    close:path('m6.3 3.8 5.7 5.7 5.7-5.7 2.5 2.5-5.7 5.7 5.7 5.7-2.5 2.5-5.7-5.7-5.7 5.7-2.5-2.5 5.7-5.7-5.7-5.7Z',C.red),
    select:path('M4.1 2.6 21 13.2l-8.3 1-4.3 7.2Z',C.navy)+path('m6.2 5.8 10.6 6.5-5.3.7-2.7 4.5Z',C.soft),
    pan:path('M7.4 12.2V6.8a1.85 1.85 0 0 1 3.7 0V4.6a1.85 1.85 0 0 1 3.7 0v2.3a1.8 1.8 0 0 1 3.6.2v2.3a1.7 1.7 0 0 1 3.4.3V15a7.1 7.1 0 0 1-7.4 7H12a6.5 6.5 0 0 1-5.4-2.8l-4.2-5.5a1.9 1.9 0 0 1 2.9-2.4l2.1 2.4Z',C.teal)+line('M10.9 7.3v4.1m3.8-5v5.3m3.7-3v4.5',C.mint,1.25),
    pen:path('m6.5 12.1 9.8-9.8 5.4 5.4-9.8 9.8Z',C.violet)+path('m16.3 2.3 2-2 5.4 5.4-2 2Z',C.lavender)+path('m6.5 12.1 5.4 5.4-9.7 4.6Z',C.deep)+path('m2.2 22.1 2.2-5 2.8 2.8Z',C.teal),
    highlight:path('M7.4 13.5 16 3.2a2 2 0 0 1 2.8-.2L22 5.7a2 2 0 0 1 .2 2.8l-8.7 10.4Z',C.berry)+path('m7.4 13.5 6.1 5.4-3.2 1.2-5.8-4.4Z',C.lilac)+path('m4.5 15.7 5.8 4.4-4.7 1.7-3.5-2.9Z',C.plum)+rect(2.5,21,10,1.5,C.lilac,.5),
    erase:path('m2.8 13.4 9-10.1a2.2 2.2 0 0 1 3.1-.1l6 5.3a2.2 2.2 0 0 1 .2 3.1L13 21H8.7l-5.9-5.2a1.8 1.8 0 0 1 0-2.4Z',C.coral)+path('m8.1 7.4 10 8.6L13 21H8.7l-5.9-5.2a1.8 1.8 0 0 1 0-2.4Z',C.peach)+rect(13.4,20,8.1,1.8,C.slate,.8),
    line:path('m3.2 18.8 15.6-15.6 2 2L5.2 20.8Z',C.indigo)+circle(4.2,19.8,1.8,C.periwinkle)+circle(19.8,4.2,1.8,C.indigo),
    arrow:path('m2.6 18.8 12.8-12.8H9.7V2.8h11.5v11.5H18V8.6L5 21.4Z',C.teal)+path('M18 8.6v5.7h3.2V2.8l-3.2 3.2Z',C.mint),
    rect:rect(2.8,5,18.4,14,C.teal,2)+rect(6,8,12,8,C.mint,1),
    ellipse:'<ellipse cx="12" cy="12" rx="10" ry="8.2" fill="'+C.violet+'"/><ellipse cx="12" cy="12" rx="6.7" ry="4.9" fill="'+C.lavender+'"/>',
    text:path('M3 4h18v4h-3V7h-4v12h3v3H7v-3h3V7H6v1H3Z',C.navy),
    image:rect(2.2,3.8,19.6,16.4,C.indigo,2.6)+rect(4.3,5.9,15.4,12.1,'#dce5fa',1.1)+circle(15.7,9,2,C.peach)+path('m4.3 17.8 5.3-6.8 4.1 4.4 2.5-2.8 3.5 5.2Z',C.teal),
    undo:path('M2.5 9.4 10 2v5h4a7.4 7.4 0 0 1 0 14.8h-3.5v-3.5H14a3.9 3.9 0 0 0 0-7.8h-4v5Z',C.indigo),
    redo:path('M21.5 9.4 14 2v5h-4a7.4 7.4 0 0 0 0 14.8h3.5v-3.5H10a3.9 3.9 0 0 1 0-7.8h4v5Z',C.teal),
    clear:path('m14.5 1.5 2.9 1.4-5.2 10.8-2.9-1.4Z',C.darkTeal)+path('M7.5 10.6 15 14l2 7.8H2.8Z',C.mint)+path('M3.8 18.1h12.3l.9 3.7H2.8Z',C.teal)+line('M7.6 14.5 6.4 18m4-2.2-.5 2.2m3-.9.3.9',C.teal,1.3),
    trash:deleteIcon(),
    dictionary:path('M2.3 4h5.5c2.4 0 4 .9 4.2 2.6C12.2 4.9 13.8 4 16.2 4h5.5v15.5h-5.5c-2 0-3.5.6-4.2 2-.7-1.4-2.2-2-4.2-2H2.3Z',C.berry)+path('M4.3 6h3.5c2.1 0 3.3 1 3.3 2.1v10.7a6 6 0 0 0-3.3-.9H4.3ZM19.7 6h-3.5c-2.1 0-3.3 1-3.3 2.1v10.7a6 6 0 0 1 3.3-.9h3.5Z',C.pink)+line('M6 9h3m-3 3h3m6-3h3m-3 3h3',C.plum,1.15),
    add:rect(3.7,2.8,16.6,18.4,C.green,2.5)+line('M7.5 6h9',C.sage,1.7)+plus(12,13.5,C.white,2.25),
    prev:path('m15.2 3.5 2.4 2.5-6.5 6 6.5 6-2.4 2.5L6.3 12Z',C.indigo),
    next:path('m8.8 3.5-2.4 2.5 6.5 6-6.5 6 2.4 2.5L17.7 12Z',C.indigo),
    zoomin:zoom('+'),zoomout:zoom('-'),
    objSmaller:rect(3,3,18,18,'#d9ebee',2)+path('M3 3h6v2.4H5.4V9H3Zm12 15.6h3.6V15H21v6h-6Z',C.teal)+path('M7 7h6v6h-2.5V10.5H7Zm10 10h-6v-6h2.5v2.5H17Z',C.darkTeal),
    objLarger:rect(8,8,8,8,C.mint,1)+path('M3 3h7v2.6H7.4L12 10.2 10.2 12 5.6 7.4V10H3ZM21 21h-7v-2.6h2.6L12 13.8l1.8-1.8 4.6 4.6V14H21Z',C.teal),
    objRotate:rotate(C.violet,C.lavender),
    objCopy:rect(3,3,13.4,13.4,C.sage,2)+rect(8,8,13,13,C.green,2)+rect(11,11,7,7,'#e5f6ec',1),
    objLock:path('M7 10V6.5a5 5 0 0 1 10 0V10h-2.8V6.5a2.2 2.2 0 0 0-4.4 0V10Z',C.plum)+rect(4.5,9,15,12,C.berry,2.3)+circle(12,13.3,1.7,C.white)+rect(11.3,14,1.4,3,C.white,.6),
    objUnlock:path('M7 10V6.5a5 5 0 0 1 9.5-2.1l-2.5 1.2a2.2 2.2 0 0 0-4.2.9V10Z',C.forest)+rect(4.5,9,15,12,C.green,2.3)+circle(12,13.3,1.7,C.white)+rect(11.3,14,1.4,3,C.white,.6),
    objLayer:path('m2 16.5 10 5.5 10-5.5-3.5-2-6.5 3.6-6.5-3.6Z',C.indigo)+path('m2 11.8 10 5.5 10-5.5-3.5-2-6.5 3.6-6.5-3.6Z',C.periwinkle)+path('M2 7 12 1.7 22 7l-10 5.5Z',C.indigo),
    objStyle:rect(3,3,18,18,'#f4e2ef',2.5)+[7,12,17].map((y,i)=>line('M6 '+y+'h12',C.berry,1.8)+circle([9,15,11][i],y,2.45,C.berry)+circle([9,15,11][i],y,1.1,C.white)).join(''),
    objTrash:deleteIcon(),
    objLabel:path('M2.5 4.2h19v13.2H9.1L2.5 21Z',C.coral)+rect(6,7.6,12,1.8,C.white,.7)+rect(6,11.2,8.5,1.8,C.white,.7),
    objMap:path('m2.5 5.5 6.3-2.8 6.4 2.8 6.3-2.8v15.7l-6.3 2.9-6.4-2.9-6.3 2.9Z',C.green)+path('m8.8 2.7 6.4 2.8v15.8l-6.4-2.9Z',C.sage)+circle(12,10.8,2.9,C.berry)+path('m9.9 12.5 2.1 4.1 2.1-4.1Z',C.berry)+circle(12,10.8,1.15,C.white),
    obj3D:rect(2.7,4.2,18.6,15.6,C.violet,3)+rect(5.1,6.6,13.8,10.8,C.deep,1.3)+text(12,15.1,'3D',C.white,9.3),
    mindMap:line('M12 12 5.4 5.4M12 12l6.6-6.6M12 12l-6.6 6.6M12 12l6.6 6.6',C.slate,2.3)+rect(7.9,8.1,8.2,7.8,C.violet,2.6)+rect(1.6,1.6,7.2,6.7,C.teal,1.8)+rect(15.2,1.6,7.2,6.7,C.berry,1.8)+rect(1.6,15.7,7.2,6.7,C.coral,1.8)+rect(15.2,15.7,7.2,6.7,C.green,1.8),
    more:rect(8,2.7,12.6,16.3,C.soft,1.8)+rect(3.4,5.2,12.6,16.3,C.slate,1.9)+rect(6,8,7.6,2,C.white,.6)+rect(6,12,7.6,1.65,C.soft,.6)+rect(6,15.5,5.5,1.65,C.soft,.6),
    settings:path('m10 2 4 .1.5 3 2.3 1.3 2.9-1 2.1 3.5-2.3 2.1v2.7l2.3 2.1-2.1 3.5-2.9-1-2.3 1.3-.5 3-4 .1-.6-3-2.3-1.4-2.9 1-2-3.5 2.2-2.1v-2.7L2.2 8l2-3.5 2.9 1L9.4 4Z',C.slate)+circle(12,12,4.9,C.soft)+circle(12,12,2.7,C.white),
    deselect:path('M3 3h6v2.3H5.3V9H3Zm12 0h6v6h-2.3V5.3H15ZM3 15h2.3v3.7H9V21H3Zm15.7 0H21v6h-6v-2.3h3.7Z',C.soft)+path('m9 7.1 3 3 3-3 1.9 1.9-3 3 3 3-1.9 1.9-3-3-3 3L7.1 15l3-3-3-3Z',C.slate),
    board:rect(2,3,20,15.7,C.violet,2.8)+rect(4,5,16,11.7,'#eee9ff',1.2)+path('m5.6 15 3.4-6.2 3.4 4.2 2.6-3 3.1 5Z',C.teal)+rect(10,18.4,4,3,C.deep,.5)+rect(7.5,20.7,9,1.3,C.deep,.6),
    file:doc(C.indigo,C.periwinkle)+rect(7,11,9,1.8,C.white,.6)+rect(7,15,6.5,1.8,C.white,.6),
    restore:rotate(C.green,C.sage)
  };
  function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(Object.hasOwn(g,k)?g[k]:g.more)+'</svg>'}
  function render(b,k){if(!b)return;if(!k)k='more';const title=b.title||b.getAttribute('aria-label')||b.textContent.trim()||k;b.title=title;b.setAttribute('aria-label',title);b.classList.add('iconButton');b.innerHTML=svg(k);b.dataset.iconKey=k}
  function penTip(ink,thick){
    ink=/^#[0-9a-f]{6}$/i.test(ink)?ink:C.violet;
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+path('m5.7 13 10-10.4 5.7 5.6-10.3 10Z',ink)+path('m15.7 2.6 1.7-1.7 5.6 5.6-1.6 1.7Z',C.soft)+path('m5.7 13 5.4 5.2-9.3 4Z',C.navy)+path('m1.8 22.2 2.2-4.7 2.6 2.7Z',ink)+rect(13,20.1,8,thick?3:1.5,ink,.75)+'</svg>'
  }
  window.P4FBoardIcons={render,svg,penTip};
})();
