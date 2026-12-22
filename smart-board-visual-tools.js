/* Consolidated shape palette, distinct 2D and editable 3D model libraries. */
(()=>{
'use strict';
const icons=window.P4FBoardIcons,core=window.P4FBoard3D,sketch=window.P4FSketchCore,sel=window.P4FBoardSelection;
if(!icons||!core||!sketch||!sel)return;
const el=(tag,cls='',text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const btn=(root,label,fn,cls='')=>{const n=el('button',cls,label);n.type='button';n.onclick=fn;root.append(n);return n};
const railGroup=name=>[...document.querySelectorAll('.studioRailGroup')].find(g=>g.querySelector('.studioGroupLabel')?.textContent===name)?.querySelector('.studioRailGrid');
const drawGroup=railGroup('Draw'),insertGroup=railGroup('Insert');if(!drawGroup||!insertGroup)return;
const toolButton=(parent,label,key,fn)=>{const b=btn(parent,label,fn);b.title=label;icons.render(b,key);return b};
const dialog=(name,cls)=>{const d=el('dialog','visualDialog '+cls),head=el('div','visualHead'),title=el('h2','',name);title.id=cls+'Title';d.setAttribute('aria-labelledby',title.id);head.append(title);const close=btn(head,'Close',()=>d.close(),'visualClose');close.innerHTML=icons.svg('close');close.setAttribute('aria-label','Close '+name);const body=el('div','visualBody');d.append(head,body);document.body.append(d);return{d,head,title,body}};
const uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
const originalTools=['line','arrow','rect','ellipse'].map(k=>drawGroup.querySelector('[data-tool="'+k+'"]')).filter(Boolean);
const magic=[...drawGroup.querySelectorAll('button')].find(b=>b.title==='Auto shape recognition'),sketchButton=$('sketchToShape');
const shapeDialog=dialog('Shapes','shapeLibrary'),shapeLauncher=toolButton(drawGroup,'Shapes','shapes',openShapes);
originalTools[0]?.before(shapeLauncher);
[...originalTools,magic,sketchButton].filter(Boolean).forEach(b=>b.hidden=true);
function tile(root,label,svg,fn,sub){const b=btn(root,'',fn,'visualTile'),pic=el('span','visualPreview');pic.innerHTML=svg;b.append(pic,el('strong','',label));if(sub)b.append(el('small','',sub));return b}
function selectTool(b){shapeDialog.d.close();b.click()}
function openShapes(){
 const root=shapeDialog.body;root.replaceChildren();
 const grid=el('div','visualGrid');root.append(el('h3','','Draw on board'),grid);
 for(const b of originalTools){const label={line:'Line',arrow:'Arrow / vector',rect:'Rectangle',ellipse:'Ellipse'}[b.dataset.tool];tile(grid,label,icons.svg(b.dataset.tool),()=>selectTool(b),'Draw manually')}
 const ready=el('div','visualGrid');root.append(el('h3','','Insert ready-made shape'),ready);
 for(const entry of sketch.catalog.filter(e=>e.body&&!['Line','Arrow / vector','Rectangle','Ellipse'].includes(e.name))){
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+entry.body+'</svg>';
   tile(ready,entry.name,svg,()=>{shapeDialog.d.close();insertSvg(svg,entry.name,1,{libraryDiagram:true,showLabels:false})})
 }
 const assist=el('div','visualGrid');root.append(el('h3','','Recognition'),assist);
 if(magic)tile(assist,'Automatic correction',magic.innerHTML,()=>{selectTool(magic);updateShape()},magic.getAttribute('aria-pressed')==='true'?'On · tap to turn off':'Off · tap to turn on');
 if(sketchButton)tile(assist,'Sketch to Shape',icons.svg('sketch'),()=>selectTool(sketchButton),'Recognise a rough drawing');
 shapeDialog.d.showModal();
}
function updateShape(){shapeLauncher.classList.toggle('active',originalTools.some(b=>b.dataset.tool===tool)||magic?.getAttribute('aria-pressed')==='true')}
const oldChoose=choose;choose=function(t){oldChoose(t);updateShape()};updateShape();
const clearAll=drawGroup.querySelector('[data-tool="clear"]');if(clearAll){clearAll.title='Clear all content on this page';clearAll.setAttribute('aria-label','Clear all content on this page');clearAll.onclick=async()=>{if(!p().items.length)return status('This page is already empty');const source=board,page=p();if(!await P4FBoardPopups.confirm({title:'Clear page?',message:'All writing, diagrams and images on this page will be removed. You can undo this.',action:'Clear page'})||board!==source||p()!==page)return;snapshot();p().items=[];choose('pen');change();status('Page cleared · Undo to restore')};icons.render(clearAll,'clearAll')}
const two=$('insert');two.title='2D images — subject and topic library';two.setAttribute('aria-label','2D images — subject and topic library');icons.render(two,'images2D');
const lib=document.querySelector('.subjectLibrary .libHead strong');if(lib)lib.textContent='2D teaching images';
const three=toolButton(insertGroup,'3D images & rotatable models','images3D',()=>openModels());two.after(three);
const modelDialog=dialog('3D images','modelLibrary');
const svgFor=(id,opts)=>core.render(id,opts);
function insertSvg(svg,name,ratio,extra={}){
 if((p().hiddenLayers||[]).includes('diagrams')){status('Show the Diagrams layer before inserting');return}
 const src=uri(svg),maxW=Math.max(40,(c.clientWidth-100)/zoom),maxH=Math.max(40,(c.clientHeight-120)/zoom);let w=Math.min(310/zoom,maxW,maxH*ratio),h=w/ratio;
 const item={type:'image',points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-h/2}],src,originalSrc:src,w,h,diagramName:name,color:'#6541b3',width:1,layer:'diagrams',...extra};snapshot();p().items.push(item);sel.select(item);change();return item
}
let previewFrame=0;
function clearPreview(){if(previewFrame){cancelAnimationFrame(previewFrame);previewFrame=0}}
modelDialog.d.addEventListener('close',clearPreview);
function openModels(){
 clearPreview();modelDialog.title.textContent='3D images';const root=modelDialog.body;root.replaceChildren();
 const filters=el('div','modelFilters'),subject=el('select'),search=el('input');search.type='search';search.placeholder='Search 3D models';search.setAttribute('aria-label','Search 3D models');subject.setAttribute('aria-label','Filter 3D models by subject');
 for(const val of ['All subjects',...new Set(Object.values(core.models).map(m=>m.subject))]){const o=el('option','',val);o.value=val;subject.append(o)}filters.append(subject,search);root.append(filters);
 const grid=el('div','visualGrid modelGrid');root.append(grid);
 function render(){grid.replaceChildren();for(const [id,m] of Object.entries(core.models)){if((subject.value!=='All subjects'&&subject.value!==m.subject)||!m.name.toLowerCase().includes(search.value.toLowerCase()))continue;tile(grid,m.name,svgFor(id),()=>editModel(id),m.subject)}
 if(!grid.children.length)grid.append(el('p','visualHint','No matching 3D model.'))}
 subject.onchange=search.oninput=render;render();if(!modelDialog.d.open)modelDialog.d.showModal()
}
function editModel(id,item=null){
 if(!Object.hasOwn(core.models,id))return;
 clearPreview();const root=modelDialog.body;root.replaceChildren();modelDialog.title.textContent=core.models[id].name+' · 3D';const page=p();
 const top=el('div','modelEditTop');if(!item)btn(top,'← All 3D models',openModels);else top.append(el('span','visualHint','Edit the selected model'));
 root.append(top);const main=el('div','modelEdit'),stage=el('div','modelStage'),controls=el('div','modelControls');stage.setAttribute('aria-label','Interactive 3D preview. Drag to rotate.');main.append(stage,controls);root.append(main);
 let opts=core.options(item?.model3D),gesture=null;const fields=new Map();
 function sync(){for(const [key,{input,value}] of fields){input.value=key==='zoom'?Math.round(opts.zoom*100):opts[key];value.textContent=key==='zoom'?Math.round(opts.zoom*100)+'%':Math.round(opts[key])+'°'}col.value=opts.color}
 function render(){clearPreview();stage.innerHTML=svgFor(id,opts);sync()}
 function schedule(){if(previewFrame)return;previewFrame=requestAnimationFrame(()=>{previewFrame=0;render()})}
 for(const [key,label,min,max] of [['yaw','Horizontal (Y)',-180,180],['pitch','Vertical (X)',-180,180],['roll','Roll (Z)',-180,180],['zoom','Preview zoom',50,165]]){
   const l=el('label','modelRange'),line=el('span','modelRangeTitle'),value=el('strong'),input=el('input');input.type='range';input.min=min;input.max=max;input.step=1;input.setAttribute('aria-label',label);line.append(el('span','',label),value);l.append(line,input);controls.append(l);fields.set(key,{input,value});input.oninput=()=>{opts[key]=key==='zoom'?Number(input.value)/100:Number(input.value);schedule()}
 }
 const col=el('input');col.type='color';col.setAttribute('aria-label','Model colour');const colorField=el('label','modelColor','Model colour');colorField.append(col);controls.append(colorField);col.oninput=()=>{opts.color=col.value;schedule()};
 const presets=el('div','modelPresets');for(const [name,o] of [['Front',{yaw:0,pitch:0,roll:0}],['Side',{yaw:90,pitch:0,roll:0}],['Top',{yaw:0,pitch:90,roll:0}],['Reset',{yaw:32,pitch:-22,roll:0,zoom:1}]])btn(presets,name,()=>{Object.assign(opts,o);render()});controls.append(presets);
 stage.onpointerdown=e=>{if(gesture||e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();stage.setPointerCapture(e.pointerId);gesture={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:opts.yaw,pitch:opts.pitch,roll:opts.roll};stage.classList.add('dragging')};
 stage.onpointermove=e=>{if(gesture?.id!==e.pointerId)return;const dx=(e.clientX-gesture.x)*.75,dy=(e.clientY-gesture.y)*.75;if(e.shiftKey)opts.roll=core.wrap(gesture.roll+dx);else{opts.yaw=core.wrap(gesture.yaw+dx);opts.pitch=core.wrap(gesture.pitch+dy)}schedule()};
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{if(gesture?.id===e.pointerId){gesture=null;stage.classList.remove('dragging');render()}};
 const foot=el('div','modelFoot');foot.append(el('span','visualHint','Drag to orbit. Use all three axes for full rotation.'));
 btn(foot,item?'Apply orientation':'Insert 3D model',()=>{
  if(page!==p()){modelDialog.d.close();status('Board page changed — reopen 3D images');return}
  const model3D={id,...core.options(opts)},svg=svgFor(id,model3D),src=uri(svg);
  if(item){if(sel.current()!==item||item.locked){modelDialog.d.close();return status('Select an unlocked 3D model')}sel.mutate(i=>{images.delete(i.src);i.src=i.originalSrc=src;i.model3D=model3D;delete i.colourMap});modelDialog.d.close();status('3D orientation updated')}
  else if(insertSvg(svg,core.models[id].name,360/280,{model3D})){modelDialog.d.close();status('3D model inserted · select it to rotate again')}
 },'visualPrimary');root.append(foot);render();if(!modelDialog.d.open)modelDialog.d.showModal()
}
function railCaption(b,text){if(!b)return;b.classList.add('visualRailLabel');b.append(el('span','visualRailCaption',text))}
railCaption(shapeLauncher,'Shapes');railCaption(two,'2D');railCaption(three,'3D');railCaption(clearAll,'Clear all');railCaption(drawGroup.querySelector('[data-tool="lasso"]'),'Area');
const old3D=[...sel.toolbar.querySelectorAll('button')].find(b=>b.title==='3D view');
if(old3D){const run=old3D.onclick;old3D.onclick=()=>{const item=sel.current();if(item?.model3D){if(item.locked)return status('Unlock this 3D model first');editModel(item.model3D.id,item)}else run.call(old3D)};
 const priorDraw=draw;draw=function(){priorDraw();const isModel=!!sel.current()?.model3D,title=isModel?'Rotate 3D model':'3D view';if(old3D.title!==title){old3D.title=title;old3D.setAttribute('aria-label',title);icons.render(old3D,isModel?'rotate3D':'obj3D')}}}
})();
