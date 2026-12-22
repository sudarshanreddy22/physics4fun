/* Multicolour icon system, collapsible teaching rail and stylus-aware writing dock. */
(() => {
  'use strict';
  const body=document.body;
  body.classList.add('sb-studio-layout');
  const make=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  const button=(parent,label,fn,cls='')=>{const b=make('button',cls,label);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;parent.append(b);return b};
  const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const themes={
    new:['#9bdcfd','#18a4dc','#1765a3'],saved:['#ffe3a0','#efa92d','#a45a0a'],save:['#b0f0c9','#24a96d','#147747'],saveas:['#c1f3de','#21b28f','#117d68'],
    edit:['#fbd1ec','#d55a9e','#9a2d70'],import:['#c3ddff','#4c8fe2','#2458aa'],out:['#ffd1a2','#f18439','#ae481c'],insert:['#e4d3ff','#9a64e2','#6131a8'],
    full:['#b9e9f4','#43afd0','#257b98'],close:['#f7c1cb','#df6174','#a22e49'],select:['#cbe0fb','#558cda','#2c62ad'],pan:['#c6eee1','#24a697','#13766d'],
    pen:['#d6c2ff','#8451dc','#4e259c'],highlight:['#fff1a8','#edbd27','#a77b08'],erase:['#f9cde5','#e77aac','#a13a75'],arrow:['#ffd6ad','#e9903d','#a7591d'],
    line:['#bde8ff','#2b9bd5','#19649e'],rect:['#b3eeca','#38b57b','#197f51'],ellipse:['#d5c2ff','#8f5ee2','#542da8'],text:['#c3d4ff','#6681d6','#394f99'],
    image:['#b9e9f4','#31b0c8','#1a748e'],undo:['#d4e5ff','#6a98e0','#416ba6'],redo:['#b4edda','#3baa90','#247b6b'],clear:['#fac2c7','#e35c6b','#a92f47'],trash:['#ffd0cd','#e96563','#b43c4a'],
    dictionary:['#cce4fd','#5696d8','#2b64aa'],add:['#b8efce','#27a66b','#167f50'],prev:['#d7d0f8','#9570d6','#633ba9'],next:['#d7d0f8','#9570d6','#633ba9'],zoomout:['#c9e6fa','#459bce','#26739e'],zoomin:['#c9e6fa','#459bce','#26739e'],
    objSmaller:['#c9e6fa','#459bce','#26739e'],objLarger:['#c9e6fa','#459bce','#26739e'],objRotate:['#d8cffc','#9b67d8','#613b9c'],objCopy:['#bdebd4','#46ae7b','#1e7e55'],objLock:['#ffe5b0','#e0a339','#a4681a'],objUnlock:['#bdebd4','#46ae7b','#1e7e55'],objLayer:['#c9e0fa','#5b97dc','#3563a5'],objStyle:['#fbcbe8','#d95fa2','#a12c75'],objTrash:['#fac2c7','#e35c6b','#a92f47'],objLabel:['#ffe2b1','#eea73e','#af6b17'],objMap:['#b7ebd1','#39aa7d','#16835d'],obj3D:['#d1c2ff','#8b68db','#50349e'],mindMap:['#d5e7ff','#6b84dd','#485ba7'],more:['#d9e4ed','#7895ac','#4b6c88'],settings:['#d1e9f7','#64a3bf','#387b98']
  };
  let nextIcon=0;
  const art={
    new:'<path d="M8 3h12l6 6v21H8z" fill="url(#g)" stroke="url(#s)"/><path d="M20 3v7h6" fill="#fff" opacity=".85"/><path d="M12 20h10m-5-5v10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    saved:'<path d="M3 8h11l4 4h13v15H3z" fill="url(#s)"/><path d="M3 13h29l-4 15H3z" fill="url(#g)" stroke="url(#s)"/><path d="M6 14h22" stroke="#fff" opacity=".65"/>',
    save:'<rect x="5" y="3" width="25" height="27" rx="5" fill="url(#g)" stroke="url(#s)"/><rect x="10" y="4" width="15" height="9" rx="1" fill="#fff"/><rect x="11" y="18" width="13" height="11" rx="2" fill="url(#s)"/><path d="M20 6v5" stroke="url(#s)" stroke-width="2"/>',
    saveas:'<rect x="5" y="3" width="25" height="27" rx="5" fill="url(#g)" stroke="url(#s)"/><rect x="10" y="4" width="15" height="9" rx="1" fill="#fff"/><path d="M12 22h11m-5.5-5.5v11" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    pen:'<g transform="rotate(41 17 17)"><path d="M12 4q5-4 10 0v20l-5 8-5-8z" fill="url(#g)" stroke="url(#s)"/><path d="M13.5 6h3v16h-3z" fill="#fff" opacity=".75"/><path d="M12 24h10l-5 8z" fill="#f2d1a5"/><path d="M15 29h4l-2 3z" fill="#473a65"/></g>',
    highlight:'<g transform="rotate(41 17 17)"><rect x="10" y="3" width="14" height="22" rx="4" fill="url(#g)" stroke="url(#s)"/><path d="M11 6h3v16h-3z" fill="#fff" opacity=".65"/><path d="M10 25h14l-4 6h-8z" fill="url(#s)"/></g>',
    erase:'<g transform="rotate(40 17 17)"><rect x="8" y="3" width="18" height="28" rx="5" fill="url(#g)" stroke="url(#s)"/><path d="M8 20h18v6q0 5-5 5h-8q-5 0-5-5z" fill="#fff" opacity=".9"/></g>',
    image:'<rect x="3" y="5" width="28" height="24" rx="5" fill="url(#g)" stroke="url(#s)"/><circle cx="23" cy="12" r="3" fill="#fff"/><path d="M5 26l9-11 6 6 5-5 4 10z" fill="url(#s)"/><path d="M6 7h22" stroke="#fff" opacity=".65"/>',
    insert:'<path d="M4 9l13-7 13 7-13 7z" fill="url(#g)" stroke="url(#s)"/><path d="M4 9v16l13 7V16z" fill="url(#g)" stroke="url(#s)"/><path d="M30 9v16l-13 7V16z" fill="url(#s)"/><path d="M21 21h7m-3.5-3.5v7" stroke="#fff" stroke-width="2"/>',
    rect:'<path d="M5 8l6-5h19v21l-6 6H5z" fill="url(#s)"/><rect x="4" y="8" width="21" height="22" rx="3" fill="url(#g)" stroke="url(#s)"/><path d="M7 11h14" stroke="#fff" opacity=".7"/>',
    ellipse:'<circle cx="17" cy="17" r="13" fill="url(#o)" stroke="url(#s)"/>',
    dictionary:'<path d="M3 5q8-4 14 1q6-5 14-1v24q-8-4-14 1q-6-5-14-1z" fill="url(#g)" stroke="url(#s)"/><path d="M17 6v24M7 11h6m-6 5h6m8-5h6m-6 5h6" fill="none" stroke="url(#s)" stroke-width="1.8" stroke-linecap="round"/>',
    mindMap:'<path d="M17 17L5 6M17 17L29 6M17 17L6 28M17 17L28 28" stroke="url(#s)" stroke-width="2.6"/><rect x="10" y="11" width="14" height="12" rx="5" fill="url(#g)" stroke="url(#s)"/><rect x="1" y="2" width="10" height="8" rx="3" fill="#56b3de"/><rect x="23" y="2" width="10" height="8" rx="3" fill="#6cc08b"/><rect x="1" y="24" width="10" height="8" rx="3" fill="#f1ae59"/><rect x="23" y="24" width="10" height="8" rx="3" fill="#df8cbd"/>',
    obj3D:'<path d="M17 3L31 11V24L17 32 3 24V11Z" fill="url(#s)"/><path d="M17 3L31 11 17 19 3 11Z" fill="#dcd1ff"/><path d="M3 11L17 19V32L3 24Z" fill="url(#g)"/><path d="M17 19L31 11V24L17 32Z" fill="url(#s)"/>',
    clear:'<path d="M7 10h20l-2 20H9z" fill="url(#g)" stroke="url(#s)"/><path d="M5 7h24v5H5zM12 3h10v4H12z" fill="url(#s)" stroke="url(#s)"/><path d="M13 15v11m8-11v11" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    trash:'<path d="M7 10h20l-2 20H9z" fill="url(#g)" stroke="url(#s)"/><path d="M5 7h24v5H5zM12 3h10v4H12z" fill="url(#s)" stroke="url(#s)"/><path d="M13 15v11m8-11v11" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
  };
  // Clear-page and recycle/delete controls are deliberately distinct.
  art.objTrash=art.trash;
  art.clear='<g transform="rotate(35 17 17)"><rect x="15" y="2" width="5" height="16" rx="2.5" fill="#b67b43"/><path d="M9 16h17l3 14H6z" fill="#ebad60" stroke="#b97c39"/><path d="M8 22h19M13 23v7m5-7v7m5-7v7" stroke="#a46a35" stroke-width="1.2"/></g>';
  themes.clear=['#ffe4af','#e4ab56','#a96737'];
  const newIcon=(b,k)=>{if(!b)return;let t=themes[k]||themes.more, id='p4fI'+(++nextIcon);const title=b.title||b.getAttribute('aria-label')||b.textContent.trim()||k;
    const glyph=art[k]||'<path d="'+(paths[k]||'M5 12h14M5 16h14M5 20h14')+'" transform="translate(3.2 3) scale(1.14)" fill="none" stroke="url(#s)" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="'+(paths[k]||'M5 12h14M5 16h14M5 20h14')+'" transform="translate(2.6 1.9) scale(1.14)" fill="none" stroke="url(#g)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    b.title=title;b.setAttribute('aria-label',title);b.classList.add('iconButton');b.innerHTML='<svg viewBox="0 0 34 34" aria-hidden="true"><defs><linearGradient id="'+id+'g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+t[0]+'"/><stop offset=".48" stop-color="'+t[1]+'"/><stop offset="1" stop-color="'+t[2]+'"/></linearGradient><linearGradient id="'+id+'s" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="'+t[1]+'"/><stop offset="1" stop-color="'+t[2]+'"/></linearGradient><radialGradient id="'+id+'o" cx=".32" cy=".25"><stop stop-color="#fff"/><stop offset=".38" stop-color="'+t[0]+'"/><stop offset=".75" stop-color="'+t[1]+'"/><stop offset="1" stop-color="'+t[2]+'"/></radialGradient></defs><ellipse cx="17" cy="31.8" rx="11" ry="1.7" fill="#2a225a" opacity=".12"/>'+glyph.replace(/url\(#([gso])\)/g,(_,v)=>'url(#'+id+v+')')+'</svg>';b.dataset.iconKey=k
  };
  iconize=newIcon;
  // Existing buttons are preserved; only their position and visual design change.
  const header=document.querySelector('header'),footer=document.querySelector('footer'),filebar=document.querySelector('.filebar'),tools=$('tools'),oldPalette=document.querySelector('.palettebar'),pagebar=document.querySelector('.pagebar');
  const rail=make('nav','studioRail');rail.setAttribute('aria-label','Smart Board tools');body.append(rail);
  const brand=make('div','studioRailBrand');brand.innerHTML='<svg viewBox="0 0 34 34" width="29" height="29" aria-hidden="true"><rect x="3" y="5" width="28" height="22" rx="5" fill="#5422a5"/><path d="M9 19l6-8 5 10 5-5" fill="none" stroke="#d9cdff" stroke-width="2.2" stroke-linecap="round"/><path d="M12 29h10" stroke="#8b5dd2" stroke-width="2" stroke-linecap="round"/></svg>';rail.append(brand);
  function group(title){let g=make('section','studioRailGroup'),h=make('span','studioGroupLabel',title),grid=make('div','studioRailGrid');g.append(h,grid);rail.append(g);return grid}
  const f=group('Files'),d=group('Draw'),n=group('Insert'),v=group('Board');
  const byLabel=(label)=>[...filebar.querySelectorAll('button')].find(b=>b.title===label);
  const move=(b,root,k)=>{if(b){root.append(b);newIcon(b,k)}};
  for(const k of ['new','saved','save','saveas','edit','import','out'])move($(k),f,k);
  move(byLabel('Recycle bin'),f,'trash');
  const drawKeys=['select','pan','pen','highlight','erase','line','arrow','rect','ellipse','text','undo','redo','clear'];
  for(const k of drawKeys)move(tools.querySelector('[data-tool="'+k+'"]'),d,k);
  move($('insert'),n,'insert');move(tools.querySelector('[data-tool="image"]'),n,'image');move(byLabel('Dictionary'),n,'dictionary');
  const mind=button(n,'Mind map',()=>P4FBoardStudio.editMind());newIcon(mind,'mindMap');
  const pageMore=button(v,'Page tools',()=>showMenu('Page tools',[['Duplicate page',()=>{snapshot();board.pages.splice(board.index+1,0,clone(p()));board.index++;change()}],['Delete page',()=>{if(board.pages.length>1&&confirm('Delete this page?')){snapshot();board.pages.splice(board.index,1);board.index=Math.max(0,board.index-1);change()}}]]));paths.more='M4 6h16M4 12h16M4 18h16';newIcon(pageMore,'more');
  move($('full'),v,'full');move($('close'),v,'close');
  // Preserve tool lookup and active states even after relocating each tool.
  tools.hidden=true;filebar.hidden=true;const toolButtons=rail.querySelectorAll('[data-tool]');const oldChoose=choose;
  choose=function(t){oldChoose(t);for(const b of toolButtons)b.classList.toggle('active',b.dataset.tool===t)};
  choose(tool);
  const collapse=button(body,'Hide left toolbar',()=>{const hidden=body.classList.toggle('studioRailHidden');collapse.setAttribute('aria-expanded',String(!hidden));collapse.title=hidden?'Show left toolbar':'Hide left toolbar';collapse.setAttribute('aria-label',collapse.title);setCollapse(hidden)},'studioCollapse');
  function setCollapse(hidden){collapse.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(hidden?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
  collapse.setAttribute('aria-expanded','true');setCollapse(false);
  // Compact identity strip, writing palette, and page/zoom controls.
  const colorField=$('color'),widthField=$('width'),bg=$('bg'),swatches=document.querySelector('.swatches');
  const presets=make('div','studioPresets'),dock=make('div','studioWritingDock'),row=make('div','studioInkRow'),pages=make('div','studioPagesRow');
  const statusBar=$('status');header.append(statusBar);
  footer.replaceChildren(dock,pages);dock.append(presets,row);row.append(swatches,colorField,widthField,bg);pages.append(pagebar);
  for(const k of ['prev','next','add','zoomout','zoomin'])newIcon($(k),k);
  pagebar.classList.add('studioPageBar');
  const objectBar=P4FBoardSelection.toolbar;footer.before(objectBar);
  for(const b of objectBar.querySelectorAll('button')){let key={'Smaller':'objSmaller','Larger':'objLarger','Rotate 15°':'objRotate','Size, colours & appearance':'objStyle','Layer order':'objLayer','Duplicate':'objCopy','Lock diagram':'objLock','Unlock diagram':'objUnlock','Delete diagram':'objTrash','Deselect':'close','Label diagram':'objLabel','Colour Indian states':'objMap','Edit mind map':'mindMap','3D view':'obj3D'}[b.title];newIcon(b,key||'more')}
  // Every user has two local writing presets, with explicit fallback switching.
  const presetKey='p4f-smart-board-stylus-v2';
  const defaults={thin:{color:'#2059c9',width:2.5},thick:{color:'#d93647',width:8},active:'thin',pressure:true,alternate:true,penOnly:false};
  let settings=clone(defaults);try{const data=JSON.parse(localStorage.getItem(presetKey)||'null');if(data){for(const k of ['thin','thick']){let v=data[k];if(v&&/^#[0-9a-f]{6}$/i.test(v.color)&&Number.isFinite(v.width))settings[k]={color:v.color,width:Math.max(1,Math.min(35,v.width))}}settings.active=data.active==='thick'?'thick':'thin';for(const k of ['pressure','alternate','penOnly'])if(typeof data[k]==='boolean')settings[k]=data[k]}}catch{}
  const persist=()=>{try{localStorage.setItem(presetKey,JSON.stringify(settings))}catch{}};
  const presetButtons={};
  for(const [key,label] of [['thin','Thin tip'],['thick','Thick tip']]){const b=button(presets,label,()=>activate(key),'studioPreset');presetButtons[key]=b}
  const widthValue=make('span','studioWidthValue');widthField.step='.5';widthField.after(widthValue);
  function updatePresets(){
    for(const [k,b] of Object.entries(presetButtons)){let p=settings[k],label=k==='thin'?'Thin tip':'Thick tip';b.classList.toggle('active',settings.active===k);b.setAttribute('aria-pressed',String(settings.active===k));b.title=label+' · '+p.width+' px';b.innerHTML='<span class="presetNib" style="--ink:'+p.color+';--thick:'+Math.min(10,p.width)+'px"><svg viewBox="0 0 30 30" aria-hidden="true"><g transform="rotate(40 15 15)"><path d="M11 3q4-3 8 0v16l-4 8-4-8z" fill="#c9c3e1" stroke="#746a99" stroke-width="1"/><path d="M12 5h3v13h-3z" fill="#fff" opacity=".7"/><path d="M11 19h8l-4 8z" fill="'+p.color+'"/></g></svg><i></i></span><span><strong>'+label+'</strong><small>'+p.width+' px</small></span>'}
    colorField.value=settings[settings.active].color;widthField.value=settings[settings.active].width;widthValue.textContent=settings[settings.active].width+' px'
  }
  function activate(k){settings.active=k;choose('pen');updatePresets();persist()}
  function setColor(value){settings[settings.active].color=value;if(!['pen','highlight'].includes(tool))choose('pen');updatePresets();persist()}
  colorField.oninput=()=>setColor(colorField.value);widthField.oninput=()=>{settings[settings.active].width=Number(widthField.value);updatePresets();persist()};
  swatches.replaceChildren();for(const value of ['#111827','#ffffff','#6d28d9','#2059c9','#d93647','#ef8c24','#0d9488','#16a34a','#db2777','#f8ce39']){let b=button(swatches,'Ink '+value,()=>setColor(value),'studioInk');b.style.background=value;b.innerHTML=''}
  updatePresets();
  const penSettings=make('dialog','studioDialog studioPenSettings');body.append(penSettings);
  paths.settings='M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2 2m8.8 8.8 2 2M18.4 5.6l-2 2M7.6 16.4l-2 2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z';
  const ps=button(presets,'Stylus settings',openPenSettings);newIcon(ps,'settings');
  function openPenSettings(){
    penSettings.replaceChildren();let head=make('div','studioDialogHead');head.append(make('h3','','Stylus and writing'));button(head,'×',()=>penSettings.close(),'studioClose');penSettings.append(head);
    for(const [key,label] of [['thin','Normal / thin tip'],['thick','Alternate / thick tip']]){
      let group=make('div','penSettingsRow');group.append(make('strong','',label));let col=make('input');col.type='color';col.value=settings[key].color;col.setAttribute('aria-label',label+' colour');let wid=make('input');wid.type='range';wid.min=1;wid.max=35;wid.step='.5';wid.value=settings[key].width;wid.setAttribute('aria-label',label+' thickness');let n=make('span','',wid.value+' px');group.append(col,wid,n);penSettings.append(group);
      col.oninput=()=>{settings[key].color=col.value;updatePresets();persist()};wid.oninput=()=>{settings[key].width=Number(wid.value);n.textContent=wid.value+' px';updatePresets();persist()}
    }
    for(const [k,label] of [['pressure','Pressure-sensitive strokes'],['alternate','Use stylus eraser-end / barrel button for thick tip'],['penOnly','Pen only (ignore touch for writing)']]){let l=make('label','studioCheck',label),x=make('input');x.type='checkbox';x.checked=settings[k];x.onchange=()=>{settings[k]=x.checked;persist()};l.prepend(x);penSettings.append(l)}
    let hint=make('p','studioHint','Automatic tip switching depends on what the device reports to the browser. The two dock presets also work with mouse, touch and unsupported styluses.');penSettings.append(hint);
    button(penSettings,'Restore defaults',()=>{settings=clone(defaults);updatePresets();persist();openPenSettings()});button(penSettings,'Done',()=>penSettings.close(),'sb-primary');if(!penSettings.open)penSettings.showModal()
  }
  // Variable-width, smoothed strokes. Old boards continue to render.
  const priorPaint=paint;
  paint=function(i){
    if(i.type!=='pen'&&i.type!=='highlight')return priorPaint(i);if(!i.points?.length)return;
    const ps=i.points,w=Math.max(1,i.width||2),variable=i.pressureStroke&&ps.some(p=>Number.isFinite(p.pressure));ctx.save();ctx.strokeStyle=ctx.fillStyle=i.color;ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=i.type==='highlight'?.25:1;
    const weight=p=>w*(Number.isFinite(p.pressure)?(.48+Math.max(.08,Math.min(1,p.pressure))*1.04):1);
    if(ps.length<2){ctx.beginPath();ctx.arc(ps[0].x,ps[0].y,(variable?weight(ps[0]):w)/2,0,Math.PI*2);ctx.fill()}
    else if(variable&&i.type==='pen'){for(let j=1;j<ps.length;j++){const a=ps[j-1],b=ps[j];ctx.lineWidth=(weight(a)+weight(b))/2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
    else{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);for(let j=1;j<ps.length-1;j++){const a=ps[j],b=ps[j+1];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}ctx.lineTo(ps.at(-1).x,ps.at(-1).y);ctx.stroke()}ctx.restore()
  };
  const down=c.onpointerdown,movePointer=c.onpointermove,up=c.onpointerup,cancel=c.onpointercancel;let activePointer=null,activeType='',pinch=null,touches=new Map(),suppressTouch=false;
  const isWriting=()=>tool==='pen'||tool==='highlight';
  function zoomAt(next,x,y){next=Math.max(.25,Math.min(6,next));let bx=(x-ox)/zoom,by=(y-oy)/zoom;zoom=next;ox=x-bx*next;oy=y-by*next;draw()}
  const canvasCenter=()=>({x:(c.clientWidth+(body.classList.contains('studioRailHidden')?0:Math.min(104,c.clientWidth*.24)))/2,y:(c.clientHeight-document.querySelector('footer').offsetHeight)/2});
  $('zoomin').onclick=()=>{let q=canvasCenter();zoomAt(zoom*1.2,q.x,q.y)};
  $('zoomout').onclick=()=>{let q=canvasCenter();zoomAt(zoom/1.2,q.x,q.y)};
  $('reset').onclick=()=>{zoom=1;ox=0;oy=0;draw()};
  c.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey&&tool!=='pan')return;e.preventDefault();zoomAt(zoom*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)},{passive:false});
  c.addEventListener('contextmenu',e=>e.preventDefault());
  const coords=e=>{let q=point(e);if(e.pointerType==='pen'&&Number.isFinite(e.pressure)&&e.pressure>0)q.pressure=e.pressure;return q};
  function touchPoint(e){return{x:e.clientX,y:e.clientY}}
  function pinchStart(){const [a,b]=[...touches.values()];if(!a||!b)return;const x=(a.x+b.x)/2,y=(a.y+b.y)/2;pinch={dist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),zoom,bx:(x-ox)/zoom,by:(y-oy)/zoom};drag=null;draft=null;suppressTouch=true}
  c.onpointerdown=e=>{
    if(e.pointerType==='touch'&&tool==='pan'&&activeType!=='pen'){touches.set(e.pointerId,touchPoint(e));try{c.setPointerCapture(e.pointerId)}catch{}if(touches.size===2){pinchStart();return}if(suppressTouch)return}
    if(activePointer!==null)return;
    if(e.pointerType==='touch'&&settings.penOnly&&isWriting())return;
    if(e.pointerType==='mouse'&&e.button!==0)return;
    activePointer=e.pointerId;activeType=e.pointerType;try{c.setPointerCapture(e.pointerId)}catch{}const writing=isWriting();
    if(writing){let k=(e.pointerType==='pen'&&settings.alternate&&(e.button===5||e.button===2||(e.buttons&32)!==0||(e.buttons&2)!==0))?'thick':settings.active;let preset=settings[k];colorField.value=preset.color;widthField.value=preset.width;}
    down(e);
    if(writing&&draft){draft.points[0]=coords(e);draft.pressureStroke=settings.pressure&&e.pointerType==='pen'&&draft.type==='pen';draw()}
    if(writing){colorField.value=settings[settings.active].color;widthField.value=settings[settings.active].width}
  };
  c.onpointermove=e=>{
    if(touches.has(e.pointerId))touches.set(e.pointerId,touchPoint(e));
    if(pinch){const [a,b]=[...touches.values()];if(a&&b){let x=(a.x+b.x)/2,y=(a.y+b.y)/2;zoom=Math.max(.25,Math.min(6,pinch.zoom*Math.hypot(a.x-b.x,a.y-b.y)/pinch.dist));ox=x-pinch.bx*zoom;oy=y-pinch.by*zoom;draw()}return}
    if(suppressTouch&&e.pointerType==='touch'||activePointer!==e.pointerId)return;
    if(draft&&(draft.type==='pen'||draft.type==='highlight')){let events=e.getCoalescedEvents?.()||[];for(const ev of events.length?events:[e])draft.points.push(coords(ev));draw();return}
    movePointer(e)
  };
  function finish(e,aborted=false){const wasPinch=!!pinch;touches.delete(e.pointerId);if(wasPinch){if(touches.size<2)pinch=null;if(!touches.size){suppressTouch=false;activePointer=null;activeType=''}return}if(suppressTouch){if(!touches.size){suppressTouch=false;activePointer=null;activeType=''}return}if(e.pointerId!==activePointer)return;if(aborted)cancel(e);else up(e);activePointer=null;activeType=''}
  c.onpointerup=e=>finish(e);c.onpointercancel=e=>finish(e,true);c.addEventListener('lostpointercapture',e=>{if(activePointer===e.pointerId)finish(e,true)});
  const updateDock=()=>body.style.setProperty('--studio-dock-height',footer.offsetHeight+'px');
  if('ResizeObserver' in window)new ResizeObserver(updateDock).observe(footer);
  addEventListener('resize',updateDock);updateDock();
  // Tool icons that were added dynamically by file and object dialogs reuse the new palette.
  draw();
})();
