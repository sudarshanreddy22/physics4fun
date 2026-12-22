/* Native diagram labels, state colouring, editable mind maps and 3D previews. */
(() => {
 'use strict';
 const selection=window.P4FBoardSelection,NS='http://www.w3.org/2000/svg';
 const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
 const svgUri=(body,viewBox='0 0 200 120')=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="'+NS+'" viewBox="'+viewBox+'">'+body+'</svg>');
 const readSvg=src=>{try{if(!src?.startsWith('data:image/svg+xml;charset=utf-8,'))return null;const d=new DOMParser().parseFromString(decodeURIComponent(src.slice(src.indexOf(',')+1)),'image/svg+xml');return d.querySelector('parsererror')?null:d}catch{return null}};
 const color=(x,f='#7c3aed')=>/^#[0-9a-f]{6}$/i.test(x||'')?x:f;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const elem=(tag,cls='',text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const btn=(root,label,fn,cls='')=>{const b=elem('button',cls,label);b.type='button';b.onclick=fn;root.append(b);return b};
 const input=(root,label,type,value,attr={})=>{const l=elem('label','studioField',label),n=elem('input');n.type=type;n.value=value;Object.assign(n,attr);l.append(n);root.append(l);return n};
 const makeDialog=(title,cls='')=>{let d=elem('dialog','studioDialog '+cls);d.append(P4FBoardPopups.header(d,title,'studioDialogHead'));document.body.append(d);return d};
 const open=(d)=>{if(!d.open)d.showModal()};
 const palette=['#6d28d9','#2563eb','#06b6d4','#0d9488','#16a34a','#eab308','#f97316','#dc2626','#db2777','#9333ea','#475569','#ffffff'];
 const stateName='India – states & union territories';
 function stateBody(colours={}){
   return '<g stroke="#50436b" stroke-width=".55" stroke-linejoin="round" fill-rule="evenodd">'+P4F_INDIA_STATES.map(s=>'<g data-state="'+esc(s.name)+'" fill="'+color(colours[s.name],'#ffffff')+'">'+s.paths.map(d=>'<path d="'+d+'"/>').join('')+'</g>').join('')+'</g><text x="100" y="118" text-anchor="middle" font-size="4" fill="#665579" data-credit="true">© OpenStreetMap contributors</text>';
 }
 // The library renderer reads this shared shapes table when it opens.
 shapes[stateName]=stateBody();
 function isState(i){return i?.diagramName===stateName||i?.stateColours!=null}
 function refreshSource(i){
   if(!i.libraryDiagram&&!isState(i))return;
   if(i.mindMap)return;
   if(isState(i)){delete i.originalSrc;i.src=svgUri(stateBody(i.stateColours||{}));return}
   const d=readSvg(i.originalSrc);if(!d)return;
   if(i.showLabels===false){d.querySelectorAll('text').forEach(t=>{if(!t.hasAttribute('data-credit')&&!/OpenStreetMap contributors|Natural Earth/.test(t.textContent||'')&&!/legend/i.test(i.diagramName||''))t.remove()})}
   const cm=i.colourMap||{};d.querySelectorAll('[fill],[stroke]').forEach(n=>['fill','stroke'].forEach(k=>{const v=n.getAttribute(k);if(Object.hasOwn(cm,v))n.setAttribute(k,color(cm[v],v))}));
   i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(d.documentElement))
 }
 function prepare(i,k){i.libraryDiagram=true;i.showLabels=window.P4FBoardLibraryLabels===true;refreshSource(i)}
 // Custom labels are stored as normalised coordinates; they survive move, zoom, resize and save.
 const priorPaint=paint;
 paint=function(i){
   priorPaint(i);
   if(i.type!=='image'||!Array.isArray(i.labels)||!i.labels.length)return;
   const opacity=clamp(i.opacity??1,0,1),a=i.points[0];if(!a||!Number.isFinite(i.w)||!Number.isFinite(i.h))return;
   ctx.save();ctx.translate(a.x+i.w/2,a.y+i.h/2);ctx.rotate((i.rotation||0)*Math.PI/180);ctx.globalAlpha=opacity;
   for(const l of i.labels){let x=(clamp(Number(l.x)||0,0,1)-.5)*i.w*(i.flipX?-1:1),y=(clamp(Number(l.y)||0,0,1)-.5)*i.h*(i.flipY?-1:1),font=clamp(Number(l.size)||6,2,20)*i.w/100;ctx.font='600 '+font+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=Math.max(1,font*.13);ctx.strokeStyle=['Black','Green'].includes(p().bg)?'#171528':'#fff';ctx.fillStyle=color(l.color,'#5224a0');ctx.strokeText(String(l.text||'').slice(0,120),x,y);ctx.fillText(String(l.text||'').slice(0,120),x,y)}
   ctx.restore()
 };
 window.P4FBoardStudio={prepare,refreshSource,stateBody};
 Object.assign(paths,{objLabel:'M3 4h18v15H9l-6 4z M7 9h10M7 13h7',objMap:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16M15 5v16',obj3D:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5M12 12v10',mindMap:'M2 9h7v6H2z M15 2h7v6h-7z M15 16h7v6h-7z M9 12h3V5h3m-3 7v7h3'});
 function addImage(src,name,w,h,extra={}){
   snapshot();const i={type:'image',points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-h/2}],src,w,h,diagramName:name,color:'#000000',width:1,...extra};p().items.push(i);selection.select(i);change();return i
 }
 // Label editor: select text and drag its anchor on the miniature preview.
 const labelDlg=makeDialog('Diagram labels','studioLabels');
 function editLabels(i){
   if(i.locked)return status('Unlock the diagram to edit labels');
   labelDlg.replaceChildren(P4FBoardPopups.header(labelDlg,'Diagram labels','studioDialogHead'));
   let labels=clone(i.labels||[]),active=labels.length?0:-1,showOriginal=i.showLabels!==false;
   const preview=elem('div','labelPreview');preview.style.aspectRatio=String(i.w/i.h||1.667);const im=elem('img');im.alt='Selected diagram';im.src=i.src;const layer=elem('div','labelLayer');preview.append(im,layer);labelDlg.append(preview);
   const row=elem('div','studioFormRow');labelDlg.append(row);let lText=input(row,'Text','text','',{maxLength:120,placeholder:'Enter a label'}),lColor=input(row,'Colour','color','#5b21b6'),lSize=input(row,'Size','range',6,{min:2,max:15,step:.5});
   const original=input(row,'Built-in labels','checkbox','');original.checked=showOriginal;original.disabled=!i.libraryDiagram||isState(i)||!!i.mindMap;
   if(!i.libraryDiagram||isState(i)||i.mindMap)original.parentElement.hidden=true;
   const actions=elem('div','studioActions');labelDlg.append(actions);const list=elem('div','labelList');labelDlg.append(list);
   const add=btn(actions,'+ Add label',()=>{if(labels.length>=25)return;labels.push({text:'Label',x:.5,y:.5,size:6,color:'#5b21b6'});active=labels.length-1;render();lText.focus();lText.select()});
   const remove=btn(actions,'Remove label',()=>{if(active<0)return;labels.splice(active,1);active=Math.min(active,labels.length-1);render()});
   btn(actions,'Clear labels',()=>{labels=[];active=-1;render()});
   btn(actions,'Apply',()=>{if(selection.current()!==i)return labelDlg.close();selection.mutate(j=>{j.labels=labels.filter(l=>l.text.trim());j.showLabels=original.checked;refreshSource(j)});labelDlg.close()},'sb-primary');
   function render(){layer.replaceChildren();list.replaceChildren();for(const [idx,l] of labels.entries()){
      const marker=elem('button','labelMarker'+(idx===active?' active':''),l.text||'Label');marker.type='button';marker.style.left=l.x*100+'%';marker.style.top=l.y*100+'%';marker.style.color=color(l.color);marker.style.fontSize=clamp(l.size*preview.clientWidth/100,10,50)+'px';marker.title='Drag label';marker.onpointerdown=e=>{e.preventDefault();e.stopPropagation();active=idx;updateFields();marker.setPointerCapture(e.pointerId);marker.classList.add('active');marker.onpointermove=ev=>{if(!marker.hasPointerCapture(ev.pointerId))return;const r=preview.getBoundingClientRect();l.x=clamp((ev.clientX-r.left)/r.width,.02,.98);l.y=clamp((ev.clientY-r.top)/r.height,.04,.96);marker.style.left=l.x*100+'%';marker.style.top=l.y*100+'%'};marker.onpointerup=()=>render();marker.onpointercancel=()=>render()};layer.append(marker);
      const b=btn(list,l.text||'Label',()=>{active=idx;render()},idx===active?'active':'');b.style.borderLeft='4px solid '+color(l.color)
    }updateFields()}
   function updateFields(){let l=labels[active];[lText,lColor,lSize,remove].forEach(x=>x.disabled=!l);if(l){lText.value=l.text;lColor.value=color(l.color);lSize.value=l.size}else{lText.value='';lColor.value='#5b21b6';lSize.value=6}}
   function edit(){let l=labels[active];if(!l)return;l.text=lText.value;l.color=lColor.value;l.size=Number(lSize.value);render()}
   lText.oninput=()=>{const pos=lText.selectionStart;edit();lText.focus();lText.setSelectionRange(pos,pos)};lColor.oninput=lSize.oninput=edit;
   original.onchange=()=>{let copy=clone(i);copy.showLabels=original.checked;refreshSource(copy);im.src=copy.src};
   preview.onpointerdown=e=>{if(e.target!==preview&&e.target!==im&&e.target!==layer)return;if(active<0)return;let r=preview.getBoundingClientRect();labels[active].x=clamp((e.clientX-r.left)/r.width,.02,.98);labels[active].y=clamp((e.clientY-r.top)/r.height,.04,.96);render()};
   open(labelDlg);render()
 }
 selection.addControl('Label diagram','objLabel',editLabels);
 // State colour editor works from one named vector group per state / union territory.
 const mapDlg=makeDialog('Colour Indian states','studioMap');
 function editStateMap(i){
   if(!isState(i)){status('Select the India states & union territories map to colour regions');return}
   if(i.locked)return status('Unlock the map to colour states');
   mapDlg.replaceChildren(P4FBoardPopups.header(mapDlg,'Colour Indian states','studioDialogHead'));
   let colours={...(i.stateColours||{})},active=P4F_INDIA_STATES[0].name,paintColor='#7c3aed';
   const layout=elem('div','stateLayout'),view=elem('div','statePreview'),controls=elem('div','stateControls');layout.append(view,controls);mapDlg.append(layout);
   const find=elem('input');find.type='search';find.placeholder='Find state / union territory';find.setAttribute('aria-label','Find state');controls.append(find);const menu=elem('div','stateList');controls.append(menu);
   const chosen=elem('div','stateChosen',active);controls.append(chosen);const sw=elem('div','studioSwatches');controls.append(sw);const picker=input(controls,'Custom colour','color',paintColor);
   const actions=elem('div','studioActions');mapDlg.append(actions);btn(actions,'Reset selected',()=>{delete colours[active];render()});btn(actions,'Reset all',()=>{colours={};render()});btn(actions,'Apply colours',()=>{if(selection.current()===i)selection.mutate(j=>{j.stateColours=colours;j.libraryDiagram=true;refreshSource(j)});mapDlg.close()},'sb-primary');
   function select(name){active=name;chosen.textContent=active;picker.value=color(colours[name],paintColor);render()}
   function set(v){paintColor=color(v);colours[active]=paintColor;render()}
   for(const v of palette){let b=btn(sw,'',()=>set(v),'studioSwatch');b.style.background=v;b.title=v;b.setAttribute('aria-label','Colour '+v)}
   picker.oninput=()=>set(picker.value);find.oninput=render;
   function render(){view.innerHTML='<svg viewBox="0 0 200 120" aria-label="India state outline map">'+stateBody(colours)+'</svg>';const svg=view.querySelector('svg');svg.querySelectorAll('[data-state]').forEach(g=>{g.style.cursor='pointer';g.setAttribute('aria-label',g.dataset.state);g.setAttribute('role','button');g.setAttribute('tabindex','0');if(g.dataset.state===active){g.setAttribute('stroke','#ea580c');g.setAttribute('stroke-width','1.15')}g.onclick=()=>select(g.dataset.state);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(g.dataset.state)}}});
      menu.replaceChildren();for(const s of P4F_INDIA_STATES.filter(s=>s.name.toLowerCase().includes(find.value.toLowerCase()))){const b=btn(menu,s.name,()=>select(s.name),s.name===active?'active':'');const chip=elem('span','stateChip');chip.style.background=color(colours[s.name],'#fff');b.prepend(chip)}chosen.textContent=active;picker.value=color(colours[active],paintColor)
   }open(mapDlg);render()
 }
 const mapControl=selection.addControl('Colour Indian states','objMap',editStateMap);
 // Editable mind maps: design themes, live node labels, per-node formatting and layouts.
 const mindDlg=makeDialog('Mind map editor','studioMind');
 const M=window.P4FBoardMind;
 const uid=()=>crypto.randomUUID();
 const mindIcon=selection.addControl('Edit mind map','mindMap',i=>{if(i.mindMap)editMind(i);else status('Select a mind map to edit it')});
 function editMind(existing=null){
   if(existing?.locked)return status('Unlock the mind map to edit it');
   const owner=board,page=p();let model=existing?M.normalize(existing.mindMap):M.arrange(M.initial()),active=model.nodes[0].id,lastTap={id:null,time:0};
   mindDlg.replaceChildren(P4FBoardPopups.header(mindDlg,'Mind map editor','studioDialogHead'));
   const layout=elem('div','mindDesign'),stage=elem('div','mindStage'),panel=elem('div','mindSettings'),global=elem('div','mindStyleRow'),actions=elem('div','studioActions mindActions');
   mindDlg.append(global,layout,actions);layout.append(stage,panel);
   function selectField(parent,label,options,value,fn){const l=elem('label','studioField',label),s=elem('select');for(const o of options)s.add(new Option(o,o));s.value=value;l.append(s);parent.append(l);s.onchange=()=>fn(s.value);return s}
   selectField(global,'Theme',Object.keys(M.themes),model.theme,v=>{M.recolor(model,v);render()});
   selectField(global,'Layout',M.layouts,model.layout,v=>{model.layout=v;M.arrange(model);render()});
   selectField(global,'Connectors',M.connectors,model.connector,v=>{model.connector=v;render()});
   const selectedNode=()=>model.nodes.find(n=>n.id===active)||model.nodes[0];
   const nodeLabel=elem('label','studioField','Selected topic'),nodeSelect=elem('select');nodeLabel.append(nodeSelect);panel.append(nodeLabel);
   nodeSelect.onchange=()=>{active=nodeSelect.value;render()};
   const label=elem('label','studioField','Edit label'),field=elem('textarea');field.rows=3;field.maxLength=160;field.placeholder='Type a topic or label';label.append(field);panel.append(label);
   const styles=elem('div','mindNodeStyles');panel.append(styles);
   const colour=input(styles,'Colour','color','#6d28d9'),font=input(styles,'Text size','number',16,{min:12,max:22,step:1});
   const shape=selectField(panel,'Node shape',M.shapes,model.shape,v=>{selectedNode().shape=v;render()});
   const all=btn(panel,'Apply shape to all',()=>{model.shape=shape.value;model.nodes.forEach(n=>n.shape=shape.value);render()});
   const branches=elem('div','mindBranches');panel.append(branches);
   btn(branches,'+ Main branch',()=>addNode(model.nodes[0].id));btn(branches,'+ Child branch',()=>addNode(selectedNode().id));btn(branches,'+ Sibling',()=>{const n=selectedNode();addNode(n.parent||n.id)});
   const del=btn(branches,'Delete branch',async()=>{const n=selectedNode();if(!n.parent)return;const remove=new Set([n.id]);let more=true;while(more){more=false;for(const k of model.nodes)if(remove.has(k.parent)&&!remove.has(k.id)){remove.add(k.id);more=true}}if(remove.size>1&&!await P4FBoardPopups.confirm({title:'Delete branch?',message:'This also removes its child branches.',action:'Delete branch'}))return;model.nodes=model.nodes.filter(k=>!remove.has(k.id));active=n.parent;render()});
   const tip=elem('small','mindTip','Tap a topic to edit its label. Drag to reposition; double-tap or press Enter to edit.');panel.append(tip);
   btn(actions,'Auto arrange',()=>{M.arrange(model);render()});
   btn(actions,existing?'Save changes':'Insert mind map',()=>{
     if(board!==owner||p()!==page||existing&&selection.current()!==existing){status('The selected page or mind map changed. Reopen the editor.');mindDlg.close();return}
     const b=M.bounds(model),src=svgUri(M.body(model),b.viewBox);
     if(existing)selection.mutate(i=>{const center={x:i.points[0].x+i.w/2,y:i.points[0].y+i.h/2};const area=i.w*i.h;i.w=Math.sqrt(area*b.w/b.h);i.h=i.w*b.h/b.w;i.points[0]={x:center.x-i.w/2,y:center.y-i.h/2};i.mindMap=clone(model);i.src=src;i.originalSrc=src});
     else{const w=Math.min(700,c.clientWidth*.8,c.clientHeight*.65*b.w/b.h)/zoom;addImage(src,'Mind map',w,w*b.h/b.w,{mindMap:clone(model),originalSrc:src,showLabels:true})}
     mindDlg.close()
   },'sb-primary');
   function addNode(parent){if(model.nodes.length>=35)return status('Mind maps support up to 35 nodes');const palette=M.themes[model.theme],n={id:uid(),parent,text:'New topic',color:palette[model.nodes.length%palette.length],shape:model.shape,size:16,x:400,y:240};model.nodes.push(n);active=n.id;M.arrange(model);render();field.focus();field.select()}
   function syncPanel(){const n=selectedNode();nodeSelect.replaceChildren(...model.nodes.map(k=>new Option((k.parent?'↳ ':'')+(k.text.trim().replace(/\s+/g,' ')||'Untitled').slice(0,48),k.id)));nodeSelect.value=n.id;field.value=n.text;colour.value=n.color;font.value=n.size;shape.value=n.shape;del.disabled=!n.parent}
   function render(refreshPanel=true){
     const b=M.bounds(model);stage.innerHTML='<svg viewBox="'+b.viewBox+'" role="group" aria-label="Editable mind map">'+M.body(model,active)+'</svg>';
     const svg=stage.querySelector('svg'),nodes=new Map(model.nodes.map(n=>[n.id,n]));
     if(refreshPanel)syncPanel();
     for(const g of svg.querySelectorAll('[data-node]')){const n=nodes.get(g.dataset.node);g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',n.text||'Untitled');g.style.cursor='grab';g.ondblclick=()=>{active=n.id;render();field.focus();field.select()};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();active=n.id;render();field.focus();field.select()}};
       g.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();active=n.id;syncPanel();for(const k of svg.querySelectorAll('[data-node]')){const q=nodes.get(k.dataset.node),r=k.querySelectorAll('rect')[1];r.setAttribute('stroke',q===n?'#f59e0b':q.color);r.setAttribute('stroke-width',q===n?4:2.5)}
         const matrix=svg.getScreenCTM();if(!matrix)return;const inverse=matrix.inverse(),pt=(x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;return q.matrixTransform(inverse)},start=pt(e.clientX,e.clientY),x=n.x,y=n.y;g.setPointerCapture(e.pointerId);
         g.onpointermove=ev=>{if(!g.hasPointerCapture(ev.pointerId))return;const q=pt(ev.clientX,ev.clientY);n.x=clamp(x+q.x-start.x,-20000,20000);n.y=clamp(y+q.y-start.y,-20000,20000);g.setAttribute('transform','translate('+n.x+' '+n.y+')');for(const path of svg.querySelectorAll('[data-edge]')){const child=nodes.get(path.dataset.edge);if(child===n||child.parent===n.id)path.setAttribute('d',M.edgePath(nodes.get(child.parent),child,model.connector))}};
         g.onpointerup=()=>{g.onpointermove=null;const moved=Math.hypot(n.x-x,n.y-y)>4;const now=performance.now(),double=!moved&&lastTap.id===n.id&&now-lastTap.time<360;lastTap=moved?{id:null,time:0}:{id:n.id,time:now};render();if(double){field.focus();field.select()}};g.onpointercancel=()=>{g.onpointermove=null;render()}
       }
     }
   }
   field.oninput=()=>{selectedNode().text=field.value;render(false);nodeSelect.selectedOptions[0].textContent=(selectedNode().parent?'↳ ':'')+(field.value.trim().replace(/\s+/g,' ')||'Untitled').slice(0,48)};
   colour.oninput=()=>{selectedNode().color=colour.value;render(false)};font.onchange=()=>{selectedNode().size=clamp(Number(font.value)||16,12,22);render()};
   open(mindDlg);render()
 }
 window.P4FBoardStudio.editMind=editMind;
 // View controls use 3D meshes for supported shapes, perspective cards for arbitrary images.
 const viewDlg=makeDialog('3D diagram view','studio3d');
 function meshFor(name){
   const n=String(name||'').toLowerCase();
   const cube=(x,y,z)=>({v:[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],f:[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]]});
   if(/mass block|cube|rectangular prism|cuboid/.test(n))return cube(1,n.includes('prism')?.65:1,n.includes('prism')?1.35:1);
   if(n.includes('inclined plane'))return{v:[[-1.4,1,-.7],[1.4,1,-.7],[1.4,-.65,-.7],[-1.4,1,.7],[1.4,1,.7],[1.4,-.65,.7]],f:[[0,1,2],[3,5,4],[0,3,4,1],[1,4,5,2],[0,2,5,3]]};
   if(/cylinder|cone|sphere/.test(n)){const v=[],f=[],N=24,S=n.includes('sphere')?12:1;for(let j=0;j<=S;j++){let phi=Math.PI*j/S,rad=n.includes('sphere')?Math.sin(phi):n.includes('cone')?(j?1:.015):1,y=n.includes('sphere')?-Math.cos(phi):j?1:-1;for(let k=0;k<N;k++){let theta=2*Math.PI*k/N;v.push([rad*Math.cos(theta),y,rad*Math.sin(theta)])}}for(let j=0;j<S;j++)for(let k=0;k<N;k++)f.push([j*N+k,j*N+(k+1)%N,(j+1)*N+(k+1)%N,(j+1)*N+k]);if(!n.includes('sphere')){f.push(Array.from({length:N},(_,k)=>k).reverse());f.push(Array.from({length:N},(_,k)=>S*N+k))}return{v,f}}
   return null
 }
 function preview3d(i){
   viewDlg.replaceChildren(P4FBoardPopups.header(viewDlg,'3D diagram view','studioDialogHead'));
   const mesh=meshFor(i.diagramName),description=elem('p','studioHint',mesh?'Interactive 3D geometric model of the selected shape.':'Perspective preview of the original flat diagram (not a reconstructed 3D model).');viewDlg.append(description);
   const stage=elem('canvas','preview3dCanvas');stage.width=800;stage.height=480;stage.setAttribute('aria-label','Draggable 3D diagram preview');viewDlg.append(stage);let X=stage.getContext('2d'),yaw=30,pitch=-18,magnify=1;
   const fields=elem('div','studioFormRow');viewDlg.append(fields);let y=input(fields,'Rotate','range',yaw,{min:-180,max:180}),x=input(fields,'Tilt','range',pitch,{min:-75,max:75}),z=input(fields,'Zoom','range',100,{min:50,max:160});const actions=elem('div','studioActions');viewDlg.append(actions);
   btn(actions,'Reset view',()=>{yaw=30;pitch=-18;magnify=1;sync();render()});btn(actions,'Insert 3D snapshot',()=>{try{let w=Math.min(480,c.clientWidth*.65)/zoom;addImage(stage.toDataURL('image/png'),(i.diagramName||'Image')+' – 3D view',w,w*.6);viewDlg.close()}catch{status('Unable to export this external image. Import it from your device first.')}},'sb-primary');
   const img=new Image();img.onload=render;img.src=i.src;
   function sync(){y.value=yaw;x.value=pitch;z.value=magnify*100}
   function project(q){let [a,b,c]=q,ry=yaw*Math.PI/180,rx=pitch*Math.PI/180,u=a*Math.cos(ry)+c*Math.sin(ry),v=-a*Math.sin(ry)+c*Math.cos(ry),w=b*Math.cos(rx)-v*Math.sin(rx),depth=b*Math.sin(rx)+v*Math.cos(rx),s=170*magnify/(1+depth/7);return{x:400+u*s,y:240+w*s,z:depth}}
   function polygon(v,fill,stroke='#514575'){X.beginPath();X.moveTo(v[0].x,v[0].y);v.slice(1).forEach(q=>X.lineTo(q.x,q.y));X.closePath();X.fillStyle=fill;X.fill();X.strokeStyle=stroke;X.lineWidth=1.5;X.stroke()}
   function warp(im,t,uv){const [p0,p1,p2]=t,[a,b,c]=uv,det=a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y);if(Math.abs(det)<.01)return;const coeff=k=>[(p0[k]*(b.y-c.y)+p1[k]*(c.y-a.y)+p2[k]*(a.y-b.y))/det,(p0[k]*(c.x-b.x)+p1[k]*(a.x-c.x)+p2[k]*(b.x-a.x))/det,(p0[k]*(b.x*c.y-c.x*b.y)+p1[k]*(c.x*a.y-a.x*c.y)+p2[k]*(a.x*b.y-b.x*a.y))/det];const [A,C,E]=coeff('x'),[B,D,F]=coeff('y');X.save();X.beginPath();X.moveTo(p0.x,p0.y);X.lineTo(p1.x,p1.y);X.lineTo(p2.x,p2.y);X.closePath();X.clip();X.setTransform(A,B,C,D,E,F);X.drawImage(im,0,0);X.restore()}
   function render(){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,800,480);
      X.save();X.translate(400,420);X.scale(1,.19);const sh=X.createRadialGradient(0,0,5,0,0,220);sh.addColorStop(0,'#35245036');sh.addColorStop(1,'#35245000');X.fillStyle=sh;X.fillRect(-220,-220,440,440);X.restore();
      if(mesh){const proj=mesh.v.map(project);let faces=mesh.f.map((f,k)=>({points:f.map(j=>proj[j]),k}));faces.sort((a,b)=>b.points.reduce((s,p)=>s+p.z,0)/b.points.length-a.points.reduce((s,p)=>s+p.z,0)/a.points.length);
        const material=color(i.tint|| Object.values(i.colourMap||{})[0],'#9564d8'),rgb=[1,3,5].map(k=>parseInt(material.slice(k,k+2),16));for(const f of faces){const [a,b,c]=f.points,u=[b.x-a.x,b.y-a.y,b.z-a.z],v=[c.x-a.x,c.y-a.y,c.z-a.z],nx=u[1]*v[2]-u[2]*v[1],ny=u[2]*v[0]-u[0]*v[2],nz=u[0]*v[1]-u[1]*v[0],len=Math.hypot(nx,ny,nz)||1,brightness=.52+.48*Math.abs((nx*.42-ny*.52+nz*.74)/len),fill='rgb('+rgb.map(n=>Math.round(Math.min(255,n*brightness+40))) .join(',')+')';polygon(f.points,fill,/sphere|cylinder|cone/i.test(i.diagramName||'')?fill:'#6842a7')}return}
      if(!img.complete||!img.naturalWidth)return;let ratio=img.naturalWidth/img.naturalHeight,w=1.8,h=w/ratio;if(h>1.25){h=1.25;w=h*ratio}const v=[[-w,-h,-.05],[w,-h,-.05],[w,h,-.05],[-w,h,-.05],[-w,-h,.10],[w,-h,.10],[w,h,.10],[-w,h,.10]].map(project),faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];faces.sort((a,b)=>b.reduce((s,j)=>s+v[j].z,0)/4-a.reduce((s,j)=>s+v[j].z,0)/4);for(const f of faces){polygon(f.map(j=>v[j]),f[0]===0&&f[1]===1?'#fdfbff':'#bba6e9');if(f[0]===0&&f[1]===1){const a={x:0,y:0},b={x:img.naturalWidth,y:0},c={x:img.naturalWidth,y:img.naturalHeight},d={x:0,y:img.naturalHeight};warp(img,[v[0],v[1],v[2]],[a,b,c]);warp(img,[v[0],v[2],v[3]],[a,c,d])}}
   }
   y.oninput=()=>{yaw=Number(y.value);render()};x.oninput=()=>{pitch=Number(x.value);render()};z.oninput=()=>{magnify=Number(z.value)/100;render()};
   stage.onpointerdown=e=>{e.preventDefault();stage.setPointerCapture(e.pointerId);let sx=e.clientX,sy=e.clientY,oy=yaw,op=pitch;stage.onpointermove=ev=>{if(!stage.hasPointerCapture(ev.pointerId))return;yaw=clamp(oy+(ev.clientX-sx)*.6,-180,180);pitch=clamp(op+(ev.clientY-sy)*.6,-75,75);sync();render()};stage.onpointerup=stage.onpointercancel=()=>stage.onpointermove=null};
   open(viewDlg);render()
 }
 selection.addControl('3D view','obj3D',preview3d);
 // Keep specialised controls visible only when they apply to the selected object.
 const prevDraw=draw;draw=function(){prevDraw();const i=selection.current();mapControl.hidden=!isState(i);mindIcon.hidden=!i?.mindMap};
 window.P4FBoardStudio.preview3d=preview3d;
 draw();
})();

