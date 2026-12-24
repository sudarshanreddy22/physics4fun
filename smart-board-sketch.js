/* Sketch to Shape: opt-in, multi-stroke recognition with a reversible preview. */
(()=>{
  'use strict';
  const core=window.P4FSketchCore,icons=window.P4FBoardIcons,selection=window.P4FBoardSelection;
  if(!core||!icons||!selection)return;
  const drawGroup=[...document.querySelectorAll('.studioRailGroup')].find(g=>g.querySelector('.studioGroupLabel')?.textContent==='Draw')?.querySelector('.studioRailGrid');
  if(!drawGroup)return;
  const el=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
  const button=(label,fn,cls='')=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;return b};
  const label=(text,control)=>{const n=el('label','sketchField');n.append(el('span','',text),control);return n};
  const railButton=button('Sketch to Shape',open);railButton.title='Sketch to Shape — recognise a hand-drawn diagram';icons.render(railButton,'sketch');railButton.id='sketchToShape';
  const magic=[...drawGroup.querySelectorAll('button')].find(b=>b.title==='Auto shape recognition');
  if(magic)magic.after(railButton);else drawGroup.append(railButton);
  const dlg=el('dialog','sketchDialog');dlg.setAttribute('aria-labelledby','sketchTitle');
  const heading=el('div','sketchHeading'), title=el('h2','','Sketch to Shape');title.id='sketchTitle';
  const headingIcon=el('span','sketchHeadingIcon');headingIcon.innerHTML=icons.svg('sketch');
  const close=button('Close',()=>dlg.close(),'sketchClose');close.title='Close without changing the board';close.innerHTML=icons.svg('close');close.setAttribute('aria-label','Close sketch matcher');
  heading.append(headingIcon,title,close);
  const intro=el('p','sketchIntro','Draw a rough object with your stylus or finger. Choose a matching clean diagram to insert on the board.');
  const modes=el('div','sketchModes'),drawMode=button('Draw sketch',()=>switchMode('draw')),inkMode=button('Use recent board ink',()=>switchMode('ink'));modes.append(drawMode,inkMode);
  const shell=el('div','sketchBody'),left=el('section','sketchLeft'),right=el('section','sketchRight');
  const padWrap=el('div','sketchPadWrap'),pad=el('canvas','sketchPad');pad.width=600;pad.height=360;pad.setAttribute('aria-label','Freehand sketch drawing area');padWrap.append(pad);
  const hint=el('span','sketchPadHint','Draw here');padWrap.append(hint);const pc=pad.getContext('2d');
  const actions=el('div','sketchPadActions'),undoStroke=button('Undo stroke',()=>{strokes.pop();changed()}),clearStroke=button('Clear sketch',()=>{strokes=[];changed()}),match=button('Find matches',()=>renderMatches(),'sketchPrimary');actions.append(undoStroke,clearStroke,match);
  const inkFields=el('div','sketchInkFields'),count=el('select');count.setAttribute('aria-label','Number of recent strokes');count.onchange=()=>{selectedInk=availableInk.slice(-Number(count.value));changed()};
  inkFields.append(label('Recent strokes to convert',count),el('p','sketchNote','Only the strokes shown in this preview can be replaced.'));
  const fields=el('div','sketchFilters'),subject=el('select'),q=el('input');q.type='search';q.placeholder='Find a diagram';q.setAttribute('aria-label','Find a diagram by name');q.oninput=()=>renderMatches(true);
  for(const value of ['All subjects',...new Set(core.catalog.map(x=>x.subject))]){const opt=el('option','',value);opt.value=value;subject.append(opt)}subject.onchange=()=>renderMatches(true);
  fields.append(label('Subject',subject),label('Search',q));
  const matchStatus=el('p','sketchMatchStatus');matchStatus.setAttribute('aria-live','polite');
  const cards=el('div','sketchCards');cards.setAttribute('aria-label','Matching diagrams');
  const foot=el('div','sketchFoot'),note=el('span','sketchNote','On-device matching · no AI account or internet required'),insert=button('Insert diagram',()=>apply(false),'sketchPrimary'),replace=button('Replace ink',()=>apply(true),'sketchPrimary');
  const simulate=button('Open live simulation',()=>{const id=window.P4FBoardLabs?.match(chosen?.name);if(id&&sourcePage===p()){dlg.close();window.P4FNext.openLab(null,null,id)}},'sketchPrimary');simulate.hidden=true;left.append(modes,inkFields,padWrap,actions);right.append(fields,matchStatus,cards);shell.append(left,right);foot.append(note,insert,replace,simulate);dlg.append(heading,intro,shell,foot);document.body.append(dlg);
  let mode='draw',strokes=[],availableInk=[],selectedInk=[],chosen=null,sourcePage=null,activeId=null,activeStroke=null,matchTimer=0;
  const drawable=entry=>entry.body||shapes[entry.name];
  function svgBody(entry){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(entry.body?'0 0 100 100':'0 0 200 120')+'">'+drawable(entry)+'</svg>'}
  function source(entry){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgBody(entry))}
  function recent(){const result=[],pg=p();for(let i=pg.items.length-1;i>=0&&result.length<12;i--){const item=pg.items[i];if(item.type!=='pen'||item.locked||item.hidden||(pg.hiddenLayers||[]).includes(item.layer||'ink')||(pg.lockedLayers||[]).includes(item.layer||'ink')||!item.points?.length)break;result.unshift(item)}return result}
  const input=()=>mode==='draw'?strokes:selectedInk.map(i=>i.points);
  function paintPad(){
    pc.clearRect(0,0,pad.width,pad.height);pc.lineWidth=4;pc.lineCap='round';pc.lineJoin='round';pc.strokeStyle='#6541b3';
    const s=input(),b=core.bounds(s);hint.hidden=!!b;padWrap.classList.toggle('isReadOnly',mode==='ink');
    let scale=1,dx=0,dy=0;if(b&&mode==='ink'){scale=Math.min(520/Math.max(1,b.w),280/Math.max(1,b.h));dx=(600-b.w*scale)/2-b.x*scale;dy=(360-b.h*scale)/2-b.y*scale}
    for(const stroke of s){if(!stroke.length)continue;pc.beginPath();for(let i=0;i<stroke.length;i++){const point=stroke[i],x=(Array.isArray(point)?point[0]:point.x)*scale+dx,y=(Array.isArray(point)?point[1]:point.y)*scale+dy;i?pc.lineTo(x,y):pc.moveTo(x,y);if(stroke.length===1)pc.lineTo(x+.1,y+.1)}pc.stroke()}
  }
  function sketchPoint(e){const r=pad.getBoundingClientRect();return [Math.max(0,Math.min(600,(e.clientX-r.left)*600/r.width)),Math.max(0,Math.min(360,(e.clientY-r.top)*360/r.height))]}
  pad.addEventListener('pointerdown',e=>{if(mode!=='draw'||activeId!==null||(e.pointerType==='mouse'&&e.button!==0)||strokes.length>=40)return;e.preventDefault();activeId=e.pointerId;activeStroke=[sketchPoint(e)];strokes.push(activeStroke);pad.setPointerCapture(e.pointerId);clearTimeout(matchTimer);chosen=null;syncActions();paintPad()});
  pad.addEventListener('pointermove',e=>{if(e.pointerId!==activeId)return;e.preventDefault();const events=e.getCoalescedEvents?.()||[e];for(const event of events.length?events:[e]){if(activeStroke.length>=3000)break;const x=sketchPoint(event),last=activeStroke.at(-1);if(Math.hypot(x[0]-last[0],x[1]-last[1])>=1)activeStroke.push(x)}paintPad()});
  const end=e=>{if(e.pointerId!==activeId)return;activeId=null;activeStroke=null;changed()};pad.addEventListener('pointerup',end);pad.addEventListener('pointercancel',end);pad.addEventListener('lostpointercapture',end);
  function syncActions(){
    drawMode.classList.toggle('active',mode==='draw');inkMode.classList.toggle('active',mode==='ink');
    drawMode.setAttribute('aria-pressed',String(mode==='draw'));inkMode.setAttribute('aria-pressed',String(mode==='ink'));
    inkFields.hidden=mode!=='ink';undoStroke.hidden=clearStroke.hidden=mode==='ink';
    undoStroke.disabled=clearStroke.disabled=strokes.length===0;match.disabled=activeId!==null||!core.bounds(input());
    simulate.hidden=!window.P4FBoardLabs?.match(chosen?.name);simulate.disabled=activeId!==null;insert.disabled=!chosen||activeId!==null;replace.hidden=mode!=='ink';replace.disabled=!chosen||!selectedInk.length||activeId!==null;
  }
  function changed(){chosen=null;cards.replaceChildren();matchStatus.textContent=input().length?'Finding matching diagrams…':mode==='ink'?'No recent freehand pen strokes. Draw a sketch instead.':'Draw a sketch, or search for a diagram.';paintPad();syncActions();clearTimeout(matchTimer);matchTimer=setTimeout(()=>{if(dlg.open&&activeId===null)renderMatches()},180)}
  function switchMode(next){mode=next;activeId=null;activeStroke=null;if(mode==='ink'){availableInk=recent();count.replaceChildren();if(!availableInk.length){const empty=el('option','','No recent pen strokes');empty.value='0';count.append(empty)}else for(let i=1;i<=availableInk.length;i++){const op=el('option','',i+' stroke'+(i===1?'':'s'));op.value=String(i);count.append(op)}count.disabled=!availableInk.length;count.value='1';selectedInk=availableInk.slice(-1)}changed()}
  function renderMatches(searching=false){
    clearTimeout(matchTimer);if(activeId!==null)return;
    chosen=null;cards.replaceChildren();const filter=q.value.trim().toLowerCase(),sub=subject.value;
    const ranked=core.rank(input(),sub,8).filter(drawable);
    let entries;
    if(filter){entries=core.catalog.filter(x=>(sub==='All subjects'||x.subject===sub)&&x.name.toLowerCase().includes(filter)&&drawable(x)).slice(0,24);matchStatus.textContent=entries.length?'Matching diagram names':'No matching diagram names.'}
    else if(ranked.length){entries=ranked;matchStatus.textContent=ranked[0].score>14?'Sketch is unclear — choose the closest diagram or refine your drawing.':'Choose a matching diagram.'}
    else if(searching||sub!=='All subjects'){entries=core.catalog.filter(x=>(sub==='All subjects'||x.subject===sub)&&drawable(x)).slice(0,24);matchStatus.textContent='Choose a diagram or draw a sketch.'}
    else{entries=[];matchStatus.textContent=mode==='ink'?'Select recent pen strokes to match.':'Draw a sketch, or search for a diagram.'}
    for(const entry of entries){
      const b=button('',()=>{chosen=entry;for(const candidate of cards.children){candidate.classList.toggle('isSelected',candidate===b);candidate.setAttribute('aria-pressed',String(candidate===b))}syncActions()},'sketchCard');
      const image=el('span','sketchThumb'),img=el('img');img.src=source(entry);img.alt='';image.append(img);
      b.append(image,el('strong','',entry.name),el('small','',entry.subject));b.setAttribute('aria-pressed','false');cards.append(b);
    }syncActions()
  }
  function open(){sourcePage=p();strokes=[];availableInk=[];selectedInk=[];chosen=null;subject.value='All subjects';q.value='';dlg.showModal();switchMode('draw')}
  dlg.addEventListener('close',()=>{clearTimeout(matchTimer);activeId=null;activeStroke=null;sourcePage=null;railButton.focus()});
  function apply(replaceInk){
    if(!chosen||activeId!==null)return;
    const pg=p();if(pg!==sourcePage){status('Board page changed. Open Sketch to Shape again.');dlg.close();return}
    if(replaceInk&&(!selectedInk.length||selectedInk.some(i=>!pg.items.includes(i)||i.locked||i.hidden||(pg.hiddenLayers||[]).includes(i.layer||'ink')||(pg.lockedLayers||[]).includes(i.layer||'ink')))){status('Selected ink changed. Open Sketch to Shape again.');dlg.close();return}
    if((pg.hiddenLayers||[]).includes('diagrams')||(pg.lockedLayers||[]).includes('diagrams')){matchStatus.textContent='Unhide or unlock the Diagrams layer in Layer tools, then try again.';return}
    const raw=source(chosen),b=replaceInk?core.bounds(input()):null,ratio=chosen.ratio;
    const maxW=Math.max(40,(c.clientWidth-100)/zoom),maxH=Math.max(40,(c.clientHeight-120)/zoom);
    let w=b?Math.max(48/zoom,b.w,b.h*ratio):Math.min(250/zoom,maxW),h=w/ratio;
    const fit=Math.min(1,maxW/w,maxH/h);w*=fit;h*=fit;
    const centerX=b?b.x+b.w/2:(c.clientWidth/2-ox)/zoom,centerY=b?b.y+b.h/2:(c.clientHeight/2-oy)/zoom;
    const item={type:'image',points:[{x:centerX-w/2,y:centerY-h/2}],w,h,src:raw,originalSrc:raw,diagramName:chosen.name,color:'#6541b3',width:1,layer:'diagrams',libraryDiagram:true,showLabels:false};
    window.P4FBoardStudio?.prepare(item,chosen.name);
    snapshot();if(replaceInk){const remove=new Set(selectedInk);pg.items=pg.items.filter(i=>!remove.has(i))}pg.items.push(item);
    choose('select');selection.select(item);change();const name=chosen.name;dlg.close();status((replaceInk?'Sketch replaced with ':'Inserted ')+name+' · Undo to revert')
  }
})();

