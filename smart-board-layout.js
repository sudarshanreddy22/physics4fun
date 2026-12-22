/* Multicolour icon system, collapsible teaching rail and stylus-aware writing dock. */
(() => {
  'use strict';
  const body=document.body;
  body.classList.add('sb-studio-layout');
  const make=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  const button=(parent,label,fn,cls='')=>{const b=make('button',cls,label);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;parent.append(b);return b};
  const safe=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const newIcon=window.P4FBoardIcons.render;
  iconize=newIcon;
  // Existing buttons are preserved; only their position and visual design change.
  const header=document.querySelector('header'),footer=document.querySelector('footer'),filebar=document.querySelector('.filebar'),tools=$('tools'),oldPalette=document.querySelector('.palettebar'),pagebar=document.querySelector('.pagebar');
  const rail=make('nav','studioRail');rail.setAttribute('aria-label','Smart Board tools');body.append(rail);
  const brand=make('div','studioRailBrand');brand.innerHTML=window.P4FBoardIcons.svg('board');rail.append(brand);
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
  const pageMore=button(v,'Page tools',()=>showMenu('Page tools',[['Duplicate page',()=>{snapshot();board.pages.splice(board.index+1,0,clone(p()));board.index++;change()}],['Delete page',async()=>{const source=board,page=p();if(board.pages.length>1&&await P4FBoardPopups.confirm({title:'Delete page?',message:'The selected page will be removed.',action:'Delete page'})&&board===source&&p()===page){snapshot();board.pages.splice(board.index,1);board.index=Math.max(0,board.index-1);change()}}]]));paths.more='M4 6h16M4 12h16M4 18h16';newIcon(pageMore,'more');
  move($('full'),v,'full');move($('close'),v,'close');
  // Preserve tool lookup and active states even after relocating each tool.
  tools.hidden=true;filebar.hidden=true;const toolButtons=rail.querySelectorAll('[data-tool]');const oldChoose=choose;
  choose=function(t){oldChoose(t);for(const b of toolButtons)b.classList.toggle('active',b.dataset.tool===t)};
  choose(tool);
  const collapse=button(body,'Hide left toolbar',()=>{const hidden=body.classList.toggle('studioRailHidden');collapse.setAttribute('aria-expanded',String(!hidden));collapse.title=hidden?'Show left toolbar':'Hide left toolbar';collapse.setAttribute('aria-label',collapse.title);setCollapse(hidden)},'studioCollapse');
  function setCollapse(hidden){collapse.innerHTML=window.P4FBoardIcons.svg(hidden?'next':'prev')}
  collapse.setAttribute('aria-expanded','true');setCollapse(false);
  // Compact identity strip, writing palette, and page/zoom controls.
  const colorField=$('color'),widthField=$('width'),bg=$('bg'),swatches=document.querySelector('.swatches');
  const presets=make('div','studioPresets'),dock=make('div','studioWritingDock'),row=make('div','studioInkRow'),pages=make('div','studioPagesRow');
  const statusBar=$('status');header.append(statusBar);
  footer.replaceChildren(dock,pages);dock.append(presets,row);pages.append(pagebar);
  for(const k of ['prev','next','add','zoomout','zoomin'])newIcon($(k),k);
  pagebar.classList.add('studioPageBar');footer.classList.add('studioCompactDock');

  // Non-modal, anchored colour and zoom panels keep every original input and event handler.
  let openPanel=null;
  function closePanel(focus=false){
    if(!openPanel)return;const previous=openPanel;openPanel=null;previous.panel.hidden=true;previous.trigger.setAttribute('aria-expanded','false');if(focus)previous.trigger.focus()
  }
  function positionPanel(){
    if(!openPanel)return;
    const {panel,trigger}=openPanel,anchor=trigger.getBoundingClientRect(),base=footer.getBoundingClientRect(),width=panel.offsetWidth;
    const left=Math.max(6,Math.min(window.innerWidth-width-6,anchor.left+anchor.width/2-width/2));panel.style.left=(left-base.left)+'px'
  }
  function togglePanel(record){
    if(openPanel===record){closePanel(true);return}
    closePanel();openPanel=record;record.trigger.setAttribute('aria-expanded','true');record.panel.hidden=false;positionPanel()
  }
  function popover(id,title,trigger){
    const panel=make('section','studioDockPopover'),head=make('div','studioDockPopoverHead'),heading=make('strong','',title),content=make('div','studioDockPopoverBody');
    panel.id=id;panel.hidden=true;panel.setAttribute('role','group');panel.setAttribute('aria-label',title);heading.id=id+'-heading';panel.setAttribute('aria-labelledby',heading.id);
    const close=button(head,'Close '+title,()=>closePanel(true),'studioDockClose');close.textContent='×';head.prepend(heading);panel.append(head,content);footer.append(panel);
    const record={panel,content,heading,trigger};trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',id);trigger.onclick=()=>togglePanel(record);return record
  }
  const paletteToggle=button(row,'Choose ink colour and width',()=>{},'studioDockTool');newIcon(paletteToggle,'palette');
  const palette=popover('studio-ink-palette','Ink palette',paletteToggle);
  const paletteTitle=palette.heading;
  swatches.classList.add('studioPaletteSwatches');palette.content.append(swatches);
  const paletteField=(label,control)=>{const l=make('label','studioPaletteField'),name=make('span','',label);l.append(name,control);palette.content.append(l);return l};
  paletteField('Custom colour',colorField);
  const widthGroup=make('div','studioStrokeWidth');widthGroup.append(widthField);paletteField('Thickness',widthGroup);
  paletteField('Board background',bg);
  const zoomToggle=button(pagebar,'Zoom options',()=>{},'studioZoomToggle');zoomToggle.textContent='100%';
  const zoomPopup=popover('studio-zoom-panel','Zoom',zoomToggle);zoomPopup.panel.classList.add('studioZoomPopover');
  const zoomControls=make('div','studioZoomControls');zoomControls.append($('zoomout'),$('reset'),$('zoomin'));zoomPopup.content.append(zoomControls);
  $('reset').setAttribute('aria-label','Reset zoom to 100%');$('reset').title='Reset zoom to 100%';
  const syncZoom=()=>{const text=$('reset').textContent||'100%';if(zoomToggle.textContent!==text)zoomToggle.textContent=text;zoomToggle.setAttribute('aria-label','Zoom '+text+' · open controls')};
  if(typeof MutationObserver==='function')new MutationObserver(syncZoom).observe($('reset'),{childList:true,characterData:true,subtree:true});syncZoom();
  document.addEventListener('pointerdown',e=>{if(openPanel&&!openPanel.panel.contains(e.target)&&!openPanel.trigger.contains(e.target)&&!presets.contains(e.target))closePanel()},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openPanel&&!document.querySelector('dialog[open]')){closePanel(true);e.preventDefault()}});
  if(typeof MutationObserver==='function')new MutationObserver(()=>{if(body.classList.contains('next-focus')||!document.documentElement.classList.contains('sb-authorized'))closePanel()}).observe(body,{attributes:true,attributeFilter:['class']});
  const objectBar=P4FBoardSelection.toolbar;footer.before(objectBar);
  for(const b of objectBar.querySelectorAll('button')){let key={'Smaller':'objSmaller','Larger':'objLarger','Rotate 15°':'objRotate','Size, colours & appearance':'objStyle','Layer order':'objLayer','Duplicate':'objCopy','Lock diagram':'objLock','Unlock diagram':'objUnlock','Delete diagram':'objTrash','Deselect':'deselect','Label diagram':'objLabel','Colour Indian states':'objMap','Edit mind map':'mindMap','3D view':'obj3D'}[b.title];newIcon(b,key||'more')}
  // Every user has two local writing presets, with explicit fallback switching.
  const presetKey='p4f-smart-board-stylus-v2';
  const defaults={thin:{color:'#2059c9',width:2.5},thick:{color:'#d93647',width:8},active:'thin',pressure:true,alternate:true,penOnly:false};
  let settings=clone(defaults);try{const data=JSON.parse(localStorage.getItem(presetKey)||'null');if(data){for(const k of ['thin','thick']){let v=data[k];if(v&&/^#[0-9a-f]{6}$/i.test(v.color)&&Number.isFinite(v.width))settings[k]={color:v.color,width:Math.max(1,Math.min(35,v.width))}}settings.active=data.active==='thick'?'thick':'thin';for(const k of ['pressure','alternate','penOnly'])if(typeof data[k]==='boolean')settings[k]=data[k]}}catch{}
  const persist=()=>{try{localStorage.setItem(presetKey,JSON.stringify(settings))}catch{}};
  const presetButtons={};
  for(const [key,label] of [['thin','Thin tip'],['thick','Thick tip']]){const b=button(presets,label,()=>{const same=settings.active===key&&tool==='pen';activate(key);if(same){if(openPanel!==palette)togglePanel(palette);else closePanel(true)}else if(openPanel===zoomPopup)closePanel()},'studioPreset');presetButtons[key]=b}
  const widthValue=make('span','studioWidthValue');widthField.step='.5';widthGroup.append(widthValue);
  function updatePresets(){
    for(const [k,b] of Object.entries(presetButtons)){let p=settings[k],label=k==='thin'?'Thin tip':'Thick tip';b.classList.toggle('active',settings.active===k);b.setAttribute('aria-pressed',String(settings.active===k));b.title=label+' · '+p.width+' px · tap again to edit';b.setAttribute('aria-label',label+', '+p.width+' pixels, '+p.color);b.innerHTML='<span class="presetNib" style="--ink:'+p.color+';--thick:'+Math.min(10,p.width)+'px">'+window.P4FBoardIcons.penTip(p.color,k==='thick')+'<i></i></span><span class="presetCaption"><strong>'+(k==='thin'?'Thin':'Thick')+'</strong><small>'+p.width+' px</small></span>'}
    colorField.value=settings[settings.active].color;widthField.value=settings[settings.active].width;widthValue.textContent=settings[settings.active].width+' px';paletteTitle.textContent=(settings.active==='thin'?'Thin tip':'Thick tip')+' colours';for(const b of swatches.children)b.setAttribute('aria-pressed',String(b.dataset.ink===settings[settings.active].color))
  }
  function activate(k){settings.active=k;if(tool!=='pen')choose('pen');updatePresets();persist()}
  function setColor(value){settings[settings.active].color=value;if(!['pen','highlight'].includes(tool))choose('pen');updatePresets();persist()}
  colorField.oninput=()=>setColor(colorField.value);widthField.oninput=()=>{settings[settings.active].width=Number(widthField.value);updatePresets();persist()};
  swatches.replaceChildren();for(const [label,value] of [['Black','#111827'],['White','#ffffff'],['Violet','#6d28d9'],['Blue','#2059c9'],['Red','#d93647'],['Orange','#ef8c24'],['Teal','#0d9488'],['Green','#16a34a'],['Pink','#db2777'],['Yellow','#f8ce39']]){const b=button(swatches,label+' ink',()=>{setColor(value);closePanel()},'studioInk');b.dataset.ink=value;b.style.background=value;b.textContent=''}
  updatePresets();
  const penSettings=make('dialog','studioDialog studioPenSettings');body.append(penSettings);
  paths.settings='M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2 2m8.8 8.8 2 2M18.4 5.6l-2 2M7.6 16.4l-2 2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z';
  const ps=button(palette.content,'Stylus settings',()=>{closePanel();openPenSettings()},'studioDockSettings');ps.innerHTML=window.P4FBoardIcons.svg('settings')+'<span>Stylus settings</span>';
  function openPenSettings(){
    penSettings.replaceChildren(P4FBoardPopups.header(penSettings,'Stylus and writing','studioDialogHead'));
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
  const canvasCenter=()=>({x:(c.clientWidth+(body.classList.contains('studioRailHidden')?0:Math.min(rail.clientWidth,c.clientWidth*.24)))/2,y:(c.clientHeight-document.querySelector('footer').offsetHeight)/2});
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
    if(tool==='text'){down(e);return}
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
    if(draft&&(draft.type==='pen'||draft.type==='highlight')){let events=e.getCoalescedEvents?.()||[];for(const ev of events.length?events:[e]){const q=coords(ev),last=draft.points.at(-1);if(!last||Math.hypot(q.x-last.x,q.y-last.y)*zoom>=.35||Math.abs((q.pressure||0)-(last.pressure||0))>.05)draft.points.push(q)}draw();return}
    movePointer(e)
  };
  function finish(e,aborted=false){const wasPinch=!!pinch;touches.delete(e.pointerId);if(wasPinch){if(touches.size<2)pinch=null;if(!touches.size){suppressTouch=false;activePointer=null;activeType=''}return}if(suppressTouch){if(!touches.size){suppressTouch=false;activePointer=null;activeType=''}return}if(e.pointerId!==activePointer)return;if(aborted)cancel(e);else up(e);activePointer=null;activeType=''}
  c.onpointerup=e=>finish(e);c.onpointercancel=e=>finish(e,true);c.addEventListener('lostpointercapture',e=>{if(activePointer===e.pointerId)finish(e,true)});
  const updateDock=()=>{body.style.setProperty('--studio-dock-height',footer.offsetHeight+'px');positionPanel()};
  if('ResizeObserver' in window)new ResizeObserver(updateDock).observe(footer);
  addEventListener('resize',updateDock);updateDock();
  // Tool icons that were added dynamically by file and object dialogs reuse the new palette.
  draw();
})();

