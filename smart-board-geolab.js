/* GeoLab 3D — client-side only: open data, no credentials, no paid fallback. */
(()=>{
'use strict';
const C=window.P4FGeoLabCore, icons=window.P4FBoardIcons, selection=window.P4FBoardSelection;
if(!C||!icons||!selection)return;
const CDN='https://unpkg.com/maplibre-gl@5.24.0/dist/';
const MAP_STYLE='https://tiles.openfreemap.org/styles/liberty';
const DEM='https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png';
const BOUNDARY_BASE='https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/';
const SAT=(date)=>'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/'+date+'/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg';
const SOURCE='Map: OpenFreeMap · © OpenStreetMap contributors · OpenMapTiles';
const TERRAIN='Elevation: Mapzen Terrain Tiles / SRTM and other public DEM sources (AWS Open Data)';
const BOUNDARY='Boundaries: geoBoundaries · DataMeet (CC BY 2.5 IN, ADM1 labelled 2011) · Pathways Data/LGD (ODbL, districts 2021)';
const NASA='Imagery: NASA EOSDIS GIBS / MODIS Terra';
const el=(tag,cls='',t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
const button=(root,label,fn,cls='')=>{const n=el('button',cls,label);n.type='button';n.onclick=fn;root.append(n);return n};
const label=(root,t,control)=>{const wrap=el('label','geo-field');wrap.append(el('span','',t),control);root.append(wrap);return control};
const option=(name,value)=>new Option(name,value);
const fc=features=>({type:'FeatureCollection',features});
const line=(ps,properties={})=>({type:'Feature',properties,geometry:{type:'LineString',coordinates:ps}});
const pt=(p,properties={})=>({type:'Feature',properties,geometry:{type:'Point',coordinates:p}});
let rendererPromise=null,boundaryCache={};
function renderer(){
 if(window.maplibregl?.Map)return Promise.resolve(window.maplibregl);
 if(rendererPromise)return rendererPromise;
 rendererPromise=new Promise((resolve,reject)=>{
  if(!document.getElementById('geo-maplibre-css')){let css=el('link');css.id='geo-maplibre-css';css.rel='stylesheet';css.href=CDN+'maplibre-gl.css';document.head.append(css)}
  const script=el('script');script.src=CDN+'maplibre-gl.js';script.async=true;document.head.append(script);
  const timer=setTimeout(()=>{script.remove();reject(Error('The free map library did not load. Check the connection and retry.'))},16000);
  script.onload=()=>{clearTimeout(timer);window.maplibregl?.Map?resolve(window.maplibregl):reject(Error('Map renderer unavailable.'))};
  script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('The free map library could not be loaded.'))};
 }).catch(e=>{rendererPromise=null;throw e});return rendererPromise;
}
function boundary(level){
 if(boundaryCache[level])return boundaryCache[level];
 boundaryCache[level]=(async()=>{const response=await fetch(BOUNDARY_BASE+level+'/geoBoundaries-IND-'+level+'_simplified.geojson',{signal:AbortSignal.timeout(23000)});if(!response.ok)throw Error('Boundary service unavailable');const raw=await response.text();if(raw.length>30e6)throw Error('Boundary file exceeds device limit');const records=C.records(JSON.parse(raw));if(!records.length)throw Error('Boundary data unavailable');return records})().catch(e=>{delete boundaryCache[level];throw e});return boundaryCache[level];
}
const dialog=el('dialog','geo-dialog');dialog.setAttribute('aria-label','GeoLab 3D');document.body.append(dialog);
let active=null;
function stopSession(){if(!active)return;const s=active;active=null;s.stopMotion();s.map?.remove();s.map=null}
dialog.addEventListener('close',()=>{if(!dialog.open)stopSession()});
const access=()=>document.documentElement.classList.contains('sb-authorized')&&!!window.P4FBoardUserId;
function open(existing=null){
 if(!access())return;if(existing?.locked)return status('Unlock the map to edit it');
 stopSession();const state=C.cleanState(existing?.geoLab),session={map:null,stopMotion:()=>{},owner:board.id,page:p(),uid:window.P4FBoardUserId,existing};active=session;
 const current=()=>active===session&&dialog.open&&access()&&session.uid===window.P4FBoardUserId;
 dialog.replaceChildren(P4FBoardPopups.header(dialog,'GeoLab 3D','sb-popup-head geo-head'));const body=el('div','geo-body');dialog.append(body);
 const top=el('div','geo-top'),nav=el('div','geo-nav'),tools=el('div','geo-tools'),viewport=el('div','geo-viewport'),mapEl=el('div','geo-map'),aside=el('div','geo-info'),footer=el('div','geo-footer');body.append(top,nav,tools,viewport,footer);viewport.append(mapEl,aside);
 const searchWrap=el('div','geo-search'),search=el('input');search.type='search';search.placeholder='Find hills, rivers, cities, states or districts';search.setAttribute('aria-label','Search GeoLab places');const searchResults=el('div','geo-results');searchResults.hidden=true;searchWrap.append(search,searchResults);top.append(searchWrap);
 const world=button(top,'World',()=>goWorld()),india=button(top,'India',()=>goIndia(),'geo-primary');world.title='Return to the world map';india.title='Return to the India map';
 const stateSelect=label(nav,'State / UT',el('select')),districtSelect=label(nav,'District',el('select')),mode=label(nav,'Map',el('select'));
 mode.append(option('Political / roads','map'),option('NASA satellite','satellite'));mode.value=state.mode==='dated'?'satellite':state.mode;
 const date=label(nav,'Imagery date',el('input'));date.type='date';date.min='2000-02-25';date.max=new Date(Date.now()-86400000).toISOString().slice(0,10);date.value=state.date;date.disabled=mode.value!=='satellite';
 const info=el('p','geo-message','Loading open-source map…');info.setAttribute('role','status');aside.append(info);
 const placeInfo=el('div','geo-place-info');placeInfo.hidden=true;aside.append(placeInfo);
 const profile=el('div','geo-profile');profile.hidden=true;aside.append(profile);
 const activity=el('p','geo-activity');activity.hidden=true;aside.append(activity);
 const terrainBtn=button(tools,'3D terrain',()=>setTerrain(!state.terrain),'geo-primary');terrainBtn.setAttribute('aria-pressed',String(state.terrain));
 const orbitBtn=button(tools,'360° rotate',()=>orbit());const flyBtn=button(tools,'Flyover',()=>fly());const northBtn=button(tools,'North',()=>{stopMotion();m()?.easeTo({bearing:0,pitch:state.terrain?55:0,duration:700})});
 const labelBtn=button(tools,'Labels',()=>{state.labels=!state.labels;applyLabels();labelBtn.setAttribute('aria-pressed',String(state.labels))});labelBtn.setAttribute('aria-pressed',String(state.labels));
 const measureBtn=button(tools,'Measure',()=>changeTool('measure'));const markBtn=button(tools,'Mark place',()=>changeTool('mark'));const drawBtn=button(tools,'Draw route',()=>changeTool('draw'));const quizBtn=button(tools,'Map quiz',()=>startQuiz());
 const clearBtn=button(tools,'Clear marks',()=>{state.annotations=[];state.measure=[];state.draw=[];profile.hidden=true;refreshOverlays();activity.hidden=true;changeTool('')});
 const color=label(tools,'Colour region',el('input'));color.type='color';color.value='#8656c9';color.title='Colour selected state or district';color.onchange=()=>{const id=state.districtId||state.stateId;if(!id){say('Select a state or district with loaded boundaries first.');return}state.colors[id]=color.value;refreshOverlays()};
 const clearColor=button(tools,'Reset colour',()=>{const id=state.districtId||state.stateId;delete state.colors[id];refreshOverlays()});
 const exaggeration=label(tools,'Relief ×',el('select'));for(const v of [1,1.5,2,3])exaggeration.add(option(String(v),String(v)));exaggeration.value=String(state.exaggeration);exaggeration.onchange=()=>{state.exaggeration=+exaggeration.value;if(state.terrain)setTerrain(true,false)};
 const save=button(footer,existing?'Update saved map':'Save map to page',()=>saveMap(),'geo-primary');save.disabled=true;const elevation=button(footer,'Elevation profile',()=>showProfile());const retry=button(footer,'Retry connection',()=>{dialog.close();open(existing)});retry.hidden=true;
 const fallback=button(footer,'Offline classroom maps',()=>{dialog.close();$('insert').click()});const source=el('details','geo-sources');source.append(el('summary','','Data & credits'));const refs=el('div','geo-credits');
 for(const [txt,url] of [[SOURCE,'https://openfreemap.org/'],[TERRAIN,'https://github.com/tilezen/joerd/blob/master/docs/attribution.md'],[BOUNDARY,'https://www.geoboundaries.org/api'],[NASA,'https://nasa-gibs.github.io/gibs-api-docs/']]){const a=el('a','',txt);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}refs.append(el('small','','Free public services may be unavailable or change terms. Boundaries are dated reference data, not an official legal boundary statement. Satellite images may have clouds and are coarse at local zoom. The 3D surface is elevation, not street-level photography.'));source.append(refs);footer.append(source);
 let ready=false,states=[],districts=[],stateRows=[],districtRows=[],statePending=false,districtPending=false,selectedState=null,selectedDistrict=null,selectedPlace=C.places.find(x=>x.id===state.placeId)||null,tool='',quiz=null,raf=0,motionId=0,popup=null,errorOnce=false,labelLayers=[];
 const m=()=>session.map;
 const say=t=>{if(current())info.textContent=t};
 const motionReduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mapReady=()=>current()&&ready&&!!m();
 function stopMotion(){motionId++;cancelAnimationFrame(raf);if(m())m().stop();orbitBtn.textContent='360° rotate';flyBtn.textContent='Flyover'}
 session.stopMotion=stopMotion;
 function setControls(){for(const b of [terrainBtn,orbitBtn,flyBtn,northBtn,labelBtn,measureBtn,markBtn,drawBtn,quizBtn,clearBtn,clearColor,elevation,world,india])b.disabled=!ready;exaggeration.disabled=!ready||!state.terrain;save.disabled=!ready;mode.disabled=!ready;date.disabled=!ready||mode.value!=='satellite';color.disabled=!ready}
 setControls();
 function goWorld(){if(!mapReady())return;stopMotion();clearFocus();state.india=false;state.terrain=false;setTerrain(false,false);try{m().setProjection?.({type:'globe'})}catch{}m().easeTo({center:[20,10],zoom:1.5,bearing:0,pitch:0,duration:800});refreshOverlays();say('World map — choose India or search for a listed place.')}
 function goIndia(){if(!mapReady())return;stopMotion();clearFocus();state.india=true;state.terrain=false;setTerrain(false,false);try{m().setProjection?.({type:'mercator'})}catch{}m().fitBounds([[68,7],[97.4,36.7]],{padding:38,maxZoom:4.6,bearing:0,pitch:0,duration:800});refreshOverlays();loadStates();say('Choose a state, district or geographical feature.')}
 function clearFocus(){selectedState=null;selectedDistrict=null;selectedPlace=null;state.stateId=state.districtId=state.placeId='';state.title='GeoLab map';districtRows=[];stateSelect.value='';districtSelect.value='';updateSelects();placeInfo.hidden=true;popup?.remove()}
 function updateSelects(){
  const selected=state.stateId;stateSelect.replaceChildren(option(statePending?'Loading states…':'Select state / UT',''),...stateRows.map(x=>option(x.name,x.id)));
  stateSelect.value=selected;stateSelect.disabled=!stateRows.length||!state.india;
  const dist=state.districtId;districtSelect.replaceChildren(option(districtPending?'Loading districts…':'Select district',''),...districtRows.map(x=>option(x.name,x.id)));districtSelect.value=dist;districtSelect.disabled=!selectedState||!districtRows.length;
 }
 function showState(row,zoomTo=true){
  if(!row)return;stopMotion();state.india=true;selectedState=row;state.stateId=row.id;selectedDistrict=null;state.districtId='';selectedPlace=null;state.placeId='';state.title=row.name;placeInfo.hidden=true;popup?.remove();districtRows=[];
  if(zoomTo&&mapReady()){try{m().setProjection?.({type:'mercator'})}catch{};state.terrain?setTerrain(true,false):m().easeTo({pitch:0,bearing:0,duration:0});row.bounds?m().fitBounds(row.bounds,{padding:45,maxZoom:8,duration:800}):m().flyTo({center:row.center,zoom:7,duration:1000})}
  refreshOverlays();updateSelects();loadDistricts(row);say('Selected '+row.name+'. Choose a district or search for a feature.');
 }
 function showDistrict(row,zoomTo=true){if(!row)return;stopMotion();selectedDistrict=row;state.districtId=row.id;selectedPlace=null;state.placeId='';state.title=row.name+' district';popup?.remove();placeInfo.hidden=true;updateSelects();refreshOverlays();if(zoomTo&&mapReady()){row.bounds?m().fitBounds(row.bounds,{padding:48,maxZoom:11,duration:900}):m().flyTo({center:row.center,zoom:10,duration:900})}say('Selected '+row.name+' district. Tap 3D terrain to explore its relief.')}
 const fallbackStates=()=>C.states.map(x=>({...x,id:'fallback:'+C.norm(x.name)})).sort((a,b)=>a.name.localeCompare(b.name));
 const fallbackDistricts=row=>C.districtFallback.filter(x=>C.norm(x.state)===C.norm(row?.name)).map(x=>({...x,id:'fallback:'+C.norm(x.state)+':'+C.norm(x.name)}));
 async function loadStates(){
  if(!current()||statePending)return;
  if(states.length){stateRows=states;updateSelects();return}
  stateRows=fallbackStates();if(state.stateId&&!selectedState){selectedState=stateRows.find(r=>r.id===state.stateId)||null;if(selectedState)loadDistricts(selectedState,true)}statePending=true;updateSelects();
  try{const rows=await boundary('ADM1');if(!current())return;states=rows.sort((a,b)=>a.name.localeCompare(b.name));stateRows=states;
   if(selectedState||state.stateId){const prior=selectedState?.name||String(state.stateId).replace('fallback:','');const next=states.find(r=>r.id===state.stateId)||states.find(r=>C.norm(r.name)===C.norm(prior));if(next){selectedState=next;state.stateId=next.id;loadDistricts(next,true)}}
   refreshOverlays();
  }catch(e){if(current())say('State boundary download unavailable. Approximate state centers remain available.')}
  finally{if(current()){statePending=false;updateSelects()}}
 }
 async function loadDistricts(row,restoring=false){
  if(!current()||!row)return;const wanted=state.districtId;districtPending=true;districtRows=fallbackDistricts(row);if(!restoring)state.districtId='';updateSelects();
  try{const all=districts.length?districts:await boundary('ADM2');if(!current()||selectedState?.id!==row.id)return;districts=all;districtRows=C.districtsIn(row,all);if(!districtRows.length)districtRows=fallbackDistricts(row);if(wanted&&restoring){const match=districtRows.find(r=>r.id===wanted);if(match){selectedDistrict=match;state.districtId=match.id}}refreshOverlays()}
  catch(e){if(current()&&selectedState?.id===row.id)say('District boundaries unavailable. Example district centers are shown where available.')}
  finally{if(current()&&selectedState?.id===row.id){districtPending=false;updateSelects()}}
 }
 stateSelect.onchange=()=>showState(stateRows.find(r=>r.id===stateSelect.value));
 districtSelect.onchange=()=>showDistrict(districtRows.find(r=>r.id===districtSelect.value));
 function baseData(){
  const map=m();if(!map||!ready)return;
  if(mode.value==='satellite'){
   const valid=/^\d{4}-\d{2}-\d{2}$/.test(date.value)&&date.value>=date.min&&date.value<=date.max;if(!valid){say('Choose an available imagery date between 2000 and yesterday.');return}
   state.mode='satellite';state.date=date.value;
   if(map.getLayer('geo-nasa'))map.removeLayer('geo-nasa');if(map.getSource('geo-nasa'))map.removeSource('geo-nasa');
   map.addSource('geo-nasa',{type:'raster',tiles:[SAT(state.date)],tileSize:256,maxzoom:9,attribution:NASA});
   const before=labelLayers.find(id=>map.getLayer(id))||(map.getLayer('geo-states-fill')?'geo-states-fill':undefined);
   map.addLayer({id:'geo-nasa',type:'raster',source:'geo-nasa',paint:{'raster-opacity':1}},before);date.disabled=false;
   say('NASA dated satellite imagery · coarse resolution; cloud cover and missing scenes are possible.');
  }else{state.mode='map';date.disabled=true;if(map.getLayer('geo-nasa'))map.removeLayer('geo-nasa');if(map.getSource('geo-nasa'))map.removeSource('geo-nasa');say('Political/road map with public OpenStreetMap data.')}
  applyLabels();
 }
 mode.onchange=baseData;date.onchange=()=>{if(mode.value==='satellite')baseData()};
 function applyLabels(){const map=m();if(!ready||!map)return;for(const layer of labelLayers)if(map.getLayer(layer))map.setLayoutProperty(layer,'visibility',state.labels?'visible':'none');labelBtn.setAttribute('aria-pressed',String(state.labels))}
 function setTerrain(on,animate=true){
  if(!mapReady())return;const map=m();stopMotion();state.terrain=!!on;terrainBtn.setAttribute('aria-pressed',String(on));terrainBtn.textContent=on?'2D view':'3D terrain';exaggeration.disabled=!on;
  if(on){try{map.setProjection?.({type:'mercator'})}catch{};if(!map.getSource('geo-dem'))map.addSource('geo-dem',{type:'raster-dem',tiles:[DEM],encoding:'terrarium',tileSize:256,maxzoom:15,attribution:TERRAIN});map.setTerrain({source:'geo-dem',exaggeration:state.exaggeration});if(animate)map.easeTo({pitch:60,zoom:Math.max(map.getZoom(),6),duration:900});say('3D elevation enabled. Drag or use 360° rotate. Relief multiplier '+state.exaggeration+'×.')}
  else{map.setTerrain(null);map.easeTo({pitch:0,duration:animate?700:0});say('2D map mode.')}
 }
 function setupLayers(){
  const map=m();labelLayers=(map.getStyle()?.layers||[]).filter(l=>l.type==='symbol').map(l=>l.id);
  for(const id of ['geo-states','geo-districts','geo-focus','geo-trail','geo-points','geo-draw','geo-measure'])map.addSource(id,{type:'geojson',data:C.empty()});
  for(const [id,sourceId,paint] of [
   ['geo-states-fill','geo-states',{'fill-color':['get','color'],'fill-opacity':.15}],
   ['geo-districts-fill','geo-districts',{'fill-color':['get','color'],'fill-opacity':.19}],
   ['geo-focus-fill','geo-focus',{'fill-color':['get','color'],'fill-opacity':.33}]])map.addLayer({id,type:'fill',source:sourceId,paint});
  for(const [id,sourceId,col,width] of [['geo-states-line','geo-states','#573092',1.4],['geo-districts-line','geo-districts','#7a51ae',.9],['geo-focus-line','geo-focus','#7033b9',3],['geo-trail-line','geo-trail','#ffbb23',3],['geo-draw-line','geo-draw','#e6417b',4],['geo-measure-line','geo-measure','#087f83',3]])map.addLayer({id,type:'line',source:sourceId,paint:{'line-color':col,'line-width':width,...(id==='geo-trail-line'?{'line-dasharray':[3,2]}:{})},layout:{'line-cap':'round','line-join':'round'}});
  map.addLayer({id:'geo-points-circle',type:'circle',source:'geo-points',paint:{'circle-radius':7,'circle-color':'#7033b9','circle-stroke-width':2,'circle-stroke-color':'#fff'}});
 }
 function refreshOverlays(){
  if(!mapReady())return;
  const map=m(),set=(id,data)=>map.getSource(id)?.setData(data);
  set('geo-states',C.geojson(state.india?states:[],state.colors));
  set('geo-districts',C.geojson(state.india?districtRows:[],state.colors));
  set('geo-focus',C.geojson([selectedDistrict||selectedState].filter(Boolean),state.colors));
  set('geo-trail',fc(selectedPlace?.route?[line(selectedPlace.route,{name:'Approximate geography guide'})]:[]));
  set('geo-points',fc(state.annotations.map(a=>pt(a.point,{label:a.label})).concat(selectedPlace&&!quiz?[pt(selectedPlace.view||selectedPlace.center,{label:selectedPlace.name})]:[])));
  set('geo-draw',fc(state.draw.length>1?[line(state.draw)]:[]));set('geo-measure',fc(state.measure.length>1?[line(state.measure)]:[]));
 }
 function placeCard(place){
  selectedPlace=place;state.placeId=place.id;state.title=place.name;placeInfo.replaceChildren(el('strong','',place.name),el('small','',place.region),el('p','',place.desc||'Approximate teaching viewpoint.'));
  if(place.source){const a=el('a','','Teaching reference');a.href=place.source;a.target='_blank';a.rel='noopener noreferrer';placeInfo.append(a)}
  button(placeInfo,'Explore in 3D',()=>localTerrain(place),'geo-primary');if(place.bounds)button(placeInfo,'View entire range',()=>{stopMotion();m()?.fitBounds(place.bounds,{padding:42,bearing:0,pitch:0,duration:850})});
  placeInfo.hidden=false;refreshOverlays();
 }
 function pinPopup(place){
  if(!mapReady())return;popup?.remove();const card=el('div','geo-popup');card.append(el('strong','',place.name),el('small','',place.region),el('p','',place.desc||'Teaching location'));
  button(card,'Explore 3D',()=>{popup?.remove();localTerrain(place)},'geo-primary');popup=new window.maplibregl.Popup({closeButton:true,closeOnClick:false,maxWidth:'280px'}).setLngLat(place.view||place.center).setDOMContent(card).addTo(m());
 }
 function showPlace(place){
  if(!mapReady())return;stopMotion();clearFocus();try{m().setProjection?.({type:'mercator'})}catch{};state.india=place.center[0]>68&&place.center[0]<98&&place.center[1]>7&&place.center[1]<36;placeCard(place);updateSelects();if(state.india)loadStates();
  if(place.bounds){setTerrain(false,false);m().fitBounds(place.bounds,{padding:44,pitch:0,bearing:0,duration:950});say('Whole range located. Tap Explore in 3D to zoom to a representative hill section.')}
  else{m().flyTo({center:place.center,zoom:place.zoom,pitch:state.terrain?60:0,duration:950});say('Located '+place.name+'. Open 3D terrain to examine it.')}
  pinPopup(place);search.value=place.name;searchResults.hidden=true;
 }
 function localTerrain(place){if(!mapReady())return;popup?.remove();setTerrain(true,false);m().flyTo({center:place.view||place.center,zoom:place.localZoom||Math.max(place.zoom,9),pitch:65,bearing:-35,duration:1400});say('3D relief of '+place.name+'. Use 360° rotate to orbit the map center.')}
 function doSearch(){
  const q=C.norm(search.value);searchResults.replaceChildren();
  const list=C.find(search.value);for(const place of list.slice(0,12)){const b=button(searchResults,place.name,()=>showPlace(place));b.append(el('small','',place.region))}
  if(q){for(const row of stateRows.filter(x=>C.norm(x.name).includes(q)).slice(0,5))button(searchResults,row.name+' · state / UT',()=>{searchResults.hidden=true;showState(row)});
   const all=districts.length?districts:districtRows;for(const row of all.filter(x=>C.norm(x.name).includes(q)).slice(0,8))button(searchResults,row.name+' · district',()=>{searchResults.hidden=true;const parent=states.find(r=>C.contains(r.geometry,row.center));if(parent){selectedState=parent;state.stateId=parent.id;state.india=true;districtRows=C.districtsIn(parent,districts)}showDistrict(row)})}
  if(!searchResults.children.length)searchResults.append(el('p','','No matching catalog entry. Pan the map or choose state/district.'));
  searchResults.hidden=false;
 }
 search.oninput=doSearch;search.onfocus=doSearch;search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();searchResults.querySelector('button')?.click()}if(e.key==='Escape'){searchResults.hidden=true;e.stopPropagation()}};
 top.addEventListener('focusout',e=>{if(!searchWrap.contains(e.relatedTarget))searchResults.hidden=true});
 function orbit(){
  if(!mapReady())return;if(orbitBtn.textContent==='Stop rotation'){stopMotion();return}
  if(!state.terrain)setTerrain(true,false);const map=m();stopMotion();popup?.remove();map.setPitch(62);orbitBtn.textContent='Stop rotation';const id=++motionId,start=performance.now(),initial=map.getBearing();let last=0;
  if(motionReduced()){map.setBearing(initial+90);orbitBtn.textContent='360° rotate';say('Reduced-motion mode: view rotated 90°. Use the control again to continue.');return}
  const tick=t=>{if(!mapReady()||motionId!==id)return;const fraction=Math.min(1,(t-start)/14000);if(t-last>45||fraction===1){map.setBearing(initial+360*fraction);last=t}if(fraction<1)raf=requestAnimationFrame(tick);else{orbitBtn.textContent='360° rotate';say('360° terrain rotation completed.')}};raf=requestAnimationFrame(tick)
 }
 function fly(){
  if(!mapReady())return;if(flyBtn.textContent==='Stop flyover'){stopMotion();return}if(!selectedPlace){say('Select a geographical feature first.');return}if(!selectedPlace.route){localTerrain(selectedPlace);return}
  if(motionReduced()){localTerrain(selectedPlace);return}
  const place=selectedPlace;setTerrain(true,false);stopMotion();popup?.remove();const id=++motionId;flyBtn.textContent='Stop flyover';let i=0;function next(){if(!mapReady()||motionId!==id)return;if(i>=place.route.length){flyBtn.textContent='Flyover';say('Approximate regional flyover completed.');return}m().once('moveend',next);m().flyTo({center:place.route[i++],zoom:9,pitch:55,bearing:25,duration:2200,essential:false})}next()
 }
 function changeTool(nextTool){tool=tool===nextTool?'':nextTool;for(const [b,t] of [[measureBtn,'measure'],[markBtn,'mark'],[drawBtn,'draw']])b.setAttribute('aria-pressed',String(tool===t));if(tool){stopMotion();popup?.remove();if(tool==='measure'){state.measure=[];profile.hidden=true;say('Tap two or more points to measure straight-line segments (not road distance).')}if(tool==='mark')say('Tap a location to place a labelled classroom pin.');if(tool==='draw'){state.draw=[];say('Tap locations to draw a route or boundary guide.')}}refreshOverlays()}
 function startQuiz(){
  if(!mapReady())return;stopMotion();clearFocus();quiz=C.places[Math.floor(Math.random()*C.places.length)];tool='quiz';refreshOverlays();popup?.remove();activity.hidden=false;activity.textContent='Map quiz: Locate '+quiz.name+' by tapping the map. A regional answer is accepted.';state.india=false;updateSelects();refreshOverlays();say('Quiz mode: choose the approximate geographical region.');
 }
 function mapClick(event){
  if(!mapReady())return;const pos=[event.lngLat.lng,event.lngLat.lat],q=[((pos[0]+180)%360+360)%360-180,pos[1]];
  if(tool==='quiz'&&quiz){const d=C.distance(q,quiz.center),place=quiz;quiz=null;tool='';activity.hidden=false;activity.textContent=(d<=160?'Good regional answer':'The selected point is about '+Math.round(d)+' km away')+'. Reference location: '+place.name;showPlace(place);return}
  if(tool==='measure'){if(state.measure.length>=20){say('Maximum 20 points. Clear marks to measure again.');return}state.measure.push(q);refreshOverlays();activity.hidden=false;activity.textContent='Straight-line total: '+C.lineLength(state.measure).toFixed(1)+' km';return}
  if(tool==='draw'){if(state.draw.length>=150){say('Maximum 150 route points. Clear marks to begin again.');return}state.draw.push(q);refreshOverlays();return}
  if(tool==='mark'){if(state.annotations.length>=40){say('Maximum 40 annotated points.');return}const box=el('div','geo-popup');box.append(el('strong','','Add classroom marker'));const input=el('input');input.placeholder='Marker label';input.maxLength=80;box.append(input);button(box,'Add marker',()=>{if(current()){state.annotations.push({point:q,label:input.value.trim()||'Classroom marker'});refreshOverlays();popup?.remove();say('Marker added. Tap it to read the label.')}},'geo-primary');popup?.remove();popup=new window.maplibregl.Popup({maxWidth:'250px'}).setLngLat(q).setDOMContent(box).addTo(m());return}
  const hit=m().queryRenderedFeatures(event.point,{layers:['geo-points-circle','geo-districts-fill','geo-states-fill'].filter(x=>m().getLayer(x))});const feature=hit[0];
  if(feature?.layer?.id==='geo-districts-fill'){const row=districtRows.find(r=>r.id===feature.properties.id);if(row){showDistrict(row);return}}
  if(feature?.layer?.id==='geo-states-fill'){const row=states.find(r=>r.id===feature.properties.id);if(row){showState(row);return}}
  const box=el('div','geo-popup'),name=feature?.properties?.label||'Selected location';box.append(el('strong','',name),el('p','',q[1].toFixed(4)+'°, '+q[0].toFixed(4)+'°'));if(state.terrain){const h=m().queryTerrainElevation?.(q);if(Number.isFinite(h))box.append(el('small','','Approx. elevation '+Math.round(h/state.exaggeration)+' m above sea level'))}
  button(box,'Explore here in 3D',()=>{popup?.remove();setTerrain(true,false);m().flyTo({center:q,zoom:Math.max(m().getZoom(),10),pitch:65,duration:1000})},'geo-primary');popup?.remove();popup=new window.maplibregl.Popup({maxWidth:'230px'}).setLngLat(q).setDOMContent(box).addTo(m());
 }
 function showProfile(){
  if(!mapReady()||state.measure.length<2){say('Use Measure and tap at least two points first.');return}
  if(!state.terrain){setTerrain(true,false);say('Terrain is loading. Keep measurement endpoints visible, then press Elevation profile again.');return}
  const points=C.sampleLine(state.measure[0],state.measure.at(-1)),vals=points.map(q=>{const e=m().queryTerrainElevation?.(q);return Number.isFinite(e)?e/state.exaggeration:null});
  profile.replaceChildren(el('strong','','Elevation profile · first to last point'));profile.hidden=false;
  if(vals.some(x=>x===null)){profile.append(el('p','','Terrain data is not loaded along the full transect. Zoom to keep both ends visible and retry.'));return}
  const min=Math.min(...vals),max=Math.max(...vals),span=Math.max(10,max-min),width=260,height=92;const canvas=el('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');ctx.fillStyle='#f4edff';ctx.fillRect(0,0,width,height);ctx.strokeStyle='#7033b9';ctx.lineWidth=2;ctx.beginPath();vals.forEach((v,i)=>{const x=8+i*(width-16)/(vals.length-1),y=height-8-(v-min)*(height-16)/span;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();profile.append(canvas,el('small','',Math.round(min)+' – '+Math.round(max)+' m · approximate DEM values, unexaggerated'));
 }
 async function saveMap(){
  if(!mapReady())return;if(board.id!==session.owner||p()!==session.page||session.uid!==window.P4FBoardUserId){say('The active notebook changed. Reopen GeoLab from the required page.');return}
  if((p().hiddenLayers||[]).includes('diagrams')||(p().lockedLayers||[]).includes('diagrams')){say('Show and unlock the diagrams layer before saving.');return}
  stopMotion();popup?.remove();if(!m().areTilesLoaded()){say('Wait for the visible tiles to finish loading before saving.');return}
  try{
   const map=m(),cn=map.getCanvas(),scale=Math.min(1,1000/cn.width,650/cn.height),width=Math.round(cn.width*scale),h=Math.round(cn.height*scale),canvas=el('canvas');canvas.width=width;canvas.height=h+70;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(cn,0,0,width,h);
   ctx.fillStyle='#3c2862';ctx.font='bold 13px system-ui';ctx.fillText(state.title,8,h+15,width-16);ctx.font='10px system-ui';ctx.fillText(SOURCE,8,h+30,width-16);ctx.fillText(TERRAIN,8,h+43,width-16);ctx.fillText('geoBoundaries / DataMeet CC BY 2.5 IN / Pathways Data & LGD ODbL; '+(state.mode==='satellite'?'NASA GIBS '+state.date:'reference boundaries'),8,h+56,width-16);
   const src=canvas.toDataURL('image/jpeg',.84);if(src.length>1200000)throw Error('Map image is too large; zoom out and try again.');
   const q=map.getCenter(),meta=C.cleanState({...state,center:[q.lng,q.lat],zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing()});
   if(existing){if(selection.current()!==existing||!p().items.includes(existing)||existing.locked)throw Error('Select the saved map again to update it.');selection.mutate(i=>{i.src=src;i.originalSrc=src;i.geoLab=meta;i.diagramName=meta.title;i.h=i.w*canvas.height/canvas.width})}
   else{const w=Math.min(c.clientWidth*.65,620)/zoom,h=w*canvas.height/canvas.width;const item={type:'image',src,originalSrc:src,diagramName:meta.title,geoLab:meta,layer:'diagrams',w,h,color:'#fff',width:1,points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight/2-oy)/zoom-h/2}]};snapshot();p().items.push(item);selection.select(item);change()}
   window.P4FBoardWorkspace?.recordAction('Save GeoLab map');dialog.close();status('Map saved to notebook · select it to reopen GeoLab')
  }catch(e){say(e.message||'Map capture failed. The free service may not support image capture.')}
 }
 dialog.showModal();
 (async()=>{try{
  const lib=await renderer();if(!current())return;const map=new lib.Map({container:mapEl,style:MAP_STYLE,center:state.center,zoom:state.zoom,pitch:state.terrain?state.pitch:0,bearing:state.bearing,maxPitch:75,maxZoom:16,attributionControl:true,canvasContextAttributes:{preserveDrawingBuffer:true},maxTileCacheSize:128});session.map=map;
  map.addControl(new lib.NavigationControl({visualizePitch:true}),'top-right');map.addControl(new lib.ScaleControl({maxWidth:100,unit:'metric'}),'bottom-left');
  map.on('error',e=>{if(!current()||errorOnce)return;errorOnce=true;retry.hidden=false;say(ready?'Some free map tiles could not load. Try another view or retry the connection.':'The public map service could not load. Retry or open the offline maps.')});
  map.on('load',()=>{
   if(!current())return;try{ready=true;setupLayers();setControls();setTerrain(state.terrain,false);if(state.terrain)map.jumpTo({pitch:state.pitch||60,bearing:state.bearing});baseData();applyLabels();refreshOverlays();loadStates();
   if(selectedPlace)placeCard(selectedPlace);
   map.on('click',mapClick);const interrupt=()=>{if(orbitBtn.textContent==='Stop rotation'||flyBtn.textContent==='Stop flyover')stopMotion()};map.on('dragstart',interrupt);map.on('rotatestart',e=>{if(e.originalEvent)interrupt()});map.on('zoomstart',e=>{if(e.originalEvent)interrupt()});
   map.resize();say('Choose India → state → district, or search for Aravalli Hills. All map data uses free public services.');}catch(e){ready=false;setControls();retry.hidden=false;say('Map setup failed. Retry or use offline classroom maps.')}
  });setTimeout(()=>{if(current()&&!ready){retry.hidden=false;say('Map loading is taking longer than expected. Use retry or offline classroom maps.')}},18000)
 }catch(e){if(current()){retry.hidden=false;say(e.message||'WebGL map unavailable. Use offline classroom maps.')}}})();
}
window.P4FGeoLab={open};
const rail=document.querySelector('.sb-tool-categories')||document.querySelector('.studioRail');
if(rail){const b=el('button','sb-group-trigger sb-labelled-tool');b.type='button';b.title='GeoLab 3D';b.dataset.toolCaption='GeoLab';b.setAttribute('aria-label','GeoLab 3D');icons.render(b,'objMap');b.onclick=()=>open();const exit=rail.querySelector('.sb-toolbar-exit');exit?rail.insertBefore(b,exit):rail.append(b)}
const edit=selection.addControl('Reopen GeoLab map','objMap',item=>{if(item.geoLab)open(item);else status('Select a saved GeoLab map first.')});
const originalDraw=draw;draw=function(){originalDraw();edit.hidden=!selection.current()?.geoLab};edit.hidden=true;
new MutationObserver(()=>{if(!access()&&dialog.open)dialog.close()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();
