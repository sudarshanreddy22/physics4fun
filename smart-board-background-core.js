/* Board paper colour, patterns and image backgrounds are independent. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBoardBackground=api})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const colors={Black:'#191919',Green:'#174c38',White:'#ffffff',Ivory:'#fff5db',Blue:'#e5f1ff',Slate:'#26374b',Violet:'#35204d',Rose:'#fff0f3'};
const patterns=['None','Grid','Graph','Ruled','Dots'];
function resolve(page={}){const legacy=patterns.includes(page.bg)&&page.bg!=='None',name=Object.hasOwn(colors,page.bg)?page.bg:legacy?'White':'Black';return {name,color:colors[name],pattern:patterns.includes(page.pattern)?page.pattern:legacy?page.bg:'None'}}
function imageFor(board,page){return board?.backgroundImageScope==='all'||board?.backgroundImageScope==='first'&&board.pages?.[0]===page?board.backgroundImage||'':''}
function paperForNewPage(page){const state=resolve(page);return {bg:state.name,pattern:state.pattern}}
function paintPattern(ctx,state,x0,y0,x1,y1){const pattern=state.pattern;if(pattern==='None')return;const dark=['Black','Green','Slate','Violet'].includes(state.name),step=pattern==='Graph'?12:24;const x=Math.floor(x0/step)*step,y=Math.floor(y0/step)*step;ctx.save();ctx.strokeStyle=dark?'#ffffff32':'#92a4c156';ctx.fillStyle=dark?'#ffffff55':'#8496b479';ctx.lineWidth=.65;
if(pattern==='Dots'){for(let i=x;i<x1;i+=step)for(let j=y;j<y1;j+=step){ctx.beginPath();ctx.arc(i,j,1,0,Math.PI*2);ctx.fill()}}
else{ctx.beginPath();for(let j=y;j<y1;j+=step){ctx.moveTo(x,j);ctx.lineTo(x1,j)}if(pattern!=='Ruled')for(let i=x;i<x1;i+=step){ctx.moveTo(i,y);ctx.lineTo(i,y1)}ctx.stroke();if(pattern==='Graph'){ctx.strokeStyle=dark?'#ffffff66':'#7186af88';ctx.lineWidth=1;ctx.beginPath();for(let i=Math.floor(x0/60)*60;i<x1;i+=60){ctx.moveTo(i,y);ctx.lineTo(i,y1)}for(let j=Math.floor(y0/60)*60;j<y1;j+=60){ctx.moveTo(x,j);ctx.lineTo(x1,j)}ctx.stroke()}}ctx.restore()}
return {colors,patterns,resolve,imageFor,paperForNewPage,paintPattern};
});
