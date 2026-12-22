/* Smart Board selection and object editing. Model transforms persist in editable boards. */
(() => {
  'use strict';
  let selected=null,gesture=null;
  const valid=()=>selected&&tool==='select'&&p().items.includes(selected)&&selected.type==='image';
  const angle=i=>Number.isFinite(i.rotation)?i.rotation:0;
  const size=i=>({w:Math.max(1,Number(i.w)||1),h:Math.max(1,Number(i.h)||1)});
  const center=i=>({x:i.points[0].x+i.w/2,y:i.points[0].y+i.h/2});
  const bounds=document.createElement('div');bounds.className='sb-select-box';bounds.hidden=true;
  const toolbar=document.createElement('div');toolbar.className='sb-object-bar';toolbar.hidden=true;toolbar.setAttribute('aria-label','Selected diagram controls');
  const panel=document.createElement('dialog');panel.className='sb-object-panel';
  document.body.append(bounds,toolbar,panel);
  const make=(text,fn,container,iconKey)=>{let b=document.createElement('button');b.type='button';b.textContent=text;b.title=text;b.setAttribute('aria-label',text);b.onclick=fn;if(iconKey)iconize(b,iconKey);container.append(b);return b};
  Object.assign(paths,{objSmaller:'M5 5h14v14H5z M8 12h8',objLarger:'M5 5h14v14H5z M8 12h8m-4-4v8',objRotate:'M5 11a7 7 0 1 1 2 6M5 4v7h7',objCopy:'M8 8h13v13H8zM3 16V3h13',objLock:'M6 10h12v11H6zM9 10V7a3 3 0 0 1 6 0v3',objUnlock:'M6 10h12v11H6zM9 10V7a3 3 0 0 1 6 0',objLayer:'M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',objStyle:'M12 3L3 16a7 7 0 0 0 14 0z M19 4v8m-4-4h8',objTrash:paths.clear});
  const mutate=fn=>{if(!valid())return;snapshot();fn(selected);change()};
  const unlocked=fn=>()=>{if(valid()&&!selected.locked)mutate(fn)};
  const resizeItem=(i,w,h)=>{let m=center(i);i.w=Math.max(16,Math.min(4000,w));i.h=Math.max(16,Math.min(4000,h));i.points[0]={x:m.x-i.w/2,y:m.y-i.h/2}};
  const scale=f=>unlocked(i=>resizeItem(i,i.w*f,i.h*f));
  const lockBtn=()=>{if(valid())mutate(i=>i.locked=!i.locked)};
  const smaller=make('Smaller',scale(.85),toolbar,'objSmaller');
  const larger=make('Larger',scale(1.18),toolbar,'objLarger');
  const rotate=make('Rotate 15°',unlocked(i=>i.rotation=(angle(i)+15)%360),toolbar,'objRotate');
  const style=make('Size, colours & appearance',openPanel,toolbar,'objStyle');
  const layers=make('Layer order',()=>{if(valid()&&!selected.locked)showMenu('Layer order',[['Bring to front',()=>moveLayer(true)],['Send to back',()=>moveLayer(false)]])},toolbar,'objLayer');
  const copy=make('Duplicate',()=>mutate(i=>{const q=clone(i);q.locked=false;q.points.forEach(a=>{a.x+=20;a.y+=20});p().items.push(q);selected=q}),toolbar,'objCopy');
  const lock=make('Lock diagram',lockBtn,toolbar,'objLock');
  const erase=make('Delete diagram',unlocked(i=>{p().items.splice(p().items.indexOf(i),1);selected=null}),toolbar,'objTrash');
  make('Deselect',()=>{selected=null;draw()},toolbar,'close');
  function moveLayer(front){mutate(i=>{if(i.locked)return;const a=p().items;a.splice(a.indexOf(i),1);front?a.push(i):a.unshift(i)})}
  let degrees=0;
  function refresh(){
    const ok=valid();bounds.hidden=toolbar.hidden=!ok;
    if(!ok){selected=null;return}
    const i=selected,{w,h}=size(i),m=center(i),rect=c.getBoundingClientRect();
    bounds.style.width=w*zoom+'px';bounds.style.height=h*zoom+'px';
    bounds.style.left=rect.left+ox+(m.x-w/2)*zoom+'px';bounds.style.top=rect.top+oy+(m.y-h/2)*zoom+'px';bounds.style.transform='rotate('+angle(i)+'deg)';
    bounds.classList.toggle('locked',!!i.locked);
    [smaller,larger,rotate,style,layers,erase].forEach(b=>b.disabled=!!i.locked);
    const lbl=i.locked?'Unlock diagram':'Lock diagram';if(lock.title!==lbl){lock.title=lbl;lock.textContent=lbl;iconize(lock,i.locked?'objUnlock':'objLock')}
    if(document.body.classList.contains('sb-studio-layout')){toolbar.style.left='';toolbar.style.top='';return}
    const top=document.querySelector('header').getBoundingClientRect().bottom+5,bot=document.querySelector('footer').getBoundingClientRect().top;
    const bw=toolbar.offsetWidth,bh=toolbar.offsetHeight;
    let x=rect.left+ox+m.x*zoom-bw/2,y=rect.top+oy+(m.y+h/2)*zoom+12;
    if(y+bh>bot-4)y=rect.top+oy+(m.y-h/2)*zoom-bh-20;
    toolbar.style.left=Math.max(5,Math.min(innerWidth-bw-5,x))+'px';
    toolbar.style.top=Math.max(top,Math.min(bot-bh-4,y))+'px';
  }
  const oldDraw=draw;draw=function(){oldDraw();refresh()};
  const oldChoose=choose;choose=function(t){oldChoose(t);if(t!=='select')selected=null;refresh()};
  const oldLoad=load;load=function(b){selected=null;gesture=null;oldLoad(b)};
  const oldPaint=paint,tinted=new Map();
  function graphic(i,im){
    if(!i.tint)return im;const k=i.src+'\n'+i.tint;if(tinted.has(k))return tinted.get(k);
    const cc=document.createElement('canvas');const f=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight));cc.width=Math.max(1,Math.round(im.naturalWidth*f));cc.height=Math.max(1,Math.round(im.naturalHeight*f));
    const x=cc.getContext('2d');x.drawImage(im,0,0,cc.width,cc.height);x.globalCompositeOperation='source-atop';x.globalAlpha=.7;x.fillStyle=i.tint;x.fillRect(0,0,cc.width,cc.height);
    if(tinted.size>=24)tinted.delete(tinted.keys().next().value);tinted.set(k,cc);return cc
  }
  paint=function(i){
    if(i.type!=='image')return oldPaint(i);
    let im=images.get(i.src);if(!im){im=new Image();images.set(i.src,im);im.onload=()=>draw();im.src=i.src}
    if(!im.complete||!im.naturalWidth||!i.points.length||!Number.isFinite(i.w)||!Number.isFinite(i.h)||i.w<=0||i.h<=0)return;
    const m=center(i);ctx.save();ctx.translate(m.x,m.y);ctx.rotate(angle(i)*Math.PI/180);ctx.scale(i.flipX?-1:1,i.flipY?-1:1);ctx.globalAlpha=Math.max(0,Math.min(1,i.opacity??1));ctx.drawImage(graphic(i,im),-i.w/2,-i.h/2,i.w,i.h);ctx.restore()
  };
  const oldHit=hit;
  hit=function(q){
    const items=p().items;for(let n=items.length-1;n>=0;n--){const i=items[n];if(i.type==='image'){const m=center(i),r=-angle(i)*Math.PI/180,dx=q.x-m.x,dy=q.y-m.y,x=dx*Math.cos(r)-dy*Math.sin(r),y=dx*Math.sin(r)+dy*Math.cos(r);if(Math.abs(x)<=i.w/2+8/zoom&&Math.abs(y)<=i.h/2+8/zoom)return n}
      else{let xs=i.points.map(a=>a.x),ys=i.points.map(a=>a.y),m=12+i.width;if(q.x>=Math.min(...xs)-m&&q.x<=Math.max(...xs)+m&&q.y>=Math.min(...ys)-m&&q.y<=Math.max(...ys)+m)return n}}
    return -1
  };
  const originalDown=c.onpointerdown;
  c.onpointerdown=e=>{
    if(drag||draft||gesture)return;
    if(tool==='select'||tool==='erase'){const n=hit(point(e)),i=p().items[n];if(tool==='select'){selected=i?.type==='image'?i:null;refresh()}if(i?.locked){if(tool==='erase')status('Unlock diagram before deleting');return}if(n<0)return}
    originalDown(e)
  };
  const originalInsert=insertShape;
  insertShape=function(k){originalInsert(k);selected=p().items.at(-1);selected.diagramName=k;selected.originalSrc=selected.src;const w=Math.min(280,c.clientWidth*.60)/zoom;resizeItem(selected,w,w*.60);selected.points[0]={x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-w*.30};window.P4FBoardStudio?.prepare(selected,k);change()};
  $('file').onchange=()=>{
    const f=$('file').files[0];$('file').value='';if(!f)return;if(f.size>5e6)return status('Choose an image under 5 MB');
    const sourceBoard=board,sourcePage=p(),r=new FileReader();
    r.onerror=()=>status('Image could not be read');
    r.onload=()=>{let im=new Image();im.onerror=()=>status('Image could not be opened');im.onload=()=>{if(board!==sourceBoard||p()!==sourcePage)return status('Open the same page to import');snapshot();let w=Math.min(350,c.clientWidth*.65)/zoom,h=w*im.naturalHeight/im.naturalWidth;if(h>c.clientHeight*.55/zoom){h=c.clientHeight*.55/zoom;w=h*im.naturalWidth/im.naturalHeight}selected={type:'image',points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-h/2}],src:r.result,diagramName:f.name,w,h,color:'#000',width:1};p().items.push(selected);choose('select');change()};im.src=r.result};r.readAsDataURL(f)
  };
  // Corner handles resize proportionally from the centre. Rotation handle uses board coordinates.
  for(const [k,label] of [['nw','Resize top left'],['ne','Resize top right'],['sw','Resize bottom left'],['se','Resize bottom right'],['rot','Rotate diagram']]){
    const h=document.createElement('button');h.type='button';h.className='sb-handle '+k;h.title=label;h.setAttribute('aria-label',label);if(k==='rot')h.innerHTML=window.P4FBoardIcons.svg('objRotate');bounds.append(h);
    h.onpointerdown=e=>{if(!valid()||selected.locked)return;e.preventDefault();e.stopPropagation();h.setPointerCapture(e.pointerId);snapshot();const i=selected,m=center(i),q=point(e);gesture={i,m,w:i.w,h:i.h,dist:Math.max(1,Math.hypot(q.x-m.x,q.y-m.y)),rotation:angle(i),theta:Math.atan2(q.y-m.y,q.x-m.x),k}};
    h.onpointermove=e=>{if(!gesture||gesture.i!==selected)return;const g=gesture,q=point(e);if(k==='rot'){g.i.rotation=(g.rotation+(Math.atan2(q.y-g.m.y,q.x-g.m.x)-g.theta)*180/Math.PI+360)%360}else{const scale=Math.hypot(q.x-g.m.x,q.y-g.m.y)/g.dist;resizeItem(g.i,g.w*scale,g.h*scale)}draw()};
    h.onpointerup=h.onpointercancel=()=>{if(gesture){gesture=null;change()}};
  }
  function field(container,label,type,value,attributes={}){const l=document.createElement('label');l.textContent=label;const x=document.createElement('input');x.type=type;x.value=value;Object.assign(x,attributes);l.append(x);container.append(l);return x}
  function openPanel(){if(!valid()||selected.locked)return;const i=selected;
    panel.replaceChildren();const title=document.createElement('h3');title.textContent=i.diagramName||'Image properties';panel.append(title);
    const fields=document.createElement('div');fields.className='sb-object-fields';panel.append(fields);
    const w=field(fields,'Width','number',Math.round(i.w),{min:16,max:4000}),h=field(fields,'Height','number',Math.round(i.h),{min:16,max:4000});
    const ratio=i.w/i.h;const keep=field(fields,'Keep proportions','checkbox','');keep.checked=true;
    w.oninput=()=>{if(keep.checked&&w.valueAsNumber>0)h.value=Math.round(w.valueAsNumber/ratio)};
    h.oninput=()=>{if(keep.checked&&h.valueAsNumber>0)w.value=Math.round(h.valueAsNumber*ratio)};
    const rot=field(fields,'Rotation (°)','number',Math.round(angle(i)),{min:-360,max:360});
    const op=field(fields,'Opacity (%)','range',Math.round((i.opacity??1)*100),{min:0,max:100});
    const tint=field(fields,'Image tint','color',i.tint||'#7b40c8');
    const useTint=field(fields,'Enable tint','checkbox','');useTint.checked=!!i.tint;
    const flipX=field(fields,'Flip horizontally','checkbox','');flipX.checked=!!i.flipX;
    const flipY=field(fields,'Flip vertically','checkbox','');flipY.checked=!!i.flipY;
    // Native library diagrams can recolour each original SVG fill/stroke independently.
    const colorEdits=new Map(),origin=i.originalSrc||((i.src||'').startsWith('data:image/svg+xml;charset=utf-8,')?i.src:null);
    let doc;
    if(origin&&origin.startsWith('data:image/svg+xml;charset=utf-8,')){try{doc=new DOMParser().parseFromString(decodeURIComponent(origin.split(',').slice(1).join(',')),'image/svg+xml');const values=new Set();doc.querySelectorAll('[fill],[stroke]').forEach(n=>['fill','stroke'].forEach(a=>{let v=n.getAttribute(a);if(/^#[0-9a-f]{6}$/i.test(v||''))values.add(v)}));if(values.size){const h=document.createElement('h4');h.textContent='Diagram colours';panel.append(h);const cols=document.createElement('div');cols.className='sb-object-colours';panel.append(cols);for(const v of Array.from(values).slice(0,30)){const x=field(cols,v,'color',i.colourMap?.[v]||v);colorEdits.set(v,x)}}}catch{}}
    const buttons=document.createElement('div');buttons.className='sb-object-actions';panel.append(buttons);
    make('Reset appearance',()=>{if(selected!==i)return;mutate(j=>{j.opacity=1;j.rotation=0;j.flipX=j.flipY=false;delete j.tint;delete j.colourMap;if(j.originalSrc)j.src=j.originalSrc;window.P4FBoardStudio?.refreshSource(j)});panel.close()},buttons);
    make('Cancel',()=>panel.close(),buttons);
    const apply=make('Apply',()=>{if(selected!==i||!valid()||i.locked)return panel.close();if(![w,h,rot].every(x=>Number.isFinite(x.valueAsNumber)))return;
      mutate(j=>{resizeItem(j,w.valueAsNumber,h.valueAsNumber);j.rotation=rot.valueAsNumber%360;j.opacity=Number(op.value)/100;j.flipX=flipX.checked;j.flipY=flipY.checked;j.tint=useTint.checked?tint.value:null;
        if(doc&&colorEdits.size){j.originalSrc=origin;j.colourMap=Object.fromEntries([...colorEdits].map(([k,x])=>[k,x.value]));doc.querySelectorAll('[fill],[stroke]').forEach(node=>['fill','stroke'].forEach(attr=>{const v=node.getAttribute(attr);if(j.colourMap[v])node.setAttribute(attr,j.colourMap[v])}));j.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(doc.documentElement))}window.P4FBoardStudio?.refreshSource(j)
      });panel.close()},buttons);apply.classList.add('sb-primary');panel.showModal()
  }
  document.addEventListener('keydown',e=>{if(!valid()||document.querySelector('dialog[open]')||/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement?.tagName||''))return;
    if(e.key==='Escape'){selected=null;draw()}else if((e.key==='Delete'||e.key==='Backspace')&&!selected.locked){e.preventDefault();erase.click()}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&!selected.locked){e.preventDefault();mutate(i=>{const d=e.shiftKey?10:1;const a=i.points[0];a.x+=(e.key==='ArrowLeft'?-d:e.key==='ArrowRight'?d:0);a.y+=(e.key==='ArrowUp'?-d:e.key==='ArrowDown'?d:0)})}
  });
  window.P4FBoardSelection={
    current:()=>valid()?selected:null,
    mutate:fn=>{if(valid()&&!selected.locked)mutate(fn)},
    select:i=>{if(!p().items.includes(i))return;selected=i;choose('select');draw()},
    addControl:(label,key,fn)=>make(label,()=>{if(valid())fn(selected)},toolbar,key),
    refresh,
    toolbar
  };
  refresh();
})();
