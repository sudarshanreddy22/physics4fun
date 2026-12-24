const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const C=require('../smart-board-geolab-core.js');
const script=fs.readFileSync('smart-board-geolab.js','utf8');
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d],[a,b]];
test('Aravalli lookup supports the classroom spelling, range overview and local relief',()=>{
 const place=C.find('Aravali hills').find(p=>p.id==='aravalli');
 assert.ok(place);
 assert.ok(place.bounds);
 assert.ok(place.route.length>=5);
 assert.ok(C.lineLength(place.route)>500);
 assert.ok(place.localZoom>place.zoom);
 assert.ok(C.point(place.view));
 assert.ok(C.find('Mount Abu').some(p=>p.id==='guru'));
 assert.equal(C.states.length,36);
 assert.ok(C.places.every(p=>C.point(p.center)));
});
test('boundary records and district grouping use polygons, including holes',()=>{
 const big={type:'Polygon',coordinates:[rect(0,0,10,10),rect(4,4,6,6)]};
 const collection={type:'FeatureCollection',features:[
  {type:'Feature',geometry:big,properties:{shapeName:'State',shapeID:'state'}},
  {type:'Feature',geometry:{type:'Polygon',coordinates:[rect(1,1,2,2)]},properties:{shapeName:'District A',shapeID:'a'}},
  {type:'Feature',geometry:{type:'Polygon',coordinates:[rect(4.2,4.2,5.8,5.8)]},properties:{shapeName:'Hole district',shapeID:'b'}},
  {type:'Feature',geometry:{type:'Polygon',coordinates:[rect(11,11,12,12)]},properties:{shapeName:'Outside district',shapeID:'c'}}
 ]};
 const [state,...districts]=C.records(collection);
 assert.deepEqual(state.bounds,[[0,0],[10,10]]);
 assert.equal(C.contains(big,[5,5]),false);
 assert.equal(C.contains(big,state.center),true);
 assert.deepEqual(C.districtsIn(state,districts).map(d=>d.id),['a']);
 assert.equal(C.geojson([state],{state:'#123456'}).features[0].properties.color,'#123456');
});
test('distance and terrain transect sampling have correct units and endpoints',()=>{
 assert.ok(Math.abs(C.distance([0,0],[1,0])-111.195)<.01);
 assert.ok(Math.abs(C.lineLength([[0,0],[1,0],[2,0]])-222.39)<.02);
 const samples=C.sampleLine([73,24],[74,25]);
 assert.equal(samples.length,24);
 assert.deepEqual(samples[0],[73,24]);
 assert.deepEqual(samples.at(-1),[74,25]);
});
test('notebook view restoration validates malformed inputs and keeps free terrain settings',()=>{
 const meta=C.cleanState({center:[73.62,24.6],placeId:'aravalli',terrain:true,exaggeration:3,zoom:10,pitch:65,bearing:-35,mode:'satellite',date:'2025-01-15',colors:{a:'#663399',b:'invalid'},annotations:[null,{point:[73,24],label:'Hill'},{point:[200,99]}]});
 assert.deepEqual(meta.center,[73.62,24.6]);assert.equal(meta.terrain,true);
 assert.equal(meta.bearing,325);assert.equal(meta.exaggeration,3);assert.equal(meta.placeId,'aravalli');
 assert.deepEqual(meta.colors,{a:'#663399'});assert.equal(meta.annotations.length,1);
 assert.deepEqual(C.cleanState(null).center,[78.5,22.2]);
 assert.equal(C.cleanState({exaggeration:900,zoom:30}).zoom,15);
});
test('GeoLab is loaded after Smart Board controls; external map services do not use paid keys',()=>{
 const html=fs.readFileSync('smart-board.html','utf8');
 assert.ok(html.indexOf('smart-board-geolab-core.js')>html.indexOf('smart-board-toolbar.js'));
 assert.ok(html.indexOf('smart-board-geolab.js')>html.indexOf('smart-board-geolab-core.js'));
 assert.match(html,/smart-board-geolab\.css/);
 assert.match(script,/tiles\.openfreemap\.org\/styles\/liberty/);
 assert.match(script,/elevation-tiles-prod\.s3\.amazonaws\.com\/terrarium/);
 assert.match(script,/gibs\.earthdata\.nasa\.gov/);
 assert.doesNotMatch(script,/maps\.googleapis\.com|api\.mapbox\.com|access_token=|api[_-]?key=/i);
 assert.match(script,/map\.setTerrain\(/);
 assert.match(script,/geoLab:meta/);
 assert.match(script,/Reopen GeoLab map/);
 assert.match(fs.readFileSync('smart-board-next.js','utf8'),/GeoLab 3D — interactive maps/);
});
