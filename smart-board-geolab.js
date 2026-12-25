/* GeoLab 3D — client-side only: open data, no credentials, no paid fallback. */
(()=>{
'use strict';
const C=window.P4FGeoLabCore, icons=window.P4FBoardIcons, selection=window.P4FBoardSelection;
if(!C||!icons||!selection)return;
const CDN='https://unpkg.com/maplibre-gl@5.24.0/dist/';
const MAP_STYLE='https://tiles.openfreemap.org/styles/liberty';
const LOCAL_STYLE=()=>({version:8,sources:{},layers:[{id:'geo-paper',type:'background',paint:{'background-color':'#eef0e7'}}]});
const DEM='https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png';
const BOUNDARY_BASE='https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/IND/';
const SAT=(date)=>'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/'+date+'/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpeg';
const DETAIL='https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/Landsat_WELD_CorrectedReflectance_TrueColor_Global_Annual/default/2000-12-01/GoogleMapsCompatible_Level12/{z}/{y}/{x}.jpeg';
const HLS=date=>'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/HLS_S30_Nadir_BRDF_Adjusted_Reflectance/default/'+date+'/GoogleMapsCompatible_Level12/{z}/{y}/{x}.png';
const SOURCE='Map: OpenFreeMap · © OpenStreetMap contributors · OpenMapTiles';
const TERRAIN='Elevation: Mapzen Terrain Tiles / SRTM and other public DEM sources (AWS Open Data)';
const BOUNDARY='Boundaries: geoBoundaries · DataMeet (CC BY 2.5 IN, ADM1 labelled 2011) · Pathways Data/LGD (ODbL, districts 2021)';
const NASA='Imagery: NASA EOSDIS GIBS / Landsat WELD, HLS Sentinel-2, MODIS Terra';
const MOUNTAINS='Mountain footprints: GMBA Mountain Inventory v2 (2022), Snethlage et al. · CC BY 4.0';
const el=(tag,cls='',t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
const button=(root,label,fn,cls='')=>{const n=el('button',cls,label);n.type='button';n.onclick=fn;root.append(n);return n};
const label=(root,t,control)=>{const wrap=el('label','geo-field');wrap.append(el('span','',t),control);root.append(wrap);return control};
const option=(name,value)=>new Option(name,value);
const fc=features=>({type:'FeatureCollection',features});
const line=(ps,properties={})=>({type:'Feature',properties,geometry:{type:'LineString',coordinates:ps}});
const pt=(p,properties={})=>({type:'Feature',properties,geometry:{type:'Point',coordinates:p}});
let rendererPromise=null,contourPromise=null,mountainsPromise=null,boundaryCache={};
function mountainBoundaries(){if(!mountainsPromise)mountainsPromise=fetch('smart-board-geolab-mountains.json?v=1').then(r=>{if(!r.ok)throw Error('Mountain dataset unavailable');return r.json()}).then(data=>C.records(data)).catch(e=>{mountainsPromise=null;throw e});return mountainsPromise}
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
function contourRenderer(lib){
 if(contourPromise)return contourPromise;
 contourPromise=new Promise((resolve,reject)=>{
  const init=()=>{try{const api=window.mlcontour?.default||window.mlcontour;if(!api?.DemSource)throw Error('Contour library unavailable');const dem=new api.DemSource({url:DEM,encoding:'terrarium',maxzoom:15,worker:true,cacheSize:70,timeoutMs:12000});dem.setupMaplibre(lib);resolve(dem)}catch(e){reject(e)}};
  if(window.mlcontour){init();return}
  const script=el('script');script.src='https://unpkg.com/maplibre-contour@0.1.0/dist/index.min.js';script.async=true;
  const timer=setTimeout(()=>{script.remove();reject(Error('Contour library timed out'))},16000);
  script.onload=()=>{clearTimeout(timer);init()};script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('Contour library could not load'))};document.head.append(script);
 }).catch(e=>{contourPromise=null;throw e});return contourPromise;
}
function boundary(level){
 if(boundaryCache[level])return boundaryCache[level];
 boundaryCache[level]=(async()=>{const url=BOUNDARY_BASE+level+'/geoBoundaries-IND-'+level+'_simplified.geojson';let response;for(const address of [url,url.replace('www.geoboundaries.org','geoboundaries.org')]){try{response=await fetch(address,{signal:AbortSignal.timeout(23000)});if(response.ok)break}catch{}}if(!response?.ok)throw Error('Boundary service unavailable');const raw=await response.text();if(raw.length>30e6)throw Error('Boundary file exceeds device limit');const records=C.records(JSON.parse(raw));if(!records.length)throw Error('Boundary data unavailable');return records})().catch(e=>{delete boundaryCache[level];throw e});return boundaryCache[level];
}
const dialog=el('dialog','geo-dialog');dialog.setAttribute('aria-label','GeoLab 3D');document.body.append(dialog);
let active=null;
function stopSession({persist=true}={}){if(!active)return;const s=active;active=null;s.stopMotion();if(persist&&s.inline)s.persist?.(true);clearTimeout(s.persistTimer);s.viewer?.dispose();s.map?.remove();s.map=null;s.inline?.remove();s.inline=null}
dialog.addEventListener('close',()=>{if(!dialog.open&&!active?.inline)stopSession()});
const access=()=>document.documentElement.classList.contains('sb-authorized')&&!!window.P4FBoardUserId;
function open(existing=null,live=false){
 if(!access())return;if(existing?.locked||(p()?.lockedLayers||[]).includes('diagrams')&&existing)return status('Unlock the map to edit it');
 stopSession();const state=C.cleanState(existing?.geoLab),session={map:null,stopMotion:()=>{},owner:board.id,page:p(),uid:window.P4FBoardUserId,existing};active=session;
 const current=()=>active===session&&(dialog.open||!!session.inline)&&access()&&session.uid===window.P4FBoardUserId;
 dialog.replaceChildren(P4FBoardPopups.header(dialog,'GeoLab 3D','sb-popup-head geo-head'));const body=el('div','geo-body');dialog.append(body);
 const top=el('div','geo-top'),nav=el('div','geo-nav'),tools=el('div','geo-tools'),viewport=el('div','geo-viewport'),mapEl=el('div','geo-map'),surface=el('div','geo-surface'),terrainEl=el('div','geo-terrain'),aside=el('div','geo-info'),footer=el('div','geo-footer'),advanced=el('details','geo-advanced');advanced.append(el('summary','','Teaching tools'),tools);body.append(top,nav,advanced,viewport,footer);surface.append(mapEl,terrainEl);terrainEl.hidden=true;viewport.append(surface,aside);
 const searchWrap=el('div','geo-search'),search=el('input');search.type='search';search.placeholder='Find hills, rivers, cities, states or districts';search.setAttribute('aria-label','Search GeoLab places');const searchResults=el('div','geo-results');searchResults.hidden=true;searchWrap.append(search,searchResults);top.append(searchWrap);
 const world=button(nav,'World',()=>goWorld()),india=button(nav,'India',()=>goIndia(),'geo-primary');world.title='Return to the world map';india.title='Return to the India map';
 const stateSelect=label(nav,'State / UT',el('select')),districtSelect=label(nav,'District',el('select')),mode=label(tools,'Map layer',el('select'));
 mode.append(option('Political / roads','map'),option('Physical relief (DEM)','relief'),option('Satellite detail · Landsat 2000','detail'),option('HLS satellite · dated 30 m','hls'),option('MODIS satellite · dated','satellite'));mode.value=state.mode==='dated'?'satellite':state.mode;
 const date=label(tools,'Imagery date',el('input'));date.type='date';date.min='2000-02-25';date.max=new Date(Date.now()-86400000).toISOString().slice(0,10);date.value=state.date;date.disabled=!['hls','satellite'].includes(mode.value);
 const info=el('p','geo-message','Loading open-source map…');info.setAttribute('role','status');aside.append(info);
 const placeInfo=el('div','geo-place-info');placeInfo.hidden=true;aside.append(placeInfo);
 const profile=el('div','geo-profile');profile.hidden=true;aside.append(profile);
 const activity=el('p','geo-activity');activity.hidden=true;aside.append(activity);
 const mapBtn=button(top,'Map',()=>showMap(),'geo-view-tab');mapBtn.setAttribute('aria-pressed','true');
 const terrainBtn=button(top,'3D view',()=>{if(window.P4FGeoTerrain){if(!sceneActive())openTerrain();else if(!sceneReady())session.viewer?.retry?.();return}if(!state.terrain){if(mode.value==='map'){mode.value='detail';baseData()}setTerrain(true)}else setTerrain(false);queueLiveSave()},'geo-view-tab');terrainBtn.setAttribute('aria-pressed',String(state.terrain));
 const contourBtn=button(top,'Contours',()=>toggleContours(!state.contours));contourBtn.setAttribute('aria-pressed',String(state.contours));
 const isolateBtn=button(tools,'Region only',()=>toggleIsolation(!state.isolate));isolateBtn.setAttribute('aria-pressed',String(state.isolate));
 const guideBtn=button(tools,'Range guide',()=>{state.guide=!state.guide;guideBtn.setAttribute('aria-pressed',String(state.guide));refreshOverlays();queueLiveSave()});guideBtn.setAttribute('aria-pressed',String(state.guide));
 const orbitBtn=button(top,'360°',()=>orbit());const flyBtn=button(tools,'Flyover',()=>fly());const northBtn=button(tools,'North',()=>{stopMotion();m()?.easeTo({bearing:0,pitch:state.terrain?55:0,duration:700})});
 const labelBtn=button(tools,'Labels',()=>{state.labels=!state.labels;applyLabels();labelBtn.setAttribute('aria-pressed',String(state.labels));queueLiveSave()});labelBtn.setAttribute('aria-pressed',String(state.labels));
 const measureBtn=button(tools,'Measure',()=>changeTool('measure'));const markBtn=button(tools,'Mark place',()=>changeTool('mark'));const drawBtn=button(tools,'Draw route',()=>changeTool('draw'));const quizBtn=button(tools,'Map quiz',()=>startQuiz());
 const clearBtn=button(tools,'Clear marks',()=>{state.annotations=[];state.measure=[];state.draw=[];profile.hidden=true;refreshOverlays();activity.hidden=true;changeTool('')});
 const color=label(tools,'Colour region',el('input'));color.type='color';color.value='#8656c9';color.title='Colour selected state or district';color.onchange=()=>{const id=selectedNatural?.id||state.districtId||state.stateId;if(!id){say('Select a state or district with loaded boundaries first.');return}state.colors[id]=color.value;refreshOverlays()};
 const clearColor=button(tools,'Reset colour',()=>{const id=selectedNatural?.id||state.districtId||state.stateId;delete state.colors[id];refreshOverlays()});
 const exaggeration=label(tools,'Relief ×',el('select'));for(const v of [1,1.5,2,3])exaggeration.add(option(String(v),String(v)));exaggeration.value=String(state.exaggeration);exaggeration.onchange=()=>{state.exaggeration=+exaggeration.value;if(state.terrain)setTerrain(true,false)};
 const saveBtn=button(footer,existing?'Update live map':'Insert live map',()=>saveMap(),'geo-primary');saveBtn.disabled=true;const elevation=button(footer,'Elevation profile',()=>showProfile());const retry=button(footer,'Retry connection',()=>{if(sceneActive()){session.viewer?.retry?.();return}dialog.close();open(existing)});retry.hidden=true;
 const fallback=button(footer,'Offline classroom maps',()=>{dialog.close();$('insert').click()});const source=el('details','geo-sources');source.append(el('summary','','Data & credits'));const refs=el('div','geo-credits');
 for(const [txt,url] of [[SOURCE,'https://openfreemap.org/'],[TERRAIN,'https://github.com/tilezen/joerd/blob/master/docs/attribution.md'],[BOUNDARY,'https://www.geoboundaries.org/api'],[MOUNTAINS,'https://doi.org/10.48601/earthenv-t9k2-1407'],[NASA,'https://nasa-gibs.github.io/gibs-api-docs/']]){const a=el('a','',txt);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}refs.append(el('small','','Free public services may be unavailable. Administrative polygons are dated reference data, not an official legal boundary statement. Contours and physical colours derive from the DEM. GMBA mountain footprints are published research delineations (2022), not legal boundaries; low ridges may be omitted. Landsat 2000 is a historical 30-m annual composite; HLS dated imagery may have missing or cloudy scenes with Landsat/DEM beneath. MODIS is coarser. The 3D surface is elevation, not street-level photography.'));source.append(refs);footer.append(source);
 let ready=false,states=[],districts=[],stateRows=[],districtRows=[],statePending=false,districtPending=false,selectedState=null,selectedDistrict=null,selectedNatural=null,selectedPlace=C.places.find(x=>x.id===state.placeId)||null,tool='',quiz=null,raf=0,motionId=0,popup=null,errorOnce=false,labelLayers=[];
 const m=()=>session.map;
 const say=t=>{if(current()){if(session.scene&&!/^(Drag the terrain|Opening real 3D|Real elevation data failed)/.test(t))return;info.textContent=t;if(session.liveStatus)session.liveStatus.textContent=t}};
 const motionReduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mapReady=()=>current()&&ready&&!!m();
 const sceneActive=()=>!!session.scene;
 const sceneReady=()=>!!session.scene&&!!session.viewer?.ready;
 const savedScene=state.scene3d?{center:state.sceneCenter,zoom:state.sceneZoom,camera:state.sceneCamera}:null;
 function showMap(){if(!session.scene){if(mapReady()&&state.terrain)setTerrain(false);mapBtn.setAttribute('aria-pressed','true');terrainBtn.setAttribute('aria-pressed','false');return}session.scene=false;state.scene3d=false;session.viewer?.stop();terrainEl.hidden=true;mapEl.hidden=false;mapBtn.setAttribute('aria-pressed','true');terrainBtn.setAttribute('aria-pressed','false');state.terrain=false;if(mapReady()){m().resize();setTerrain(false,false);const b=selectedNatural?.bounds||selectedPlace?.bounds;if(b)m().fitBounds(b,{padding:44,pitch:0,bearing:0,duration:500});else if(selectedPlace)m().flyTo({center:selectedPlace.center,zoom:selectedPlace.zoom,pitch:0,bearing:0,duration:500});else if(state.sceneCenter)m().flyTo({center:state.sceneCenter,zoom:state.sceneZoom,pitch:0,bearing:0,duration:500});if(state.contours)toggleContours(true)}else say('Map service is not ready. Search for a place to open its 3D terrain, or retry the connection.');setControls();syncLiveControls();queueLiveSave()}
 function openTerrain(place=selectedPlace,restore=null){
  if(!window.P4FGeoTerrain)return;
  const center=restore?.center||place?.view||place?.center||selectedDistrict?.center||selectedState?.center||(mapReady()?(()=>{const q=m().getCenter();return [q.lng,q.lat]})():state.center);
  if(!center){say('Search for a place first, or select a location on the map.');return}
  const z=C.clamp(restore?.zoom||place?.localZoom||Math.max(10,Math.min(13,mapReady()?m().getZoom():12)),10,13);
  stopMotion();popup?.remove();session.scene=true;state.scene3d=true;state.terrain=false;state.sceneCenter=center.slice();state.sceneZoom=z;state.title=place?.name||state.title;terrainEl.hidden=false;mapEl.hidden=true;mapBtn.setAttribute('aria-pressed','false');terrainBtn.setAttribute('aria-pressed','true');
  try{if(!session.viewer)session.viewer=window.P4FGeoTerrain.create(terrainEl,{onReady:ok=>{if(!current())return;setControls();syncLiveControls();if(ok){say('Drag the terrain to rotate; pinch or use + / − to zoom.');queueLiveSave()}},onChange:()=>{if(sceneActive())queueLiveSave()}});
   session.viewer.setContours(state.contours);setControls();syncLiveControls();session.viewer.load(center,z,place&&['aravalli','aravalli-south'].includes(place.id)?'Aravalli · Mount Abu area':state.title,restore?.camera).then(ok=>{if(!current()||!sceneActive()||state.sceneCenter[0]!==center[0]||state.sceneCenter[1]!==center[1])return;setControls();syncLiveControls();if(!ok){say('Real elevation data failed to load. Retry 3D or return to the map.');retry.hidden=false}});requestAnimationFrame(()=>{if(current()&&sceneActive())session.viewer?.resize()});say('Opening real 3D terrain of '+state.title+'…');
  }catch(e){mapEl.hidden=false;terrainEl.hidden=true;session.scene=false;state.scene3d=false;mapBtn.setAttribute('aria-pressed','true');terrainBtn.setAttribute('aria-pressed','false');say('3D graphics could not initialize on this device. The map remains available.');setControls()}
 }

 function stopMotion(){motionId++;cancelAnimationFrame(raf);if(m())m().stop();session.viewer?.stop();orbitBtn.textContent=window.P4FGeoTerrain?'360°':'360° rotate';flyBtn.textContent='Flyover';syncLiveControls()}
 session.stopMotion=stopMotion;
 function setControls(){for(const b of [isolateBtn,guideBtn,flyBtn,northBtn,labelBtn,measureBtn,markBtn,drawBtn,quizBtn,clearBtn,clearColor,elevation])b.disabled=!ready||sceneActive();for(const b of [world,india])b.disabled=!ready;mapBtn.disabled=!ready&&!sceneActive();terrainBtn.disabled=!ready&&!window.P4FGeoTerrain;orbitBtn.hidden=sceneActive()&&!!window.P4FGeoTerrain;orbitBtn.disabled=sceneActive()?!sceneReady():!ready;contourBtn.disabled=sceneActive()?!sceneReady():!ready;exaggeration.disabled=!ready||!state.terrain||sceneActive();saveBtn.disabled=sceneActive()?!sceneReady():!ready;mode.disabled=!ready||sceneActive();date.disabled=!ready||sceneActive()||!['hls','satellite'].includes(mode.value);color.disabled=!ready||sceneActive()}
 setControls();
 function goWorld(){if(!mapReady())return;showMap();stopMotion();clearFocus();toggleContours(false);mode.value='map';baseData();state.india=false;state.terrain=false;setTerrain(false,false);try{m().setProjection?.({type:'globe'})}catch{}m().easeTo({center:[20,10],zoom:1.5,bearing:0,pitch:0,duration:800});refreshOverlays();say('World map — choose India or search for a listed place.')}
 function goIndia(){if(!mapReady())return;showMap();stopMotion();clearFocus();state.india=true;state.terrain=false;setTerrain(false,false);try{m().setProjection?.({type:'mercator'})}catch{}m().fitBounds([[68,7],[97.4,36.7]],{padding:38,maxZoom:4.6,bearing:0,pitch:0,duration:800});refreshOverlays();loadStates();say('Choose a state, district or geographical feature.')}
 function clearFocus(){selectedState=null;selectedDistrict=null;selectedNatural=null;selectedPlace=null;state.stateId=state.districtId=state.placeId='';state.isolate=false;isolateBtn.setAttribute('aria-pressed','false');state.title='GeoLab map';districtRows=[];stateSelect.value='';districtSelect.value='';updateSelects();placeInfo.hidden=true;popup?.remove()}
 function updateSelects(){
  const selected=state.stateId;stateSelect.replaceChildren(option(statePending?'Loading states…':'Select state / UT',''),...stateRows.map(x=>option(x.name,x.id)));
  stateSelect.value=selected;stateSelect.disabled=!stateRows.length||!state.india;
  const dist=state.districtId;districtSelect.replaceChildren(option(districtPending?'Loading districts…':'Select district',''),...districtRows.map(x=>option(x.name,x.id)));districtSelect.value=dist;districtSelect.disabled=!selectedState||!districtRows.length;
 }
 function showState(row,zoomTo=true){
  if(!row)return;showMap();stopMotion();state.india=true;selectedState=row;state.stateId=row.id;selectedDistrict=null;state.districtId='';selectedPlace=null;selectedNatural=null;state.placeId='';state.title=row.name;state.isolate=!!row.geometry;isolateBtn.setAttribute('aria-pressed',String(state.isolate));placeInfo.hidden=true;popup?.remove();districtRows=[];
  if(zoomTo&&mapReady()){try{m().setProjection?.({type:'mercator'})}catch{};state.terrain?setTerrain(true,false):m().easeTo({pitch:0,bearing:0,duration:0});row.bounds?m().fitBounds(row.bounds,{padding:45,maxZoom:8,duration:800}):m().flyTo({center:row.center,zoom:7,duration:1000})}
  refreshOverlays();updateSelects();loadDistricts(row);say('Selected '+row.name+'. Choose a district or search for a feature.');
 }
 function showDistrict(row,zoomTo=true){if(!row)return;showMap();stopMotion();selectedDistrict=row;state.districtId=row.id;selectedPlace=null;selectedNatural=null;state.placeId='';state.title=row.name+' district';state.isolate=!!row.geometry;isolateBtn.setAttribute('aria-pressed',String(state.isolate));popup?.remove();placeInfo.hidden=true;updateSelects();refreshOverlays();if(zoomTo&&mapReady()){row.bounds?m().fitBounds(row.bounds,{padding:48,maxZoom:11,duration:900}):m().flyTo({center:row.center,zoom:10,duration:900})}say('Selected '+row.name+' district. Tap 3D terrain to explore its relief.')}
 const fallbackStates=()=>C.states.map(x=>({...x,id:'fallback:'+C.norm(x.name)})).sort((a,b)=>a.name.localeCompare(b.name));
 const fallbackDistricts=row=>C.districtFallback.filter(x=>C.norm(x.state)===C.norm(row?.name)).map(x=>({...x,id:'fallback:'+C.norm(x.state)+':'+C.norm(x.name)}));
 async function loadStates(){
  if(!current()||statePending)return;
  if(states.length){stateRows=states;updateSelects();return}
  stateRows=fallbackStates();if(state.stateId&&!selectedState){selectedState=stateRows.find(r=>r.id===state.stateId)||null;if(selectedState)loadDistricts(selectedState,true)}statePending=true;updateSelects();
  try{const rows=await boundary('ADM1');if(!current())return;states=rows.sort((a,b)=>a.name.localeCompare(b.name));stateRows=states;
   if(selectedState||state.stateId){const prior=selectedState?.name||String(state.stateId).replace('fallback:','');const next=states.find(r=>r.id===state.stateId)||states.find(r=>C.norm(r.name)===C.norm(prior));if(next){if(selectedState&&!selectedState.geometry){state.isolate=true;isolateBtn.setAttribute('aria-pressed','true')}selectedState=next;state.stateId=next.id;loadDistricts(next,true)}}
   refreshOverlays();
  }catch(e){if(current())say('State boundary download unavailable. Approximate state centers remain available.')}
  finally{if(current()){statePending=false;updateSelects()}}
 }
 async function loadDistricts(row,restoring=false){
  if(!current()||!row)return;const wanted=state.districtId;districtPending=true;districtRows=fallbackDistricts(row);if(!restoring)state.districtId='';updateSelects();
  try{const all=districts.length?districts:await boundary('ADM2');if(!current()||selectedState?.id!==row.id)return;districts=all;districtRows=C.districtsIn(row,all);if(!districtRows.length)districtRows=fallbackDistricts(row);if(state.districtId||wanted&&restoring){const match=districtRows.find(r=>r.id===state.districtId)||districtRows.find(r=>r.id===wanted)||districtRows.find(r=>selectedDistrict&&C.norm(r.name)===C.norm(selectedDistrict.name));if(match){if(selectedDistrict&&!selectedDistrict.geometry){state.isolate=true;isolateBtn.setAttribute('aria-pressed','true')}selectedDistrict=match;state.districtId=match.id}}refreshOverlays()}
  catch(e){if(current()&&selectedState?.id===row.id)say('District boundaries unavailable. Example district centers are shown where available.')}
  finally{if(current()&&selectedState?.id===row.id){districtPending=false;updateSelects()}}
 }
 stateSelect.onchange=()=>showState(stateRows.find(r=>r.id===stateSelect.value));
 districtSelect.onchange=()=>showDistrict(districtRows.find(r=>r.id===districtSelect.value));
 function ensureDEM(){
  const map=m();if(!map.getSource('geo-dem'))map.addSource('geo-dem',{type:'raster-dem',tiles:[DEM],encoding:'terrarium',tileSize:256,maxzoom:15,attribution:TERRAIN});
 }
 function physicalLayers(){
  const map=m();ensureDEM();const before=labelLayers.find(id=>map.getLayer(id))||(map.getLayer('geo-states-fill')?'geo-states-fill':undefined);
  if(!map.getLayer('geo-relief'))map.addLayer({id:'geo-relief',type:'color-relief',source:'geo-dem',paint:{'color-relief-color':['interpolate',['linear'],['elevation'],...C.reliefColors],'color-relief-opacity':1}},before);
  if(!map.getLayer('geo-shade'))map.addLayer({id:'geo-shade',type:'hillshade',source:'geo-dem',paint:{'hillshade-exaggeration':.55,'hillshade-shadow-color':'#44382c','hillshade-highlight-color':'#fffaf0','hillshade-accent-color':'#7e725b','hillshade-illumination-direction':315}},before);
  map.setLayoutProperty('geo-relief','visibility',['relief','detail','hls'].includes(state.mode)?'visible':'none');map.setLayoutProperty('geo-shade','visibility',['relief','detail','hls'].includes(state.mode)?'visible':'none');
 }
 function baseData(){
  const map=m();if(!map||!ready)return;
  try{
   const chosen=mode.value;const dated=['satellite','hls'].includes(chosen);date.min=chosen==='hls'?'2015-11-28':'2000-02-25';if(chosen==='hls'&&date.value<date.min)date.value='2025-01-16';
   if(dated&&(!/^\d{4}-\d{2}-\d{2}$/.test(date.value)||date.value<date.min||date.value>date.max)){say('Choose a valid image date.');return}
   state.mode=chosen;if(dated)state.date=date.value;date.disabled=!dated;
   for(const id of ['geo-nasa','geo-detail','geo-hls']){if(map.getLayer(id))map.removeLayer(id);if(map.getSource(id))map.removeSource(id)}
   if(['relief','detail','hls'].includes(chosen))physicalLayers();else for(const id of ['geo-relief','geo-shade'])if(map.getLayer(id))map.setLayoutProperty(id,'visibility','none');
   const raster=(id,url,maxzoom,before)=>{map.addSource(id,{type:'raster',tiles:[url],tileSize:256,maxzoom,attribution:NASA});map.addLayer({id,type:'raster',source:id,paint:{'raster-opacity':1}},before)};
   const before=labelLayers.find(id=>map.getLayer(id))||(map.getLayer('geo-states-fill')?'geo-states-fill':undefined);
   if(chosen==='satellite'){raster('geo-nasa',SAT(state.date),9,before);say('MODIS dated imagery · coarse resolution; cloud cover and missing scenes are possible.')}
   else if(chosen==='detail'||chosen==='hls'){
    const belowShade=map.getLayer('geo-shade')?'geo-shade':before;
    raster('geo-detail',DETAIL,12,belowShade);
    if(chosen==='hls'){raster('geo-hls',HLS(state.date),12,belowShade);say('HLS Sentinel-2 · 30 m dated scenes. Gaps show the historical Landsat composite or DEM underneath.')}
    else say('Landsat true-colour 30 m annual composite (2000) draped on real elevation. Switch to HLS dated imagery or physical relief anytime.')
   }else say(chosen==='relief'?'Physical terrain: elevation colours and hillshade use real DEM tiles.':'Political/road map with public OpenStreetMap data.');
   applyLabels();refreshOverlays();queueLiveSave();
  }catch(e){state.mode='map';mode.value='map';for(const id of ['geo-relief','geo-shade','geo-detail','geo-hls','geo-nasa'])if(map.getLayer(id))map.setLayoutProperty(id,'visibility','none');applyLabels();say('Satellite or physical map unavailable on this device. Other map and terrain controls remain available.')}
 }
 mode.onchange=baseData;date.onchange=()=>{if(['hls','satellite'].includes(mode.value))baseData()};
 function applyLabels(){const map=m();if(!ready||!map)return;for(const layer of labelLayers)if(map.getLayer(layer))map.setLayoutProperty(layer,'visibility',state.labels?'visible':'none');labelBtn.setAttribute('aria-pressed',String(state.labels));if(map.getLayer('geo-contour-labels'))map.setLayoutProperty('geo-contour-labels','visibility',state.contours&&state.labels?'visible':'none')}
 async function toggleContours(on){
  if(sceneActive()){state.contours=!!on;contourBtn.setAttribute('aria-pressed',String(on));session.viewer?.setContours(on);syncLiveControls();queueLiveSave();return}if(!mapReady())return;state.contours=!!on;contourBtn.setAttribute('aria-pressed',String(on));syncLiveControls();
  const map=m();if(!on){for(const id of ['geo-contour-lines','geo-contour-labels'])if(map.getLayer(id))map.setLayoutProperty(id,'visibility','none');queueLiveSave();return}
  if(mode.value==='map'){mode.value='relief';baseData()}
  try{
   const source=await contourRenderer(window.maplibregl);if(!mapReady()||!state.contours||map!==m())return;
   if(!map.getSource('geo-contours'))map.addSource('geo-contours',{type:'vector',tiles:[source.contourProtocolUrl({thresholds:{7:[250,1000],9:[100,500],11:[50,250],13:[25,100],15:[10,50]},contourLayer:'contours',elevationKey:'ele',levelKey:'level',extent:4096,buffer:1})],minzoom:7,maxzoom:15,attribution:TERRAIN});
   const before=map.getLayer('geo-region-mask')?'geo-region-mask':undefined;
   if(!map.getLayer('geo-contour-lines'))map.addLayer({id:'geo-contour-lines',type:'line',source:'geo-contours','source-layer':'contours',paint:{'line-color':['match',['get','level'],1,'#694126','#8c6c4b'],'line-opacity':.85,'line-width':['match',['get','level'],1,1.5,.7]}},before);
   if(map.getStyle()?.glyphs&&!map.getLayer('geo-contour-labels'))map.addLayer({id:'geo-contour-labels',type:'symbol',source:'geo-contours','source-layer':'contours',filter:['>', ['get','level'],0],layout:{'symbol-placement':'line','text-size':10,'text-field':['concat',['to-string',['get','ele']],' m'],'text-font':['Noto Sans Regular'],'symbol-spacing':210},paint:{'text-color':'#654224','text-halo-color':'#fffaf0','text-halo-width':1.3}},before);
   map.setLayoutProperty('geo-contour-lines','visibility','visible');applyLabels();refreshOverlays();sayContour();queueLiveSave()
  }catch(e){if(current()){state.contours=false;contourBtn.setAttribute('aria-pressed','false');syncLiveControls();say('Contours did not load from the free source. Terrain and boundaries still work; retry Contours.')}}
 }
 function sayContour(){if(!state.contours||!mapReady())return;const z=m().getZoom();if(z<7){say('Zoom in to level 7 or closer for elevation contours.');return}const [minor,major]=C.contourInterval(z);say('Elevation contours: '+minor+' m intervals · bold lines every '+major+' m.')}
 function toggleIsolation(on){
  if(!mapReady())return;const region=selectedNatural||selectedDistrict||selectedState;if(on&&!region?.geometry){say('Select a state, district or mountain range with a loaded source polygon. Unknown natural boundaries are never fabricated.');return}
  state.isolate=!!on;isolateBtn.setAttribute('aria-pressed',String(on));refreshOverlays();queueLiveSave();syncLiveControls();
 }
 function setTerrain(on,animate=true){
  if(!mapReady())return;const map=m();stopMotion();state.terrain=!!on;terrainBtn.setAttribute('aria-pressed',String(on));mapBtn.setAttribute('aria-pressed',String(!on));terrainBtn.textContent=window.P4FGeoTerrain?'3D view':on?'2D view':'3D terrain';exaggeration.disabled=!on;
  if(on){try{map.setProjection?.({type:'mercator'})}catch{};ensureDEM();map.setTerrain({source:'geo-dem',exaggeration:state.exaggeration});if(animate)map.easeTo({pitch:60,zoom:Math.max(map.getZoom(),6),duration:900});say('3D elevation enabled. Drag or use 360° rotate. Relief multiplier '+state.exaggeration+'×.')}
  else{map.setTerrain(null);map.easeTo({pitch:0,duration:animate?700:0});say('2D map mode.')}syncLiveControls();queueLiveSave()
 }
 function setupLayers(){
  const map=m();labelLayers=(map.getStyle()?.layers||[]).filter(l=>l.type==='symbol').map(l=>l.id);
  for(const id of ['geo-states','geo-districts','geo-focus','geo-trail','geo-points','geo-draw','geo-measure','geo-mask'])map.addSource(id,{type:'geojson',data:C.empty(),...(id==='geo-focus'?{attribution:'<a href="https://www.geoboundaries.org/">geoBoundaries</a> · <a href="https://doi.org/10.48601/earthenv-t9k2-1407">GMBA Mountain Inventory v2 (CC BY 4.0)</a>'}:{})});
  for(const [id,sourceId,paint] of [
   ['geo-states-fill','geo-states',{'fill-color':['get','color'],'fill-opacity':.15}],
   ['geo-districts-fill','geo-districts',{'fill-color':['get','color'],'fill-opacity':.19}],
   ['geo-focus-fill','geo-focus',{'fill-color':['get','color'],'fill-opacity':.06}]])map.addLayer({id,type:'fill',source:sourceId,paint});
  for(const [id,sourceId,col,width] of [['geo-states-line','geo-states','#573092',1.4],['geo-districts-line','geo-districts','#7a51ae',.9],['geo-focus-line','geo-focus','#7033b9',3],['geo-trail-line','geo-trail','#ffbb23',3],['geo-draw-line','geo-draw','#e6417b',4],['geo-measure-line','geo-measure','#087f83',3]])map.addLayer({id,type:'line',source:sourceId,paint:{'line-color':col,'line-width':width,...(id==='geo-trail-line'?{'line-dasharray':[3,2]}:{})},layout:{'line-cap':'round','line-join':'round'}});
  map.addLayer({id:'geo-region-mask',type:'fill',source:'geo-mask',paint:{'fill-color':'#f7f7f2','fill-opacity':.97,'fill-antialias':true}},'geo-focus-line');
  map.addLayer({id:'geo-points-circle',type:'circle',source:'geo-points',paint:{'circle-radius':7,'circle-color':'#7033b9','circle-stroke-width':2,'circle-stroke-color':'#fff'}});
 }
 function refreshOverlays(){
  if(!mapReady())return;
  const map=m(),set=(id,data)=>map.getSource(id)?.setData(data);
  const focus=selectedNatural||selectedDistrict||selectedState;if(map.getLayer('geo-contour-lines'))map.setPaintProperty('geo-contour-lines','line-color',['match',['get','level'],1,['detail','hls','satellite'].includes(state.mode)?'#fff8db':'#694126',['detail','hls','satellite'].includes(state.mode)?'#e5d4a0':'#8c6c4b']);set('geo-mask',state.isolate&&focus?.geometry?C.outsideMask(focus.geometry):C.empty());
  map.setPaintProperty('geo-states-fill','fill-opacity',state.mode==='relief'?.04:.12);map.setPaintProperty('geo-districts-fill','fill-opacity',state.mode==='relief'?.03:.12);
  set('geo-states',C.geojson(state.india&&(!state.isolate||!focus?.geometry)?states:[],state.colors));
  set('geo-districts',C.geojson(state.india&&(!state.isolate||(!selectedDistrict?.geometry&&!selectedNatural?.geometry))?districtRows:[],state.colors));
  set('geo-focus',C.geojson([focus].filter(Boolean),state.colors));map.setPaintProperty('geo-focus-fill','fill-opacity',focus&&state.colors[focus.id]?0.35:0.035);
  set('geo-trail',fc(state.guide&&selectedPlace?.route?[line(selectedPlace.route,{name:'Approximate geography guide'})]:[]));
  set('geo-points',fc(state.annotations.map(a=>pt(a.point,{label:a.label})).concat(selectedPlace&&!quiz?[pt(selectedPlace.view||selectedPlace.center,{label:selectedPlace.name})]:[])));
  set('geo-draw',fc(state.draw.length>1?[line(state.draw)]:[]));set('geo-measure',fc(state.measure.length>1?[line(state.measure)]:[]));syncLiveControls();queueLiveSave();
 }
 function placeCard(place){
  selectedPlace=place;state.placeId=place.id;state.title=place.name;placeInfo.replaceChildren(el('strong','',place.name),el('small','',place.region),el('p','',place.desc||'Approximate teaching viewpoint.'));
  if(place.source){const a=el('a','','Teaching reference');a.href=place.source;a.target='_blank';a.rel='noopener noreferrer';placeInfo.append(a)}
  button(placeInfo,'Explore in 3D',()=>localTerrain(place),'geo-primary');if(place.bounds||['aravalli-south','aravalli-north','eastern','western','himalaya','satpura','vindhya','nallamala'].includes(place.id))button(placeInfo,'View mapped range',()=>{showMap();stopMotion();const bounds=selectedNatural?.bounds||place.bounds;if(bounds)m()?.fitBounds(bounds,{padding:42,bearing:0,pitch:0,duration:850});else m()?.flyTo({center:place.center,zoom:place.zoom,pitch:0,bearing:0,duration:850})});
  placeInfo.hidden=false;refreshOverlays();
 }
 async function loadMountain(place,fit=false){
  if(!place)return;try{const rows=await mountainBoundaries();if(!mapReady()||selectedPlace?.id!==place.id)return;const record=rows.find(r=>r.id===place.id);if(!record)return;selectedNatural=record;if(fit)state.isolate=true;isolateBtn.setAttribute('aria-pressed',String(state.isolate));const note=el('small','geo-mountain-credit','GMBA 2022 research footprint (CC BY 4.0). This is a scientific mountain outline, not a legal boundary.');placeInfo.append(note);refreshOverlays();if(fit&&!state.terrain&&!sceneActive()){m().fitBounds(record.bounds,{padding:42,bearing:0,pitch:0,duration:850,maxZoom:11});say('Mapped mountain footprint from the GMBA 2022 inventory. Explore in 3D for real contours.')}
  }catch(e){if(current()&&selectedPlace?.id===place.id)say('Mountain outline data could not load. The free terrain remains available; no boundary is fabricated.')}
 }
 function pinPopup(place){
  if(!mapReady())return;popup?.remove();const card=el('div','geo-popup');card.append(el('strong','',place.name),el('small','',place.region),el('p','',place.desc||'Teaching location'));
  button(card,'Explore 3D',()=>{popup?.remove();localTerrain(place)},'geo-primary');popup=new window.maplibregl.Popup({closeButton:true,closeOnClick:false,maxWidth:'280px'}).setLngLat(place.view||place.center).setDOMContent(card).addTo(m());
 }
 function showPlace(place){
  if(!mapReady()&&!window.P4FGeoTerrain)return;if(mapReady())showMap();stopMotion();clearFocus();try{m()?.setProjection?.({type:'mercator'})}catch{};state.india=place.center[0]>68&&place.center[0]<98&&place.center[1]>7&&place.center[1]<36;placeCard(place);updateSelects();if(state.india)loadStates();loadMountain(place,true);
  if(mapReady()&&place.bounds){setTerrain(false,false);m().fitBounds(place.bounds,{padding:44,pitch:0,bearing:0,duration:950});say('Whole range located. Tap Explore in 3D to zoom to a representative hill section.')}
  else if(mapReady()){m().flyTo({center:place.center,zoom:place.zoom,pitch:state.terrain?60:0,duration:950});say('Located '+place.name+'. Open 3D terrain to examine it.')}
  search.value=place.name;searchResults.hidden=true;if(!mapReady()&&window.P4FGeoTerrain)openTerrain(place);else if(!window.P4FGeoTerrain)pinPopup(place);
 }
 function localTerrain(place){if(window.P4FGeoTerrain){openTerrain(place);return}if(!mapReady())return;popup?.remove();mode.value='detail';baseData();setTerrain(true,false);const target=selectedNatural&&!C.contains(selectedNatural.geometry,place.view||place.center)?selectedNatural.center:(place.view||place.center);m().flyTo({center:target,zoom:place.localZoom||Math.max(place.zoom,12),pitch:68,bearing:-35,duration:1400});toggleContours(true);say('3D satellite terrain of '+place.name+' · Landsat 2000 draped on elevation. Rotate 360° or zoom closer to inspect ridges.')}
 function doSearch(){
  const q=C.norm(search.value);searchResults.replaceChildren();
  const list=C.find(search.value);for(const place of list.slice(0,12)){const b=button(searchResults,place.name,()=>showPlace(place));b.append(el('small','',place.region))}
  if(q){for(const row of stateRows.filter(x=>C.norm(x.name).includes(q)).slice(0,5))button(searchResults,row.name+' · state / UT',()=>{searchResults.hidden=true;showState(row)});
   const all=districts.length?districts:districtRows;for(const row of all.filter(x=>C.norm(x.name).includes(q)).slice(0,8))button(searchResults,row.name+' · district',()=>{searchResults.hidden=true;const parent=states.find(r=>C.contains(r.geometry,row.center));if(parent){selectedState=parent;state.stateId=parent.id;state.india=true;districtRows=C.districtsIn(parent,districts)}showDistrict(row)})}
  if(!searchResults.children.length)searchResults.append(el('p','','No matching catalog entry. Pan or zoom the map, then tap any location to explore its 3D terrain.'));
  searchResults.hidden=false;
 }
 search.oninput=doSearch;search.onfocus=doSearch;search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();searchResults.querySelector('button')?.click()}if(e.key==='Escape'){searchResults.hidden=true;e.stopPropagation()}};
 top.addEventListener('focusout',e=>{if(!searchWrap.contains(e.relatedTarget))searchResults.hidden=true});
 function orbit(){
  if(sceneActive()){session.viewer?.orbit();return}if(window.P4FGeoTerrain){openTerrain();return}if(!mapReady())return;if(orbitBtn.textContent==='Stop rotation'){stopMotion();return}
  if(!state.terrain){if(mode.value==='map'){mode.value='detail';baseData()}setTerrain(true,false)}const map=m();stopMotion();popup?.remove();map.setPitch(62);orbitBtn.textContent='Stop rotation';const id=++motionId,start=performance.now(),initial=map.getBearing();let last=0;
  if(motionReduced()){map.setBearing(initial+90);orbitBtn.textContent='360° rotate';syncLiveControls();say('Reduced-motion mode: view rotated 90°. Use the control again to continue.');return}
  const tick=t=>{if(!mapReady()||motionId!==id)return;const fraction=Math.min(1,(t-start)/14000);if(t-last>45||fraction===1){map.setBearing(initial+360*fraction);last=t}if(fraction<1)raf=requestAnimationFrame(tick);else{orbitBtn.textContent='360° rotate';syncLiveControls();say('360° terrain rotation completed.')}};raf=requestAnimationFrame(tick)
 }
 function fly(){
  if(!mapReady())return;if(flyBtn.textContent==='Stop flyover'){stopMotion();return}if(!selectedPlace){say('Select a geographical feature first.');return}if(!selectedPlace.route){localTerrain(selectedPlace);return}
  if(motionReduced()){localTerrain(selectedPlace);return}
  const place=selectedPlace;if(mode.value==='map'){mode.value='detail';baseData()}setTerrain(true,false);stopMotion();popup?.remove();const id=++motionId;flyBtn.textContent='Stop flyover';let i=0;function next(){if(!mapReady()||motionId!==id)return;if(i>=place.route.length){flyBtn.textContent='Flyover';say('Approximate regional flyover completed.');return}m().once('moveend',next);m().flyTo({center:place.route[i++],zoom:9,pitch:55,bearing:25,duration:2200,essential:false})}next()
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
  const hit=m().queryRenderedFeatures(event.point,{layers:['geo-points-circle','geo-districts-fill','geo-states-fill'].filter(x=>m().getLayer(x))});const feature=hit[0];const region=selectedNatural||selectedDistrict||selectedState;if(state.isolate&&region?.geometry&&!C.contains(region.geometry,q)){say('Outside the selected geographic boundary. Turn Region only off to explore elsewhere.');return}
  if(feature?.layer?.id==='geo-districts-fill'){const row=districtRows.find(r=>r.id===feature.properties.id);if(row){showDistrict(row);return}}
  if(feature?.layer?.id==='geo-states-fill'){const row=states.find(r=>r.id===feature.properties.id);if(row){showState(row);return}}
  const box=el('div','geo-popup'),name=feature?.properties?.label||'Selected location';box.append(el('strong','',name),el('p','',q[1].toFixed(4)+'°, '+q[0].toFixed(4)+'°'));if(state.terrain){const h=m().queryTerrainElevation?.(q);if(Number.isFinite(h))box.append(el('small','','Approx. elevation '+Math.round(h/state.exaggeration)+' m above sea level'))}
  button(box,'Explore here in 3D',()=>{popup?.remove();if(window.P4FGeoTerrain){selectedPlace=null;state.placeId='';openTerrain({name,center:q,localZoom:Math.max(12,m().getZoom())});return}if(mode.value==='map'){mode.value='detail';baseData()}setTerrain(true,false);m().flyTo({center:q,zoom:Math.max(m().getZoom(),12),pitch:65,duration:1000});toggleContours(true)},'geo-primary');popup?.remove();popup=new window.maplibregl.Popup({maxWidth:'230px'}).setLngLat(q).setDOMContent(box).addTo(m());
 }
 function showProfile(){
  if(!mapReady()||state.measure.length<2){say('Use Measure and tap at least two points first.');return}
  if(!state.terrain){setTerrain(true,false);say('Terrain is loading. Keep measurement endpoints visible, then press Elevation profile again.');return}
  const points=C.sampleLine(state.measure[0],state.measure.at(-1)),vals=points.map(q=>{const e=m().queryTerrainElevation?.(q);return Number.isFinite(e)?e/state.exaggeration:null});
  profile.replaceChildren(el('strong','','Elevation profile · first to last point'));profile.hidden=false;
  if(vals.some(x=>x===null)){profile.append(el('p','','Terrain data is not loaded along the full transect. Zoom to keep both ends visible and retry.'));return}
  const min=Math.min(...vals),max=Math.max(...vals),span=Math.max(10,max-min),width=260,height=92;const canvas=el('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');ctx.fillStyle='#f4edff';ctx.fillRect(0,0,width,height);ctx.strokeStyle='#7033b9';ctx.lineWidth=2;ctx.beginPath();vals.forEach((v,i)=>{const x=8+i*(width-16)/(vals.length-1),y=height-8-(v-min)*(height-16)/span;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();profile.append(canvas,el('small','',Math.round(min)+' – '+Math.round(max)+' m · approximate DEM values, unexaggerated'));
 }
 function ownedPage(){return access()&&board.id===session.owner&&p()===session.page&&session.uid===window.P4FBoardUserId}
 function ownedItem(){return !!existing&&ownedPage()&&p().items.includes(existing)&&!existing.locked&&!(p().lockedLayers||[]).includes('diagrams')}
 function cameraMeta(){const map=m(),q=map?.getCenter();return C.cleanState({...state,...(q?{center:[((q.lng+180)%360+360)%360-180,q.lat],zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing()}:{}),scene3d:sceneActive(),sceneCamera:session.viewer?.camera||state.sceneCamera})}
 // Preview is strictly for export, offline or writing mode. The live object uses
 // the original camera, real boundary source and a functioning MapLibre canvas.
 function previewImage(){
  if(sceneActive()){if(!sceneReady())return null;const cn=session.viewer.canvas,scale=Math.min(1,1000/cn.width,650/cn.height),width=Math.round(cn.width*scale),h=Math.round(cn.height*scale),out=el('canvas');out.width=width;out.height=h+42;const ctx=out.getContext('2d');ctx.drawImage(cn,0,0,width,h);ctx.fillStyle='#fff';ctx.fillRect(0,h,width,42);ctx.fillStyle='#39225f';ctx.font='bold 13px system-ui';ctx.fillText(state.title,8,h+15,width-16);ctx.font='10px system-ui';ctx.fillText(session.viewer.credits,8,h+30,width-16);return {src:out.toDataURL('image/jpeg',.84),width,height:h+42}}
  const map=m(),cn=map.getCanvas();if(!cn.width||!cn.height||!map.areTilesLoaded())return null;
  const region=selectedNatural||selectedDistrict||selectedState,cutout=!!(state.isolate&&region?.geometry&&map.getPitch()<.1);
  const scale=Math.min(1,(cutout?780:1000)/cn.width,(cutout?520:650)/cn.height),width=Math.round(cn.width*scale),h=Math.round(cn.height*scale),canvas=el('canvas');canvas.width=width;canvas.height=h+82;const ctx=canvas.getContext('2d');
  if(cutout){
   const g=region.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates,sx=width/Math.max(1,mapEl.clientWidth),sy=h/Math.max(1,mapEl.clientHeight);
   ctx.save();ctx.beginPath();for(const poly of polys)for(const ring of poly){ring.forEach((q,i)=>{const a=map.project(q);if(i===0)ctx.moveTo(a.x*sx,a.y*sy);else ctx.lineTo(a.x*sx,a.y*sy)});ctx.closePath()}ctx.clip('evenodd');ctx.drawImage(cn,0,0,width,h);ctx.restore()
  }else{ctx.fillStyle='#fff';ctx.fillRect(0,0,width,h);ctx.drawImage(cn,0,0,width,h)}
  ctx.fillStyle='#fff';ctx.fillRect(0,h,width,82);ctx.fillStyle='#3c2862';ctx.font='bold 13px system-ui';ctx.fillText(state.title,8,h+15,width-16);ctx.font='10px system-ui';ctx.fillText(SOURCE,8,h+30,width-16);ctx.fillText(TERRAIN,8,h+43,width-16);ctx.fillText('geoBoundaries / DataMeet CC BY 2.5 IN / Pathways Data & LGD ODbL; '+(state.mode==='detail'?'NASA Landsat WELD 2000':state.mode==='hls'?'NASA HLS '+state.date+' / WELD 2000':state.mode==='satellite'?'NASA MODIS '+state.date:'reference boundaries'),8,h+56,width-16);if(selectedNatural)ctx.fillText(MOUNTAINS,8,h+69,width-16);
  let src=canvas.toDataURL(cutout?'image/png':'image/jpeg',.84);if(src.length>1200000){if(cutout){const reduced=el('canvas');reduced.width=Math.round(width*.65);reduced.height=Math.round(canvas.height*.65);reduced.getContext('2d').drawImage(canvas,0,0,reduced.width,reduced.height);src=reduced.toDataURL('image/png')}if(src.length>1200000)throw Error('Map preview is too large')}return {src,width,height:canvas.height};
 }
 function syncLiveControls(){
  if(!session.inline)return;const buttons=session.liveButtons;if(session.liveHeading){session.liveHeading.textContent=state.title;session.liveHeading.title=state.title}
  for(const b of Object.values(buttons))if(b.dataset.requiresMap==='yes')b.disabled=!ready;buttons.terrain.disabled=!ready&&!window.P4FGeoTerrain;buttons.orbit.disabled=sceneActive()?!sceneReady():!ready;buttons.contours.disabled=sceneActive()?!sceneReady():!ready;buttons.region.disabled=!ready||sceneActive();buttons.fit.disabled=sceneActive()?!sceneReady():!ready;
  buttons.terrain.textContent=sceneActive()||state.terrain?'Map':'3D';buttons.terrain.setAttribute('aria-pressed',String(sceneActive()||state.terrain));buttons.contours.setAttribute('aria-pressed',String(state.contours));buttons.region.setAttribute('aria-pressed',String(state.isolate));buttons.orbit.textContent=orbitBtn.textContent==='Stop rotation'?'Stop':'360°';
 }
 function positionLive(){
  if(!session.inline||!existing)return;const r=c.getBoundingClientRect(),a=existing.points[0];
  const w=existing.w*zoom,h=existing.h*zoom,x=r.left+ox+a.x*zoom,y=r.top+oy+a.y*zoom;
  const key=[Math.round(x),Math.round(y),Math.round(w),Math.round(h)].join(':');if(session.positionKey===key)return;session.positionKey=key;
  Object.assign(session.inline.style,{left:x+'px',top:y+'px',width:Math.max(80,w)+'px',height:Math.max(100,h)+'px'});if(sceneActive())session.viewer?.resize();else m()?.resize();
 }
 function startInline(item){
  // The same live renderer and data sources are moved onto the selected board item,
  // not converted to a second map picture. Only one WebGL context stays open.
  existing=item;session.existing=item;const frame=el('section','geo-live-map');frame.setAttribute('aria-label','Interactive map on notebook page');
  const bar=el('div','geo-live-bar'),heading=el('strong','',state.title),views=el('div','geo-live-actions'),message=el('div','geo-live-status',info.textContent);message.setAttribute('role','status');heading.title=state.title;
  bar.append(heading,views);frame.append(bar,surface,message);document.body.append(frame);session.inline=frame;session.liveStatus=message;session.liveHeading=heading;
  const action=(key,name,fn,requires=true)=>{const b=button(views,name,fn);if(requires)b.dataset.requiresMap='yes';session.liveButtons[key]=b;return b};
  session.liveButtons={};
  action('terrain','3D',()=>{if(sceneActive())showMap();else terrainBtn.click();syncLiveControls()});action('contours','Contours',()=>toggleContours(!state.contours));action('region','Region only',()=>toggleIsolation(!state.isolate));action('orbit','360°',()=>{orbit();syncLiveControls()});
  action('fit','Fit',()=>{if(sceneActive()){session.viewer?.reset();return}let region=selectedNatural||selectedDistrict||selectedState,place=selectedPlace;if(region?.bounds)m()?.fitBounds(region.bounds,{padding:22,duration:700,maxZoom:12});else if(place?.bounds)m()?.fitBounds(place.bounds,{padding:22,duration:700});else if(place)m()?.flyTo({center:place.view||place.center,zoom:place.localZoom||place.zoom,duration:700})});
  action('edit','Tools',()=>{const target=existing;stopSession();draw();if(p().items.includes(target)){selection.select(target);open(target)}},false);
  action('close','Write / close',()=>{stopSession();choose('pen');draw();status('Map view saved. Select the map to interact again.')},false);
  session.position=positionLive;session.persist=persistLive;session.savedKey=JSON.stringify(existing.geoLab);session.previewPending=false;syncLiveControls();positionLive();if(dialog.open)dialog.close();requestAnimationFrame(()=>{if(current()){if(sceneActive())session.viewer?.resize();else m()?.resize();syncLiveControls()}});
 }
 function persistLive(force=false){
  if(!session.inline||!ownedItem()||(sceneActive()?!sceneReady():!ready||!m()))return;
  try{const meta=cameraMeta(),key=JSON.stringify(meta),changed=key!==session.savedKey;
   if(changed){existing.geoLab=meta;existing.diagramName=meta.title;session.savedKey=key;session.previewPending=true}
   let previewChanged=false;if(force||session.previewPending){try{const preview=previewImage();if(preview){previewChanged=existing.src!==preview.src;existing.src=existing.originalSrc=preview.src;session.previewPending=false}}catch{}}
   if(changed||previewChanged){save();requestAnimationFrame(()=>{if(ownedPage())draw()})}
  }catch(e){/* If a tile is missing, retain the last valid printable preview and the camera state. */}
 }
 function queueLiveSave(){
  if(!session.inline)return;clearTimeout(session.persistTimer);
  session.persistTimer=setTimeout(()=>{if(current()&&session.inline)persistLive()},700);
 }
 async function saveMap(){
  if(sceneActive()?!sceneReady():!mapReady())return;if(!ownedPage()){say('The active notebook changed. Reopen GeoLab from the required page.');return}
  if((p().hiddenLayers||[]).includes('diagrams')||(p().lockedLayers||[]).includes('diagrams')){say('Show and unlock the diagrams layer before inserting.');return}
  stopMotion();popup?.remove();
  try{
   // A visible preview is desirable, but the interactive object is not contingent
   // on all tiles loading or an export-friendly imagery origin.
   let preview;try{preview=previewImage()}catch{}
   const meta=cameraMeta();if(existing){if(!ownedItem()||selection.current()!==existing)throw Error('Select the saved map again to update it.');selection.mutate(i=>{if(preview)i.src=i.originalSrc=preview.src;i.geoLab=meta;i.diagramName=meta.title;i.geoInteractive=true})}
   else{const src=preview?.src||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#f5f0ff"/><path fill="none" stroke="#8660bf" stroke-width="4" d="M150 260l100-110 50 55 70-95 130 150Z"/><text x="320" y="327" text-anchor="middle" fill="#4c1d95" font-size="22">Select to open live map</text></svg>');const w=Math.max(180,Math.min(c.clientWidth*.68,760))/zoom,h=Math.min(c.clientHeight*.66/zoom,w*(preview?preview.height/preview.width:.625));const item={type:'image',src,originalSrc:src,diagramName:meta.title,geoLab:meta,geoInteractive:true,layer:'diagrams',w,h,color:'#fff',width:1,points:[{x:(c.clientWidth/2-ox)/zoom-w/2,y:(c.clientHeight*.46-oy)/zoom-h/2}]};snapshot();p().items.push(item);selection.select(item);change();existing=item}
   window.P4FBoardWorkspace?.recordAction('Insert interactive GeoLab map');startInline(existing);status('Live map inserted. Pan, zoom and rotate on the notebook page.')
  }catch(e){say(e.message||'Unable to insert live map.')}
 }
 if(live&&existing)startInline(existing);else dialog.showModal();if(window.P4FGeoTerrain)loadStates();if(savedScene&&window.P4FGeoTerrain)openTerrain(selectedPlace,savedScene);else if(existing&&state.terrain&&selectedPlace&&window.P4FGeoTerrain)openTerrain(selectedPlace);
 (async()=>{try{
  const lib=await renderer();if(!current())return;let style=MAP_STYLE,localStyle=false;try{const r=await fetch(MAP_STYLE,{signal:AbortSignal.timeout(11000)});if(!r.ok)throw Error('Basemap unavailable');const json=await r.json();if(json.version!==8)throw Error('Bad style');style=json}catch{style=LOCAL_STYLE();localStyle=true;if(state.mode==='map'){state.mode='relief';mode.value='relief'}}if(!current())return;const map=new lib.Map({container:mapEl,style,center:state.center,zoom:state.zoom,pitch:state.terrain?state.pitch:0,bearing:state.bearing,maxPitch:75,maxZoom:16,attributionControl:true,canvasContextAttributes:{preserveDrawingBuffer:true},maxTileCacheSize:128});session.map=map;
  map.addControl(new lib.NavigationControl({visualizePitch:true}),'top-right');map.addControl(new lib.ScaleControl({maxWidth:100,unit:'metric'}),'bottom-left');
  map.on('error',e=>{if(!current()||errorOnce)return;errorOnce=true;retry.hidden=false;say(ready?'Some free map tiles could not load. Try another view or retry the connection.':'The public map service could not load. Retry or open the offline maps.')});
  map.on('load',()=>{
   if(!current())return;try{ready=true;setupLayers();setControls();setTerrain(sceneActive()?false:state.terrain,false);if(sceneActive()){terrainBtn.setAttribute('aria-pressed','true');mapBtn.setAttribute('aria-pressed','false')}if(state.terrain)map.jumpTo({pitch:state.pitch||60,bearing:state.bearing});baseData();applyLabels();refreshOverlays();loadStates();if(state.contours)toggleContours(true);
   if(selectedPlace){placeCard(selectedPlace);loadMountain(selectedPlace,false)}
   map.on('click',mapClick);map.on('moveend',()=>{if(state.contours)sayContour();queueLiveSave()});map.on('idle',()=>{if(session.inline&&session.previewPending)queueLiveSave()});const interrupt=()=>{if(orbitBtn.textContent==='Stop rotation'||flyBtn.textContent==='Stop flyover')stopMotion()};map.on('dragstart',interrupt);map.on('rotatestart',e=>{if(e.originalEvent)interrupt()});map.on('zoomstart',e=>{if(e.originalEvent)interrupt()});
   map.resize();syncLiveControls();if(!sceneActive())say(localStyle?'Street basemap unavailable. The free DEM, contours and geographic polygons remain available.':'Choose India → state → district, or search for Aravalli Hills. All map data uses free public services.');}catch(e){ready=false;setControls();retry.hidden=false;say('Map setup failed. Retry or use offline classroom maps.')}
  });setTimeout(()=>{if(current()&&!ready){retry.hidden=false;say('Map loading is taking longer than expected. Use retry or offline classroom maps.')}},18000)
 }catch(e){if(current()){retry.hidden=false;say(e.message||'WebGL map unavailable. Use offline classroom maps.')}}})();
}
window.P4FGeoLab={open,openLive:item=>open(item,true)};
const rail=document.querySelector('.sb-tool-categories')||document.querySelector('.studioRail');
if(rail){const b=el('button','sb-group-trigger sb-labelled-tool');b.type='button';b.title='GeoLab 3D';b.dataset.toolCaption='GeoLab';b.setAttribute('aria-label','GeoLab 3D');icons.render(b,'objMap');b.onclick=()=>open();const exit=rail.querySelector('.sb-toolbar-exit');exit?rail.insertBefore(b,exit):rail.append(b)}
const edit=selection.addControl('Interact with live map','objMap',item=>{if(item.geoLab)open(item,true);else status('Select a GeoLab map first.')});
const fullEdit=selection.addControl('GeoLab map teaching tools','objStyle',item=>{if(item.geoLab)open(item)});
c.addEventListener('dblclick',e=>{if(tool==='select'){const item=selection.current();if(item?.geoLab&&!item.locked){e.preventDefault();open(item,true)}}});
const originalDraw=draw;draw=function(){const result=originalDraw(),item=selection.current();edit.hidden=fullEdit.hidden=!item?.geoLab;edit.disabled=fullEdit.disabled=!!item?.locked;if(active?.inline){if(item!==active.existing||!access()||active.page!==p()||tool!=='select'||item.locked||(p().hiddenLayers||[]).includes('diagrams')||(p().lockedLayers||[]).includes('diagrams'))stopSession();else active.position?.()}return result};edit.hidden=fullEdit.hidden=true;
window.addEventListener('resize',()=>active?.position?.());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active?.inline&&!document.querySelector('dialog[open]')){stopSession();draw()}});
new MutationObserver(()=>{if(!access()){if(dialog.open)dialog.close();if(active)stopSession({persist:false})}}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();

