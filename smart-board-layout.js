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
  // Drag the glass handle vertically without accidentally opening/closing the rail.
  const core=window.P4FBoardDockCore,handleKey='p4f-board-toolbar-handle-v2';
  const railFrame=make('div','studioRailFrame');rail.before(railFrame);railFrame.append(rail);body.classList.add('studioRailHidden');rail.id='studio-teaching-rail';
  let handlePosition=.5,handleDrag=null,suppressHandleClick=false;
  try{const value=localStorage.getItem(handleKey);if(value!==null&&!isNaN(Number(value)))handlePosition=Math.max(0,Math.min(1,Number(value)))}catch{}
  const collapse=button(railFrame,'Show left toolbar',()=>{if(suppressHandleClick){suppressHandleClick=false;return}const hidden=body.classList.toggle('studioRailHidden');collapse.setAttribute('aria-expanded',String(!hidden));setCollapse(hidden);positionHandle()},'studioCollapse');
  function setCollapse(hidden){collapse.innerHTML=window.P4FBoardIcons.svg(hidden?'next':'prev');collapse.title=(hidden?'Show':'Hide')+' left toolbar · drag up or down';collapse.setAttribute('aria-label',collapse.title)}
  function handleInset(){const r=footer.getBoundingClientRect();return r.height&&r.top>0?Math.max(0,innerHeight-r.top+6):0}
  function frameHeight(){return Math.max(collapse.offsetHeight||54,body.classList.contains('studioRailHidden')?0:rail.offsetHeight)}
  function positionHandle(){rail.style.maxHeight=Math.max(54,innerHeight-handleInset()-16)+'px';const y=core.handleY(handlePosition,innerHeight,frameHeight(),handleInset());railFrame.style.top=y+'px';body.style.setProperty('--rail-drawer-top',Math.max(8,y-frameHeight()/2)+'px')}
  function moveHandle(y){handlePosition=core.handleFraction(y,innerHeight,frameHeight(),handleInset());positionHandle()}
  function saveHandle(){try{localStorage.setItem(handleKey,String(handlePosition))}catch{}}
  collapse.setAttribute('aria-controls',rail.id);collapse.setAttribute('aria-expanded','false');setCollapse(true);if('ResizeObserver' in window)new ResizeObserver(positionHandle).observe(rail);
  collapse.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button!==0)return;handleDrag={id:e.pointerId,start:e.clientY,offset:e.clientY-(railFrame.getBoundingClientRect().top+railFrame.offsetHeight/2),moved:false};collapse.setPointerCapture?.(e.pointerId)};
  collapse.onpointermove=e=>{if(handleDrag?.id!==e.pointerId)return;if(!handleDrag.moved&&Math.abs(e.clientY-handleDrag.start)<6)return;handleDrag.moved=true;collapse.classList.add('sb-handle-dragging');moveHandle(e.clientY-handleDrag.offset)};
  function finishHandle(e){if(handleDrag?.id!==e.pointerId)return;if(handleDrag.moved){suppressHandleClick=true;saveHandle();setTimeout(()=>suppressHandleClick=false,350)}handleDrag=null;collapse.classList.remove('sb-handle-dragging')}
  collapse.onpointerup=finishHandle;collapse.onpointercancel=finishHandle;collapse.addEventListener('lostpointercapture',finishHandle);
  collapse.onkeydown=e=>{if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;e.preventDefault();const r=railFrame.getBoundingClientRect();moveHandle(r.top+r.height/2+(e.key==='ArrowUp'?-24:24));saveHandle()};
  addEventListener('resize',positionHandle);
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
    if(!openPanel)return;const previous=openPanel;openPanel=null;previous.panel.hidden=true;previous.trigger.setAttribute('aria-expanded','false');if(focus)previous.trigger.focus();if(previous.panel.id==='studio-ink-palette')updatePresets()
  }
  function positionPanel(){
    if(!openPanel)return;
    const {panel,trigger}=openPanel,anchor=trigger.getBoundingClientRect(),base=footer.getBoundingClientRect(),width=panel.offsetWidth;
    const strip=footer.querySelector('.sb-dock-strip');if(strip){const bounds=strip.getBoundingClientRect();if(anchor.right<=bounds.left||anchor.left>=bounds.right){closePanel();return}}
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
  // Separate controls: board background is independent of either stylus tip.
  const paper=window.P4FBoardBackground,backgroundColors=paper.colors;
  const bgToggle=button(row,'Board background',()=>{},'studioDockTool studioBackgroundToggle');
  const bgSwatch=make('span','studioBgSwatch'),bgCaption=make('span','studioDockCaption','Board');bgToggle.replaceChildren(bgSwatch,bgCaption);
  const background=popover('studio-background-panel','Board background',bgToggle),bgGrid=make('div','studioBackgroundGrid'),patternGrid=make('div','studioBackgroundGrid studioPatternGrid');
  background.content.append(make('strong','sb-paper-label','Colour'),bgGrid,make('strong','sb-paper-label','Pattern'),patternGrid,bg);bg.hidden=true;const openBackground=bgToggle.onclick;bgToggle.onclick=()=>{syncBackground();openBackground()};
  for(const [name,color] of Object.entries(backgroundColors)){
    const b=button(bgGrid,name+' background',()=>setBackground(name),'studioBgChoice');b.dataset.background=name;
    const sample=make('span','studioBgSample');sample.style.backgroundColor=color;b.replaceChildren(sample,make('span','',name))
  }
  for(const name of paper.patterns){const b=button(patternGrid,name+' pattern',()=>setPattern(name),'studioBgChoice');b.dataset.paperPattern=name;const sample=make('span','studioBgSample');sample.dataset.pattern=name;b.replaceChildren(sample,make('span','',name==='Graph'?'Graph paper':name))}
  const imageTools=make('div','sb-background-image'),upload=make('input'),scope=make('select'),imageStatus=make('small');upload.type='file';upload.accept='image/png,image/jpeg,image/webp,image/gif';upload.setAttribute('aria-label','Custom background image');for(const [value,label] of [['first','First page only'],['all','All pages']]){const opt=make('option','',label);opt.value=value;scope.append(opt)}scope.setAttribute('aria-label','Apply image to');const uploadBtn=button(imageTools,'Choose image',()=>upload.click());upload.hidden=true;const remove=button(imageTools,'Remove image',()=>{if(!board.backgroundImage)return;snapshot();delete board.backgroundImage;delete board.backgroundImageScope;change();syncBackground()});imageTools.append(scope,upload,imageStatus);background.content.append(make('strong','sb-paper-label','Custom image'),imageTools);
  scope.onchange=()=>{if(board.backgroundImage){snapshot();board.backgroundImageScope=scope.value;change();syncBackground()}};
  upload.onchange=async()=>{const f=upload.files[0],source=board;upload.value='';if(!f)return;if(f.size>15e6){imageStatus.textContent='Choose an image under 15 MB';return}const url=URL.createObjectURL(f);try{const im=new Image();im.src=url;await im.decode();if(board!==source)return;const bitmap=document.createElement('canvas'),scale=Math.min(1,1440/Math.max(im.width,im.height));bitmap.width=Math.max(1,Math.round(im.width*scale));bitmap.height=Math.max(1,Math.round(im.height*scale));const g=bitmap.getContext('2d');g.fillStyle=paper.resolve(p()).color;g.fillRect(0,0,bitmap.width,bitmap.height);g.drawImage(im,0,0,bitmap.width,bitmap.height);const src=bitmap.toDataURL('image/jpeg',.78);window.P4FBoardInk?.flush();snapshot();board.backgroundImage=src;board.backgroundImageScope=scope.value;change();syncBackground()}catch{imageStatus.textContent='Image could not be opened'}finally{URL.revokeObjectURL(url)}};
  function setBackground(name){const page=p();if(!page||!Object.hasOwn(backgroundColors,name))return;const old=paper.resolve(page);if(old.name!==name){window.P4FBoardInk?.flush();snapshot();page.bg=name;page.pattern=old.pattern;const dark=['Black','Green','Slate','Violet'].includes(name),wasDark=['Black','Green','Slate','Violet'].includes(old.name);if(dark!==wasDark){const prior=wasDark?{thin:'#ffffff',thick:'#ffff00'}:{thin:'#251b38',thick:'#6d28d9'},next=dark?{thin:'#ffffff',thick:'#ffff00'}:{thin:'#251b38',thick:'#6d28d9'};for(const k of ['thin','thick'])if(settings[k].color===prior[k])settings[k].color=next[k];updatePresets();persist()}change()}syncBackground()}
  function setPattern(name){const page=p(),old=paper.resolve(page);if(!paper.patterns.includes(name)||old.pattern===name)return;window.P4FBoardInk?.flush();snapshot();page.bg=old.name;page.pattern=name;change();syncBackground()}
  bg.onchange=()=>setBackground(bg.value);
  function syncBackground(){const {name,color,pattern}=paper.resolve(p());bg.value=name;bgSwatch.dataset.pattern=pattern;bgSwatch.style.backgroundColor=color;bgToggle.title='Board background · '+name+' · '+pattern;bgToggle.setAttribute('aria-label',bgToggle.title);for(const b of bgGrid.children){const selected=b.dataset.background===name;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))}for(const b of patternGrid.children){const selected=b.dataset.paperPattern===pattern;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));b.children[0].style.backgroundColor=color}if(board.backgroundImage){scope.value=board.backgroundImageScope||'first';imageStatus.textContent=scope.value==='all'?'Image on all pages':'Image on first page'}else imageStatus.textContent='No custom image';remove.disabled=!board.backgroundImage}
  // One shared palette panel, opened by the explicitly labelled Thin/Thick colour buttons.
  const paletteAnchor=make('button'),palette=popover('studio-ink-palette','Ink palette',paletteAnchor),paletteTitle=palette.heading;
  swatches.classList.add('studioPaletteSwatches');palette.content.append(swatches);
  const paletteField=(label,control)=>{const l=make('label','studioPaletteField'),name=make('span','',label);l.append(name,control);palette.content.append(l);return l};
  paletteField('Custom colour',colorField);
  const widthGroup=make('div','studioStrokeWidth');widthGroup.append(widthField);paletteField('Thickness',widthGroup);
  const zoomToggle=button(pagebar,'Zoom options',()=>{},'studioZoomToggle');const zoomIcon=make('span','studioZoomIcon'),zoomCaption=make('span','','100%');zoomIcon.innerHTML=window.P4FBoardIcons.svg('zoomin');zoomToggle.replaceChildren(zoomIcon,zoomCaption);
  const zoomPopup=popover('studio-zoom-panel','Zoom',zoomToggle);zoomPopup.panel.classList.add('studioZoomPopover');
  const zoomControls=make('div','studioZoomControls');zoomControls.append($('zoomout'),$('reset'),$('zoomin'));zoomPopup.content.append(zoomControls);const zoomRange=make('input','studioZoomRange');zoomRange.type='range';zoomRange.min=25;zoomRange.max=600;zoomRange.step=5;zoomRange.value=100;zoomRange.setAttribute('aria-label','Board zoom percentage');zoomRange.oninput=()=>{const q=canvasCenter();zoomAt(Number(zoomRange.value)/100,q.x,q.y)};zoomPopup.content.append(zoomRange);
  const pageIndicator=$('page'),previewToggle=button(pagebar,'Page preview and navigation',()=>{},'studioPagePreview');
  pagebar.insertBefore(previewToggle,pageIndicator);previewToggle.replaceChildren(pageIndicator,make('span','studioDockCaption','Pages'));
  const pagesPanel=popover('studio-page-panel','Pages',previewToggle);pagesPanel.panel.classList.add('studioPagePanel');
  const pageList=make('div','studioPageList');pagesPanel.content.append(pageList);
  // Miniature of each page, drawn independently of the live teaching canvas.
  function thumbnail(page){
    const thumb=make('canvas','studioPageThumb');thumb.width=144;thumb.height=88;const g=thumb.getContext('2d');if(!g)return thumb;
    const items=(page.items||[]).filter(i=>i.points?.length&&!(page.hiddenLayers||[]).includes(i.layer||(i.type==='image'?'diagrams':i.type==='text'?'text':'ink')));
    let x0=0,y0=0,x1=Math.max(1,c.clientWidth),y1=Math.max(1,c.clientHeight);
    for(const i of items){for(const q of i.points){if(!Number.isFinite(q.x)||!Number.isFinite(q.y))continue;x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x);y1=Math.max(y1,q.y)}const a=i.points[0];if(i.type==='image'){x1=Math.max(x1,a.x+(i.w||0));y1=Math.max(y1,a.y+(i.h||0))}}
    const scale=Math.min((thumb.width-6)/Math.max(1,x1-x0),(thumb.height-6)/Math.max(1,y1-y0)),dx=(thumb.width-(x1-x0)*scale)/2-x0*scale,dy=(thumb.height-(y1-y0)*scale)/2-y0*scale;
    const paperState=paper.resolve(page);g.fillStyle=paperState.color;g.fillRect(0,0,thumb.width,thumb.height);const src=paper.imageFor(board,page),im=src&&images.get(src);if(im?.complete&&im.naturalWidth){const f=Math.max(thumb.width/im.naturalWidth,thumb.height/im.naturalHeight);g.drawImage(im,(thumb.width-im.naturalWidth*f)/2,(thumb.height-im.naturalHeight*f)/2,im.naturalWidth*f,im.naturalHeight*f)}g.save();g.translate(dx,dy);g.scale(scale,scale);if(scale*24>=3)paper.paintPattern(g,paperState,x0,y0,x1,y1);
    for(const i of items){const a=i.points[0],b=i.points.at(-1);if(!a||!b||![a.x,a.y,b.x,b.y].every(Number.isFinite))continue;
      g.save();g.strokeStyle=g.fillStyle=i.color||'#583196';g.lineWidth=Math.max(.65/scale,Number(i.width)||2);g.lineCap=g.lineJoin='round';g.globalAlpha=i.type==='highlight'?.3:1;g.beginPath();
      if(i.type==='text'){g.font=Math.max(18,(i.width||4)*5)+'px system-ui';g.fillText(String(i.text||'').slice(0,160),a.x,a.y)}
      else if(i.type==='image'){const im=images.get(i.src);if(im?.complete&&im.naturalWidth){g.drawImage(im,a.x,a.y,i.w||40,i.h||40)}else{g.globalAlpha=.22;g.fillRect(a.x,a.y,i.w||40,i.h||40)}}
      else if(i.type==='rect')g.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y);
      else if(i.type==='ellipse'){g.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2);g.stroke()}
      else{g.moveTo(a.x,a.y);for(const q of i.points)if(Number.isFinite(q.x)&&Number.isFinite(q.y))g.lineTo(q.x,q.y);if(i.points.length===1)g.lineTo(a.x+.1,a.y);g.stroke()}
      g.restore()
    }
    g.restore();return thumb
  }
  let pagePreviewObserver=null;
  function renderPagePreview(){
    pagePreviewObserver?.disconnect();pageList.replaceChildren();
    if('IntersectionObserver' in window)pagePreviewObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const b=entry.target,i=Number(b.dataset.page);if(board.pages[i])b.querySelector('.studioPageThumbHolder').replaceChildren(thumbnail(board.pages[i]));pagePreviewObserver.unobserve(b)}},{root:pagesPanel.panel});
    for(const [index,page] of board.pages.entries()){
      const b=button(pageList,'Open '+(page.title||'Page '+(index+1)),()=>{board.index=index;change();syncBackground();closePanel(true)},'studioPageChoice');b.dataset.page=String(index);b.classList.toggle('active',index===board.index);b.setAttribute('aria-current',index===board.index?'page':'false');
      const holder=make('span','studioPageThumbHolder'),caption=make('span','studioPageTitle',page.title||'Page '+(index+1));b.replaceChildren(holder,caption);if(pagePreviewObserver)pagePreviewObserver.observe(b);else holder.append(thumbnail(page))
    }
  }
  const openPagePreview=previewToggle.onclick;previewToggle.onclick=()=>{if(pagesPanel.panel.hidden)renderPagePreview();openPagePreview()};
  $('reset').setAttribute('aria-label','Reset zoom to 100%');$('reset').title='Reset zoom to 100%';
  const syncZoom=()=>{const text=$('reset').textContent||'100%';if(zoomCaption.textContent!==text)zoomCaption.textContent=text;zoomRange.value=String(Math.round(zoom*100));zoomToggle.setAttribute('aria-label','Zoom '+text+' · open controls')};
  if(typeof MutationObserver==='function')new MutationObserver(syncZoom).observe($('reset'),{childList:true,characterData:true,subtree:true});syncZoom();
  document.addEventListener('pointerdown',e=>{if(openPanel&&!openPanel.panel.contains(e.target)&&!openPanel.trigger.contains(e.target)&&!presets.contains(e.target))closePanel()},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openPanel&&!document.querySelector('dialog[open]')){closePanel(true);e.preventDefault()}});
  if(typeof MutationObserver==='function')new MutationObserver(()=>{if(body.classList.contains('next-focus')||!document.documentElement.classList.contains('sb-authorized'))closePanel()}).observe(body,{attributes:true,attributeFilter:['class']});
  const objectBar=P4FBoardSelection.toolbar;footer.before(objectBar);
  for(const b of objectBar.querySelectorAll('button')){let key={'Smaller':'objSmaller','Larger':'objLarger','Rotate 15°':'objRotate','Size, colours & appearance':'objStyle','Layer order':'objLayer','Duplicate':'objCopy','Lock diagram':'objLock','Unlock diagram':'objUnlock','Delete diagram':'objTrash','Deselect':'deselect','Label diagram':'objLabel','Colour Indian states':'objMap','Edit mind map':'mindMap','3D view':'obj3D'}[b.title];newIcon(b,key||'more')}
  // Every user has two local writing presets, with explicit fallback switching.
  const presetKey='p4f-smart-board-stylus-v3',legacyPresetKey='p4f-smart-board-stylus-v2';
  const defaults={thin:{color:'#ffffff',width:2.5},thick:{color:'#ffff00',width:8},active:'thin',pressure:true,alternate:true,penOnly:false};
  let settings=clone(defaults);try{const stored=localStorage.getItem(presetKey),legacy=!stored;const data=JSON.parse(stored||localStorage.getItem(legacyPresetKey)||'null');if(data){for(const k of ['thin','thick']){let v=data[k];if(v&&/^#[0-9a-f]{6}$/i.test(v.color)&&Number.isFinite(v.width))settings[k]={color:legacy&&v.color.toLowerCase()===(k==='thin'?'#2059c9':'#d93647')?defaults[k].color:v.color,width:Math.max(1,Math.min(35,v.width))}}settings.active=data.active==='thick'?'thick':'thin';for(const k of ['pressure','alternate','penOnly'])if(typeof data[k]==='boolean')settings[k]=data[k]}}catch{}
  const persist=()=>{try{localStorage.setItem(presetKey,JSON.stringify(settings))}catch{}};
  const presetButtons={},tipColors={};let paletteTip='thin';
  for(const [key,label] of [['thin','Thin tip'],['thick','Thick tip']]){
    const group=make('div','studioTipControl');group.dataset.tip=key;presets.append(group);
    const b=button(group,label,()=>{closePanel();activate(key)},'studioPreset');presetButtons[key]=b;
    const colour=button(group,label+' colour and thickness',()=>{if(openPanel===palette&&palette.trigger===colour){closePanel(true);return}closePanel();paletteTip=key;palette.trigger=colour;togglePanel(palette);updatePresets()},'studioTipColor');
    colour.setAttribute('aria-controls',palette.panel.id);colour.setAttribute('aria-expanded','false');const dot=make('span','studioTipColorDot');colour.replaceChildren(dot);tipColors[key]={button:colour,dot}
  }
  const widthValue=make('span','studioWidthValue');widthField.step='.5';widthGroup.append(widthValue);
  function updatePresets(){
    for(const [k,b] of Object.entries(presetButtons)){let p=settings[k],label=k==='thin'?'Thin tip':'Thick tip';b.classList.toggle('active',settings.active===k&&['pen','highlight'].includes(tool));b.setAttribute('aria-pressed',String(settings.active===k&&['pen','highlight'].includes(tool)));b.title=label+' · '+p.width+' px';b.setAttribute('aria-label',label+', '+p.width+' pixels, '+p.color);b.innerHTML='<span class="presetNib" style="--ink:'+p.color+';--thick:'+Math.min(10,p.width)+'px">'+window.P4FBoardIcons.penTip(p.color,k==='thick')+'</span><span class="presetCaption"><strong>'+(k==='thin'?'Thin':'Thick')+'</strong><small>'+p.width+' px</small></span>';tipColors[k].dot.style.backgroundColor=p.color;tipColors[k].button.title=label+' colour and thickness';tipColors[k].button.setAttribute('aria-label',label+' colour and thickness, '+p.color)}
    const editing=openPanel===palette?paletteTip:settings.active,tip=settings[editing];colorField.value=tip.color;widthField.value=tip.width;widthValue.textContent=tip.width+' px';paletteTitle.textContent=(editing==='thin'?'Thin tip':'Thick tip')+' colours';for(const b of swatches.children)b.setAttribute('aria-pressed',String(b.dataset.ink===tip.color))
  }
  function activate(k){settings.active=k;if(tool!=='pen')choose('pen');updatePresets();persist()}
  function setColor(value){const k=openPanel===palette?paletteTip:settings.active;settings[k].color=value;updatePresets();persist()}
  colorField.oninput=()=>setColor(colorField.value);widthField.oninput=()=>{settings[openPanel===palette?paletteTip:settings.active].width=Number(widthField.value);updatePresets();persist()};
  swatches.replaceChildren();for(const [label,value] of [['Black','#111827'],['White','#ffffff'],['Violet','#6d28d9'],['Blue','#2059c9'],['Red','#d93647'],['Orange','#ef8c24'],['Teal','#0d9488'],['Green','#16a34a'],['Pink','#db2777'],['Yellow','#ffff00']]){const b=button(swatches,label+' ink',()=>{setColor(value);closePanel()},'studioInk');b.dataset.ink=value;b.style.background=value;b.textContent=''}
  updatePresets();syncBackground();persist();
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
    if(typeof setBoardRenderMode==='function'){const group=make('label','penSettingsRow');group.append(make('strong','','Canvas performance'));const mode=make('select');mode.setAttribute('aria-label','Canvas performance');for(const [value,text] of [['auto','Auto (recommended)'],['fast','Maximum speed (IFP)'],['detail','High display detail']]){const opt=make('option','',text);opt.value=value;mode.append(opt)}mode.value=boardRenderMode;mode.onchange=()=>setBoardRenderMode(mode.value);group.append(mode);penSettings.append(group)}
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
    else if(i.inkRender==='direct'){ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);for(let j=1;j<ps.length;j++)ctx.lineTo(ps[j].x,ps[j].y);ctx.stroke()}
    else{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);for(let j=1;j<ps.length-1;j++){const a=ps[j],b=ps[j+1];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)}ctx.lineTo(ps.at(-1).x,ps.at(-1).y);ctx.stroke()}ctx.restore()
  };
  const down=c.onpointerdown,movePointer=c.onpointermove,up=c.onpointerup,cancel=c.onpointercancel;let activePointer=null,activeType='',pinch=null,touches=new Map(),suppressTouch=false;
  const isWriting=()=>tool==='pen'||tool==='highlight';
  function zoomAt(next,x,y){next=Math.max(.25,Math.min(6,next));let bx=(x-ox)/zoom,by=(y-oy)/zoom;zoom=next;ox=x-bx*next;oy=y-by*next;draw()}
  const canvasCenter=()=>({x:(c.clientWidth+(body.classList.contains('studioRailHidden')?0:Math.min(rail.clientWidth,c.clientWidth*.24)))/2,y:(c.clientHeight-document.querySelector('footer').offsetHeight)/2});
  $('zoomin').onclick=()=>{let q=canvasCenter();zoomAt(zoom*1.2,q.x,q.y)};
  $('zoomout').onclick=()=>{let q=canvasCenter();zoomAt(zoom/1.2,q.x,q.y)};
  $('reset').onclick=()=>{zoom=1;ox=0;oy=0;draw()};
  c.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey&&tool!=='pan'&&openPanel!==zoomPopup)return;e.preventDefault();zoomAt(zoom*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)},{passive:false});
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
    if(writing&&draft){draft.points[0]=coords(e);draft.pressureStroke=settings.pressure&&e.pointerType==='pen'&&draft.type==='pen';if(!window.P4FBoardInk?.isStarting?.())draw()}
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
  function syncDock(){syncBackground();const i=board.index,n=board.pages.length;$('prev').disabled=i<=0;$('next').disabled=i>=n-1;previewToggle.setAttribute('aria-label','Page '+(i+1)+' of '+n+' · open preview');for(const [k,b] of Object.entries(presetButtons)){const active=settings.active===k&&['pen','highlight'].includes(tool);b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}}
  window.P4FBoardDock={popover,closePanel,togglePanel,positionPanel,syncDock,get pagebar(){return pagebar},get writingDock(){return dock},get presets(){return presets}};
  const updateDock=()=>{body.style.setProperty('--studio-dock-height',footer.offsetHeight+'px');positionPanel();positionHandle()};
  if('ResizeObserver' in window)new ResizeObserver(updateDock).observe(footer);
  addEventListener('resize',updateDock);updateDock();
  // Tool icons that were added dynamically by file and object dialogs reuse the new palette.
  draw();
})();



