/* Original classroom schematic palette, shared by the native experiment renderers. */
((g)=>{'use strict';
function ink(color){
 if(typeof color!=='string')return color;
 if(color==='white')return '#31475a';
 const m=/^#([a-f0-9]{3}|[a-f0-9]{6}|[a-f0-9]{8})$/i.exec(color);if(!m)return color;
 let hex=m[1];if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');
 const rgb=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)),max=Math.max(...rgb),min=Math.min(...rgb),lum=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
 if(lum<120)return color;
 const factor=(max-min<30?78:135)/Math.max(lum,1);
 return '#'+rgb.map(v=>Math.min(255,Math.round(v*factor)).toString(16).padStart(2,'0')).join('')+(hex.length===8?hex.slice(6):'');
}
const api={ink};if(typeof module!=='undefined')module.exports=api;else g.P4FLabStyle=api;
})(typeof window!=='undefined'?window:globalThis);
