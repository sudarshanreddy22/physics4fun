/* Shared violet-and-white UI. Do not load on Smart Board pages. */
(()=>{
'use strict';
if(window.P4FUI||/\/smart-board(?:-remote)?(?:\.html)?$/i.test(location.pathname))return;
const NS='http://www.w3.org/2000/svg',P='p4f-ui-',make=(t,txt,cls)=>{const n=document.createElement(t);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
document.documentElement.classList.add('p4f-unified-ui');
let serial=0,queue=[],active=null;
const paths={
 payment:'M3 5h18v14H3zM3 10h18M7 15h3M15 15h2',
 school:'M2 9l10-6 10 6H2 M5 10v9 M10 10v9 M15 10v9 M20 10v9 M2 21h20',
 bulk:'M4 3h11v7H4zM4 7h11M9 3v7M4 14h6M4 18h5M17 13v8M13 17h8',
 ai:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z',
 maths:'M4 3h16v18H4zM7 8h4m-2-2v4m5-2h3M7 16h4m3-2 3 4m0-4-3 4',
 book:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v15M6 8h3m-3 4h3m6-4h3m-3 4h3',
 file:'M5 3h9l5 5v13H5zM14 3v5h5M8 12h8m-8 4h6',
 folder:'M3 5h7l2 3h9v12H3zM3 10h18',
 clipboard:'M5 5h14v16H5zM9 3h6v4H9zM8 12l2 2 5-5M8 17h8',
 chart:'M3 3v18h18M7 16l5-5 4 3 5-8M17 6h4v4',
 users:'M8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M2 21v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6m5 11v-3a5 5 0 0 0-5-5',
 settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
 lab:'M9 3h6M10 3v7L4 20h16l-6-10V3M7 15h10',
 game:'M6 7h12q3 0 4 9t-5 1l-2-2H9l-2 2q-6 8-5-1t4-9ZM6 11v4m-2-2h4m8 0h.1m3-2h.1',
 mind:'M12 12 5 5m7 7 7-7m-7 7-7 7m7-7 7 7M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M5 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6M19 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6M5 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6M19 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
 slides:'M3 4h18v13H3zM8 21h8M12 17v4M6 14l5-5 3 2 4-4',
 flash:'M3 5h14v13H3zM7 2h14v13M6 9h8M6 13h5',
 chat:'M3 4h18v13H9l-6 4zM8 9h8M8 13h5',
 bell:'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5zM10 21h4',
 info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v6M12 7h.1',
 confirm:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6',
 trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
 close:'M6 6l12 12M18 6 6 18',
 back:'M19 12H5m7-7-7 7 7 7',
 refresh:'M20 8a8 8 0 1 0 1 7M20 3v5h-5',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 save:'M4 3h13l4 4v14H4zM8 3v7h8V3M8 21v-7h9v7',
 search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15 15l6 6',
 menu:'M4 6h16M4 12h16M4 18h16',
 play:'M7 4l14 8-14 8z',
 trophy:'M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3a4 4 0 0 0 5 4M17 5h4v3a4 4 0 0 1-5 4M12 15v5M7 21h10',
 profile:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21v-3a8 8 0 0 1 16 0v3',
 shield:'M12 3l9 4v5q0 6-9 9-9-3-9-9V7zM8 12l3 3 5-6',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h3m4 0h3',
 mic:'M9 3h6v10a3 3 0 0 1-6 0zM5 11v2a7 7 0 0 0 14 0v-2M12 20v2'
};
function kind(name){const s=String(name).toLowerCase();
 const rules=[[/subscription|payment|invoice/,'payment'],[/bulk registration/,'bulk'],[/school/,'school'],[/maths4physics|maths|formula|equation/,'maths'],[/flashcard/,'flash'],[/mind map|knowledge map/,'mind'],[/presentation|ppt|smart board|classroom/,'slides'],[/simulation|laboratory|experiment|3d knowledge/,'lab'],[/play|game|challenge/,'game'],[/streak|achievement|award/,'trophy'],[/security|permission/,'shield'],[/settings|integration|control centre/,'settings'],[/profile|account/,'profile'],[/ai studio|assistant|tutor|generate|blueprint|ai feedback|automatic remarks/,'ai'],[/doubt|chat|ask p4f/,'chat'],[/notification/,'bell'],[/progress|analytics|mastery|performance|history|insights|comparison|difficulty/,'chart'],[/assign|users|students|teachers|school/,'users'],[/paper library|library|resource|notebook|bookmark/,'folder'],[/planner|calendar/,'calendar'],[/notes|learn|book|revision/,'book'],[/worksheet|paper|test|assessment|practice|report/,'clipboard'],[/voice|listen/,'mic'],[/search/,'search'],[/download|offline/,'download'],[/refresh/,'refresh'],[/delete|trash/,'trash'],[/save/,'save'],[/back/,'back'],[/close/,'close'],[/menu/,'menu']];
 return rules.find(([r])=>r.test(s))?.[1]||'file';
}
function node(tag,attrs={}){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n}
function icon(name,path){const svg=node('svg',{viewBox:'0 0 32 32','aria-hidden':'true',class:'p4f-depth-icon'}),id=P+(++serial);const def=node('defs'),grad=node('linearGradient',{id,x1:'0',y1:'0',x2:'1',y2:'1'});for(const [offset,color] of [['0','#e9d5ff'],['.22','#b66df9'],['.55','#7c3aed'],['1','#4c1d95']])grad.append(node('stop',{offset,'stop-color':color}));def.append(grad);svg.append(def);const g=node('g',{transform:'translate(3 2) scale(1.08)',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}),d=path||paths[kind(name)]||paths.file;g.append(node('path',{d,transform:'translate(0 1.6)',stroke:'#42158b','stroke-width':'3.4'}),node('path',{d,stroke:'url(#'+id+')','stroke-width':'3.4'}),node('path',{d,transform:'translate(-.25 -.45)',stroke:'#fff','stroke-width':'.75',opacity:'.9'}));svg.append(g);return svg}
// Header icons intentionally use only a white/currentColor foreground. No backing tile.
function headerIcon(name,path){
 const svg=node('svg',{viewBox:'0 0 24 24','aria-hidden':'true',class:'p4f-header-glyph',fill:'none',stroke:'currentColor','stroke-width':'1.85','stroke-linecap':'round','stroke-linejoin':'round'});
 if(String(name).trim().toLowerCase()==='ai studio')svg.append(node('path',{d:'M12 1.7Q14 10 22.3 12Q14 14 12 22.3Q10 14 1.7 12Q10 10 12 1.7Z',fill:'currentColor',stroke:'none'}));
 else svg.append(node('path',{d:path||paths[kind(name)]||paths.file}));
 return svg;
}
function symbol(value){
 const svg=node('svg',{viewBox:'0 0 48 48','aria-hidden':'true',class:'p4f-depth-symbol'}),id=P+'symbol-'+(++serial),defs=node('defs'),g=node('linearGradient',{id,x1:'0',y1:'0',x2:'1',y2:'1'});for(const [offset,color] of [['0','#c084fc'],['.5','#7c3aed'],['1','#4c1d95']])g.append(node('stop',{offset,'stop-color':color}));defs.append(g);svg.append(defs,node('rect',{x:'5',y:'7',width:'38',height:'37',rx:'10',fill:'#3b0764'}),node('rect',{x:'4',y:'3',width:'38',height:'37',rx:'10',fill:'url(#'+id+')',stroke:'#fff','stroke-width':'.8'}));const t=node('text',{x:'23',y:'27','font-size':String(value).length>3?'13':'18','font-weight':'800','font-family':'system-ui,sans-serif','text-anchor':'middle',fill:'#fff'});t.textContent=String(value);svg.append(t);return svg
}
function actionText(message){const m=String(message).toLowerCase();if(m.includes('permanently delete'))return 'Delete permanently';if(m.startsWith('delete'))return 'Delete';if(m.startsWith('move to recycle'))return 'Move to Recycle Bin';if(m.startsWith('restore'))return 'Restore';if(m.startsWith('publish'))return 'Publish';if(m.startsWith('submit'))return 'Submit';if(m.startsWith('start'))return 'Start';if(m.startsWith('discard'))return 'Discard';if(m.startsWith('remove'))return 'Remove';if(m.startsWith('reject'))return 'Reject';if(m.startsWith('disable'))return 'Disable';if(m.startsWith('revoke'))return 'Revoke';return 'Continue'}
function next(){
 if(active||!queue.length)return;
 const {message,confirm,title,label,resolve}=queue.shift(),prior=document.activeElement;
 const d=make('dialog',null,'p4f-message-dialog'),head=make('div',null,'p4f-message-head'),titleEl=make('h2',title||(confirm?'Confirm action':'Physics4Fun')),body=make('p',message,'p4f-message-body'),actions=make('div',null,'p4f-message-actions'),id=P+'msg-'+(++serial);
 titleEl.id=id+'-title';body.id=id+'-body';d.setAttribute('aria-labelledby',titleEl.id);d.setAttribute('aria-describedby',body.id);d.setAttribute('aria-modal','true');head.append(icon(confirm?'confirm':'info',paths[confirm?'confirm':'info']),titleEl);d.append(head,body,actions);
 const cancel=make('button','Cancel','p4f-message-secondary'),ok=make('button',label||(confirm?actionText(message):'OK'),'p4f-message-primary');cancel.type=ok.type='button';if(confirm)actions.append(cancel);actions.append(ok);
 active=d;let closed=false;
 function finish(value){if(closed)return;closed=true;try{if(d.open&&typeof d.close==='function')d.close()}catch{}d.remove();active=null;resolve(value);if(prior?.isConnected)try{prior.focus({preventScroll:true})}catch{}queueMicrotask(next)}
 cancel.onclick=()=>finish(false);ok.onclick=()=>finish(confirm?true:undefined);d.addEventListener('cancel',e=>{e.preventDefault();finish(false)});d.addEventListener('close',()=>finish(false));d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();finish(false)}else if(e.key==='Tab'){e.preventDefault();if(confirm)(document.activeElement===cancel?ok:cancel).focus();else ok.focus()}});
 document.body.append(d);try{d.showModal()}catch{d.setAttribute('open','');d.classList.add('p4f-message-fallback')} (confirm?cancel:ok).focus();
}
function enqueue(message,confirm,options={}){return new Promise(resolve=>{queue.push({message:String(message??''),confirm,title:options.title,label:options.label,resolve});if(document.body)next();else document.addEventListener('DOMContentLoaded',next,{once:true})})}
// Existing branded assets and scientific diagrams remain unchanged. Only decorate
// small UI glyphs inside controls or known icon wrappers, never diagrams/charts.
const controlSelector='.p4f-vicon svg, .hubAlertGlyph svg, button svg, a svg, .p4f-icon svg, .ps-icon-wrap svg, .hubRecentIcon svg, .activityFieldLabel svg, .activityArt svg, .p4f-title-glyph';
function styleGlyph(svg){
 if(svg.classList.contains('p4f-depth-icon')||svg.classList.contains('p4f-header-glyph')||svg.dataset.p4fGlyph||svg.closest('math,mjx-container,.ps-brand-icon,.p4f-google-icon,[data-brand],.mathjax,.p4f-message-dialog,.smart-board,.smartBoard'))return;
 if(svg.querySelector('image,foreignObject,text,defs,linearGradient,radialGradient,filter'))return;
 const view=(svg.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);if(view.length!==4||view[2]>32||view[3]>32||view[2]<=0||view[3]<=0)return;
 if(svg.closest('button,a')?.matches('.p4f-google,.p4f-modal-google,[aria-label*="Google" i],[aria-label*="Gemini" i],[aria-label*="WhatsApp" i]'))return;
 if(svg.querySelector('[fill="#4285F4"],[fill="#34A853"],[fill="#FBBC04"]'))return;
 svg.dataset.p4fGlyph='true';
 // Match the same violet depth treatment without changing the original geometry.
 svg.classList.add('p4f-ui-glyph');const id=P+'glyph-'+(++serial),defs=node('defs'),grad=node('linearGradient',{id,x1:'0',y1:'0',x2:'1',y2:'1'});
 for(const [offset,color] of [['0','#e9d5ff'],['.22','#b66df9'],['.55','#7c3aed'],['1','#4c1d95']])grad.append(node('stop',{offset,'stop-color':color}));
 defs.append(grad);svg.prepend(defs);svg.style.setProperty('--p4f-glyph-paint','url(#'+id+')');
 const shapes=svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon');
 for(const shape of shapes){const cs=getComputedStyle(shape);if(cs.stroke!=='none'){shape.classList.add('p4f-stroked-glyph')}else if(cs.fill!=='none'&&cs.fill!=='transparent'){shape.classList.add('p4f-filled-glyph')}}
}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.(controlSelector))styleGlyph(root);root.querySelectorAll(controlSelector).forEach(styleGlyph)}
function start(){scan(document);const observer=new MutationObserver(records=>{for(const rec of records)for(const n of rec.addedNodes)scan(n)});observer.observe(document.body,{childList:true,subtree:true})}
window.P4FUI={icon,headerIcon,symbol,kind,paths,confirm:(m,o)=>enqueue(m,true,o),alert:(m,o)=>enqueue(m,false,o)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
