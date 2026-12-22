/* Compact flat 2D SVG icons shared by every Smart Board toolbar and dialog. */
(() => {
  'use strict';
  const colours={
    new:'#087eb8',saved:'#bd760d',save:'#128756',saveas:'#148574',edit:'#be397e',import:'#2563b9',out:'#ca641d',insert:'#7642c5',
    full:'#147f98',close:'#c23b52',select:'#346bbd',pan:'#0c8c7d',pen:'#6d3bc6',highlight:'#a9750b',erase:'#be4783',
    arrow:'#ca651a',line:'#1685bb',rect:'#208852',ellipse:'#7540bf',text:'#4b5db5',image:'#0e8b9f',undo:'#376bb9',redo:'#188964',
    clear:'#b27825',trash:'#cb414d',dictionary:'#2c6fbb',add:'#1b9259',prev:'#7542be',next:'#7542be',zoomout:'#167ca5',zoomin:'#167ca5',
    objSmaller:'#167ca5',objLarger:'#167ca5',objRotate:'#7542be',objCopy:'#20925e',objLock:'#b37817',objUnlock:'#18865b',objLayer:'#356fbc',
    objStyle:'#bd4185',objTrash:'#cb414d',objLabel:'#b87916',objMap:'#19855d',obj3D:'#7542be',mindMap:'#5d54b7',more:'#64748b',settings:'#426f91',deselect:'#64748b',board:'#6d3bc6'
  };
  const g={
    new:'<path d="M6 2.75h8l4 4V21H6z"/><path d="M14 2.75V7h4M9 15h6m-3-3v6"/>',
    saved:'<path d="M3 7V5a1.5 1.5 0 0 1 1.5-1.5h5l2.5 3h7.5A1.5 1.5 0 0 1 21 8v10.5A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5Z" fill="PALE"/><path d="M3 9.5h18"/>',
    save:'<path d="M4 3h13l4 4v14H3V4a1 1 0 0 1 1-1Z" fill="PALE"/><path d="M7 3v6h10V3M7 21v-8h10v8M14 5v2"/>',
    saveas:'<path d="M4 3h13l4 4v14H3V4a1 1 0 0 1 1-1Z" fill="PALE"/><path d="M7 3v6h10V3M7 16h10m-5-5v10"/>',
    edit:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7"/><path d="m10 14 1-4 8-8 3 3-8 8-4 1Z" fill="PALE"/><path d="m17 4 3 3"/>',
    import:'<path d="M4 13v7h16v-7M12 3v11m-4-4 4 4 4-4"/>',
    out:'<path d="M4 13v7h16v-7M12 15V3m-4 4 4-4 4 4"/>',
    insert:'<rect x="3" y="3" width="13" height="13" rx="2" fill="PALE"/><path d="m7 12 3-4 3 4z" fill="INK" stroke="none"/><circle cx="18" cy="17" r="4.5" fill="#fff"/><path d="M15.5 17h5m-2.5-2.5v5"/>',
    full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    close:'<path d="M6 6l12 12M18 6 6 18"/>',
    select:'<path d="m5 3 14 10-6.5.5-3.4 6.8L5 3Z" fill="PALE"/>',
    pan:'<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v6c0 4-2.8 6-6.5 6H12c-2.2 0-3.8-1-5-2.8L3.6 13a1.6 1.6 0 0 1 2.6-1.8L8 13" fill="PALE"/>',
    pen:'<path d="m4 20 2.7-7.7L17 2l5 5-10.3 10.3L4 20Z" fill="PALE"/><path d="m14.5 4.5 5 5M6.7 12.3l5 5M4 20l4-1.3-2.7-2.7Z" fill="INK" stroke="none"/>',
    highlight:'<path d="m7 15 10-12 4 3-9.8 12Z" fill="PALE"/><path d="m7 15-3 3 4 3 3.2-3M3 22h9"/>',
    erase:'<path d="m3 14 9-10a2 2 0 0 1 2.8-.1l6 5.5a2 2 0 0 1 .1 2.8L13 21H9L3 16a1.4 1.4 0 0 1 0-2Z" fill="PALE"/><path d="m7 9.5 9 8M13 21h8"/>',
    arrow:'<path d="M4 20 20 4m-8 0h8v8"/>',
    line:'<path d="m4 20 16-16"/><circle cx="4" cy="20" r="1.3" fill="INK" stroke="none"/><circle cx="20" cy="4" r="1.3" fill="INK" stroke="none"/>',
    rect:'<rect x="3.5" y="5" width="17" height="14" rx="1.5" fill="PALE"/>',
    ellipse:'<ellipse cx="12" cy="12" rx="8.5" ry="7" fill="PALE"/>',
    text:'<path d="M4 5h16M12 5v14m-4 0h8M4 5v3m16-3v3"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2" fill="PALE"/><circle cx="16.5" cy="8.5" r="1.5" fill="INK" stroke="none"/><path d="m3 17 5-5 4 4 3-3 6 6"/>',
    undo:'<path d="M8 5 3 10l5 5M3 10h10a6 6 0 0 1 0 12" transform="translate(0 -1)"/>',
    redo:'<path d="m16 5 5 5-5 5M21 10H11a6 6 0 0 0 0 12" transform="translate(0 -1)"/>',
    clear:'<path d="M14 2.5 9.5 11M7.5 10.5l6 3 1.8 7.5H3.2l4.3-10.5Z" fill="PALE"/><path d="m6.8 15-2 6m5-5-.6 5m4-4 .7 4"/>',
    trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1.2 15h9.6L18 6" fill="PALE"/><path d="M10 10v7m4-7v7"/>',
    dictionary:'<path d="M3 4h5a5 5 0 0 1 4 2 5 5 0 0 1 4-2h5v15h-5a5 5 0 0 0-4 2 5 5 0 0 0-4-2H3Z" fill="PALE"/><path d="M12 6v15M6 8h3m-3 4h3m6-4h3m-3 4h3"/>',
    add:'<rect x="4" y="3" width="16" height="18" rx="2" fill="PALE"/><path d="M8 12h8m-4-4v8"/>',
    prev:'<path d="m15 5-7 7 7 7"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    zoomin:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.3 15.3 5.2 5.2M7.5 10.5h6m-3-3v6"/>',
    zoomout:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.3 15.3 5.2 5.2M7.5 10.5h6"/>',
    objSmaller:'<path d="M4 4v6h6M20 20v-6h-6M4 4l6 6m10 10-6-6"/><path d="M4 16v4h4m12-12V4h-4" stroke-dasharray="2.2 2.2"/>',
    objLarger:'<path d="M4 10V4h6m4 16h6v-6M4 4l6 6m10 10-6-6"/><path d="M4 16v4h4m12-12V4h-4" stroke-dasharray="2.2 2.2"/>',
    objRotate:'<path d="M4 10a8 8 0 1 1 2.6 8M4 4v6h6"/><rect x="9" y="9" width="6" height="6" rx="1" fill="PALE"/>',
    objCopy:'<rect x="8" y="8" width="12" height="12" rx="2" fill="PALE"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    objLock:'<rect x="5" y="10" width="14" height="11" rx="2" fill="PALE"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    objUnlock:'<rect x="5" y="10" width="14" height="11" rx="2" fill="PALE"/><path d="M8 10V7a4 4 0 0 1 7.6-1.7M12 14v3"/>',
    objLayer:'<path d="m3 8 9-5 9 5-9 5-9-5Z" fill="PALE"/><path d="m3 12 9 5 9-5m-18 4 9 5 9-5"/>',
    objStyle:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="#fff"/><circle cx="16" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/>',
    objLabel:'<path d="M3 5h18v13H9l-6 3V5Z" fill="PALE"/><path d="M6 9h12M6 13h8"/>',
    objMap:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Z" fill="PALE"/><path d="M9 3v16m6-14v16"/><circle cx="12" cy="10" r="1.7" fill="INK" stroke="none"/>',
    obj3D:'<rect x="2.5" y="4" width="19" height="16" rx="2" fill="PALE"/><text x="12" y="15.4" text-anchor="middle" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" stroke="none" fill="INK">3D</text>',
    mindMap:'<path d="m12 12-7-7m7 7 7-7m-7 7-7 7m7-7 7 7" stroke="#7770b9"/><rect x="8" y="8.5" width="8" height="7" rx="2" fill="#eee8fc"/><circle cx="4.5" cy="4.5" r="2.4" fill="#c8e7fa" stroke="#2582b2"/><circle cx="19.5" cy="4.5" r="2.4" fill="#c8f1d7" stroke="#198b57"/><circle cx="4.5" cy="19.5" r="2.4" fill="#fce6b8" stroke="#b27c16"/><circle cx="19.5" cy="19.5" r="2.4" fill="#f8d0e4" stroke="#bd5083"/>',
    more:'<path d="M7 3h11a2 2 0 0 1 2 2v13M4 6h11a2 2 0 0 1 2 2v13H4Z" fill="PALE"/><path d="M7 11h7m-7 4h5m-5 4h3"/>',
    settings:'<path d="M12 2.8v3m0 12.4v3M2.8 12h3m12.4 0h3M5.5 5.5l2.1 2.1m8.8 8.8 2.1 2.1m0-13-2.1 2.1m-8.8 8.8-2.1 2.1"/><circle cx="12" cy="12" r="6.2" fill="PALE"/><circle cx="12" cy="12" r="2.5"/>',
    deselect:'<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><path d="m9 9 6 6m0-6-6 6"/>',
    board:'<rect x="2.5" y="4" width="19" height="14.5" rx="2" fill="PALE"/><path d="m6 14 4-6 3.5 6L18 9M9 22h6m-3-3.5V22"/>'
  };
  g.objTrash=g.trash;
  // Both resize icons use simple arrowheads pointing toward or away from the centre.
  g.objSmaller='<path d="m4 4 6 6m-5-1h5V5M20 20l-6-6m0 5v-5h5"/><rect x="4" y="4" width="16" height="16" rx="1.5" stroke-dasharray="2.5 3" opacity=".45"/>';
  g.objLarger='<path d="m10 10-6-6m0 5V4h5m5 10 6 6m-5 0h5v-5"/><rect x="8" y="8" width="8" height="8" rx="1" stroke-dasharray="2 2" opacity=".45"/>';
  function svg(k){
    const ink=colours[k]||colours.more;
    const pale='#'+[1,3,5].map(i=>Math.round(parseInt(ink.slice(i,i+2),16)*.13+255*.87).toString(16).padStart(2,'0')).join('');
    const glyph=(g[k]||g.more).replaceAll('INK',ink).replaceAll('PALE',pale);
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="'+ink+'" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+glyph+'</g></svg>';
  }
  function render(b,k){if(!b)return;if(!k)k='more';const title=b.title||b.getAttribute('aria-label')||b.textContent.trim()||k;b.title=title;b.setAttribute('aria-label',title);b.classList.add('iconButton');b.innerHTML=svg(k);b.dataset.iconKey=k}
  function penTip(ink,thick){ink=/^#[0-9a-f]{6}$/i.test(ink)?ink:'#6d3bc6';return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="'+ink+'" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="m3.5 20.5 2.3-7.2L17 2.5l4.5 4.5-11 11Z"/><path d="m14.5 5 4.5 4.5"/><path d="m3.5 20.5 2.3-7.2 4.7 4.7Z" fill="'+ink+'"/><path d="M13 21h8" stroke-width="'+(thick?3:1.5)+'"/></g></svg>'}
  window.P4FBoardIcons={render,svg,penTip};
})();
