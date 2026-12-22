/* Shared validation for Drive imports. Never accept network-backed image URLs. */
(function(g){
'use strict';
const backgrounds=['White','Black','Green','Grid','Ruled','Dots','Ivory','Blue'],types=['pen','highlight','line','arrow','rect','ellipse','text','image'];
const safeImage=s=>typeof s==='string'&&/^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml)(?:;[^,]*)?,/i.test(s);
const point=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.y)&&Math.abs(q.x)<1e7&&Math.abs(q.y)<1e7;
function validateBoard(b){
 if(!b||!Array.isArray(b.pages)||!b.pages.length||b.pages.length>100)throw Error('Invalid board pages (maximum 100).');
 let total=0;
 for(const page of b.pages){if(!page||!backgrounds.includes(page.bg)||!Array.isArray(page.items))throw Error('Invalid board page.');total+=page.items.length;if(total>15000)throw Error('Too many board objects.');
 for(const i of page.items){if(!i||!types.includes(i.type)||!Array.isArray(i.points)||!i.points.length||!i.points.every(point)||!Number.isFinite(i.width)||i.width<0||i.width>100000)throw Error('Invalid board object.');
 if(i.type==='image'&&(!safeImage(i.src)||i.originalSrc&&!safeImage(i.originalSrc)||!Number.isFinite(i.w)||!Number.isFinite(i.h)||i.w<=0||i.h<=0||i.w>1e7||i.h>1e7))throw Error('Invalid image in board file.');
 }}
 if(JSON.stringify(b).length>4600000)throw Error('Board is too large for automatic cloud sync.');
 return b
}
function isRaster(f){return /^image\/(png|jpeg|webp)$/i.test(f.type)&&f.size>0&&f.size<=5000000}
g.P4FBoardMediaCore={validateBoard,isRaster,safeImage};if(typeof module!=='undefined')module.exports=g.P4FBoardMediaCore;
})(typeof window!=='undefined'?window:globalThis);
