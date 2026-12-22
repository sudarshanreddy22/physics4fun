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
 const makeDialog=(title,cls='')=>{let d=elem('dialog','studioDialog '+cls),head=elem('div','studioDialogHead'),h=elem('h3','',title);head.append(h);btn(head,'×',()=>d.close(),'studioClose').setAttribute('aria-label','Close '+title);d.append(head);document.body.append(d);return d};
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
 function prepare(i,k){i.libraryDiagram=true;i.showLabels=false;refreshSource(i)}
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
   labelDlg.replaceChildren();let header=elem('div','studioDialogHead');header.append(elem('h3','','Diagram labels'));btn(header,'×',()=>labelDlg.close(),'studioClose');labelDlg.append(header);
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
   mapDlg.replaceChildren();let head=elem('div','studioDialogHead');head.append(elem('h3','','Colour Indian states'));btn(head,'×',()=>mapDlg.close(),'studioClose');mapDlg.append(head);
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
 // Mind maps: editable tree with persistent node IDs, parent links, colour and position.
 const mindDlg=makeDialog('Mind map editor','studioMind');
 const nodeColors=['#6d28d9','#2563eb','#0891b2','#16a34a','#ea580c','#db2777','#a855f7','#0f766e'];
 const uid=()=>crypto.randomUUID();
 function defaultMind(){let root=uid();return {nodes:[{id:root,parent:null,text:'Main idea',color:nodeColors[0],x:400,y:240},{id:uid(),parent:root,text:'Topic 1',color:nodeColors[1],x:145,y:110},{id:uid(),parent:root,text:'Topic 2',color:nodeColors[3],x:655,y:110},{id:uid(),parent:root,text:'Topic 3',color:nodeColors[4],x:655,y:365},{id:uid(),parent:root,text:'Topic 4',color:nodeColors[5],x:145,y:365}]}};
 function normalizeMind(model){
   const nodes=Array.isArray(model?.nodes)?model.nodes.slice(0,35).filter(n=>n&&typeof n==='object').map((n,j)=>({id:String(n.id??'node-'+j).slice(0,100),parent:n.parent==null?null:String(n.parent).slice(0,100),text:String(n.text??'Untitled').slice(0,100),color:color(n.color),x:clamp(Number.isFinite(Number(n.x))?Number(n.x):400,76,724),y:clamp(Number.isFinite(Number(n.y))?Number(n.y):240,35,445)})):[];
   if(!nodes.length)return defaultMind();const unique=new Map(nodes.map(n=>[n.id,n]));const data=[...unique.values()];data[0].parent=null;for(const n of data.slice(1)){let p=n.parent,visited=new Set([n.id]);while(p&&unique.has(p)&&!visited.has(p)){visited.add(p);p=unique.get(p).parent}if(!n.parent||!unique.has(n.parent)||visited.has(p))n.parent=data[0].id}
   return {nodes:data,layout:['Radial','Tree','Timeline','Flowchart','Fishbone','Concept map'].includes(model?.layout)?model.layout:'Radial'}
 }
 function mindBody(m,selectionId=null){
   const nodes=normalizeMind(m).nodes,lookup=new Map(nodes.map(n=>[n.id,n]));let edges='',cards='';
   for(const n of nodes){const p=lookup.get(n.parent);if(p){const mid=(n.x+p.x)/2;edges+='<path d="M'+p.x+' '+p.y+' C'+mid+' '+p.y+' '+mid+' '+n.y+' '+n.x+' '+n.y+'" fill="none" stroke="'+color(n.color)+'" stroke-width="4" opacity=".65" stroke-linecap="round"/>'}}
   for(const n of nodes){
     const root=n.parent==null,w=root?174:144,h=root?70:57,fill=color(n.color);
     const lines=[],words=String(n.text||'Untitled').slice(0,100).split(/\s+/);let line='';for(const word of words){if(line&&line.length+word.length>19){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);
     const shown=lines.slice(0,3);if(lines.length>3)shown[2]=shown[2].slice(0,16)+'…';
     cards+='<g data-node="'+esc(n.id)+'" transform="translate('+n.x+' '+n.y+')"><rect x="'+(-w/2+2)+'" y="'+(-h/2+5)+'" width="'+w+'" height="'+h+'" rx="14" fill="#1b1440" opacity=".12"/><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="14" fill="'+(root?fill:'#ffffff')+'" stroke="'+(n.id===selectionId?'#f59e0b':fill)+'" stroke-width="'+(n.id===selectionId?4:2.5)+'"/>'+(root?'':'<rect x="'+(-w/2+8)+'" y="'+(-h/2+10)+'" width="6" height="'+(h-20)+'" rx="3" fill="'+fill+'"/>')+shown.map((t,j)=>'<text x="0" y="'+(5+(j-(shown.length-1)/2)*16)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="'+(root?16:14)+'" font-weight="600" fill="'+(root?'#fff':'#2d2450')+'">'+esc(t)+'</text>').join('')+'</g>';
   }return edges+cards
 }
 const mindIcon=selection.addControl('Edit mind map','mindMap',i=>{if(i.mindMap)editMind(i);else status('Select a mind map to edit it')});
 function editMind(existing=null){
   if(existing?.locked)return status('Unlock the mind map to edit it');
   let model=existing?normalizeMind(existing.mindMap):defaultMind(),active=model.nodes[0].id;model.layout??='Radial';
   mindDlg.replaceChildren();let head=elem('div','studioDialogHead');head.append(elem('h3','','Mind map editor'));btn(head,'×',()=>mindDlg.close(),'studioClose');mindDlg.append(head);
   const stage=elem('div','mindStage');mindDlg.append(stage);
   const edits=elem('div','studioFormRow');mindDlg.append(edits);let text=input(edits,'Node label','text','',{maxLength:100}),colour=input(edits,'Branch colour','color','#6d28d9');let activeName=elem('span','nodeType','');edits.append(activeName);const layoutLabel=elem('label','studioField','Layout'),layoutSelect=elem('select');for(const name of ['Radial','Tree','Timeline','Flowchart','Fishbone','Concept map'])layoutSelect.add(new Option(name,name));layoutSelect.value=model.layout;layoutLabel.append(layoutSelect);edits.append(layoutLabel);layoutSelect.onchange=()=>{model.layout=layoutSelect.value;arrange();render()};
   const controls=elem('div','studioActions');mindDlg.append(controls);
   const selectedNode=()=>model.nodes.find(n=>n.id===active)||model.nodes[0];
   btn(controls,'+ Main branch',()=>addNode(model.nodes[0].id));btn(controls,'+ Child branch',()=>addNode(selectedNode().id));
   const del=btn(controls,'Delete branch',()=>{let n=selectedNode();if(!n.parent)return;const remove=new Set([n.id]);let more=true;while(more){more=false;for(const k of model.nodes)if(remove.has(k.parent)&&!remove.has(k.id)){remove.add(k.id);more=true}}if(remove.size>1&&!confirm('Delete this branch and its children?'))return;model.nodes=model.nodes.filter(k=>!remove.has(k.id));active=n.parent;render()});
   btn(controls,'Auto arrange',()=>{arrange();render()});
   btn(controls,existing?'Save changes':'Insert mind map',()=>{let src=svgUri(mindBody(model),'0 0 800 480');if(existing){if(selection.current()===existing)selection.mutate(i=>{i.mindMap=clone(model);i.src=src;i.originalSrc=src})}else{let w=Math.min(560,c.clientWidth*.68)/zoom;addImage(src,'Mind map',w,w*.6,{mindMap:clone(model),originalSrc:src,showLabels:true})}mindDlg.close()},'sb-primary');
   function addNode(parent){if(model.nodes.length>=35)return status('Mind maps support up to 35 nodes');let p=model.nodes.find(n=>n.id===parent);let n={id:uid(),parent,text:'New topic',color:parent===model.nodes[0].id?nodeColors[model.nodes.length%nodeColors.length]:p.color,x:p.x+130,y:p.y+65};model.nodes.push(n);active=n.id;arrange();render();text.focus();text.select()}
   function arrange(){const root=model.nodes[0];root.x=400;root.y=240;const mode=model.layout;if(mode!=='Radial'&&mode!=='Concept map'){const lookup=new Map(model.nodes.map(n=>[n.id,n]));const levels=new Map();for(const node of model.nodes){let x=node,depth=0,visited=new Set();while(x.parent&&lookup.has(x.parent)&&!visited.has(x.id)){visited.add(x.id);x=lookup.get(x.parent);depth++}if(!levels.has(depth))levels.set(depth,[]);levels.get(depth).push(node)}const max=Math.max(1,...levels.keys());if(mode==='Tree'||mode==='Flowchart'){for(const [depth,nodes] of levels){nodes.forEach((n,i)=>{if(mode==='Tree'){n.x=clamp(800*(i+1)/(nodes.length+1),88,712);n.y=48+depth/max*384}else{n.x=90+depth/max*620;n.y=clamp(480*(i+1)/(nodes.length+1),36,444)}})}return}if(mode==='Timeline'){root.x=90;root.y=240;model.nodes.slice(1).forEach((n,i,all)=>{n.x=clamp(145+600*(i+1)/(all.length+1),88,712);n.y=i%2?340:140});return}if(mode==='Fishbone'){root.x=680;root.y=240;model.nodes.slice(1).forEach((n,i,all)=>{n.x=clamp(100+530*(Math.floor(i/2)+1)/(Math.ceil(all.length/2)+1),88,712);n.y=i%2?350:130});return}}const main=model.nodes.filter(n=>n.parent===root.id);main.forEach((n,i)=>{const a=(i/main.length)*2*Math.PI-Math.PI*.75;n.x=400+Math.cos(a)*255;n.y=240+Math.sin(a)*150;const children=model.nodes.filter(k=>k.parent===n.id);children.forEach((k,j)=>{let side=Math.cos(a)<0?-1:1;k.x=clamp(n.x+side*125,76,724);k.y=clamp(n.y+(j-(children.length-1)/2)*75,35,445);placeDesc(k,side,0)})});function placeDesc(n,side,depth){if(depth>8)return;const children=model.nodes.filter(k=>k.parent===n.id);children.forEach((k,j)=>{k.x=clamp(n.x+side*120,76,724);k.y=clamp(n.y+(j+1)*65*(j%2?-1:1),35,445);placeDesc(k,side,depth+1)})}}
   function render(){stage.innerHTML='<svg viewBox="0 0 800 480" role="img" aria-label="Editable mind map">'+mindBody(model,active)+'</svg>';let svg=stage.querySelector('svg'),node=selectedNode();text.value=node.text;colour.value=color(node.color);activeName.textContent=node.parent?'Branch':'Central idea';del.disabled=!node.parent;
      svg.querySelectorAll('[data-node]').forEach(g=>{g.style.cursor='grab';g.tabIndex=0;g.setAttribute('role','button');g.setAttribute('aria-label',model.nodes.find(k=>k.id===g.dataset.node)?.text||'Mind map node');g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){active=g.dataset.node;render()}};g.onpointerdown=e=>{e.preventDefault();const n=model.nodes.find(k=>k.id===g.dataset.node);active=n.id;text.value=n.text;colour.value=color(n.color);del.disabled=!n.parent;g.setPointerCapture(e.pointerId);const r=svg.getBoundingClientRect(),scale=Math.min(r.width/800,r.height/480),sx=e.clientX,sy=e.clientY,origX=n.x,origY=n.y;g.onpointermove=ev=>{if(!g.hasPointerCapture(ev.pointerId))return;n.x=clamp(origX+(ev.clientX-sx)/scale,88,712);n.y=clamp(origY+(ev.clientY-sy)/scale,36,444);g.setAttribute('transform','translate('+n.x+' '+n.y+')');const fresh=new DOMParser().parseFromString('<svg xmlns="'+NS+'">'+mindBody(model,active)+'</svg>','image/svg+xml');const next=fresh.querySelectorAll('path');svg.querySelectorAll('path').forEach((p,i)=>{if(next[i])p.setAttribute('d',next[i].getAttribute('d'))})};g.onpointerup=g.onpointercancel=()=>render()}})}
   text.oninput=()=>{selectedNode().text=text.value;const pos=text.selectionStart;render();text.focus();text.setSelectionRange(pos,pos)};colour.oninput=()=>{selectedNode().color=colour.value;render()};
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
   viewDlg.replaceChildren();const head=elem('div','studioDialogHead');head.append(elem('h3','','3D diagram view'));btn(head,'×',()=>viewDlg.close(),'studioClose');viewDlg.append(head);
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
