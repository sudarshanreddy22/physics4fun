/* Shared violet-and-white UI. Do not load on Smart Board pages. */
(()=>{
'use strict';
if(window.P4FUI||/\/smart-board(?:-remote)?(?:\.html)?$/i.test(location.pathname))return;
const NS='http://www.w3.org/2000/svg',P='p4f-ui-',make=(t,txt,cls)=>{const n=document.createElement(t);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
document.documentElement.classList.add('p4f-unified-ui');
let serial=0,queue=[],active=null;
const paths={
 referral:'M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M2 18v-3q0-5 6-5t6 5v3z M16 4h6v6 M15 11l7-7 M18 15v6 M15 18h6',
 id:'M3 4h18v16H3z M8 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M5 16q3-5 6 0 M14 8h4 M14 12h4 M14 16h4',
 link:'M10 8l3-3a5 5 0 0 1 7 7l-3 3M14 16l-3 3a5 5 0 0 1-7-7l3-3M8 16l8-8',
 logout:'M9 3H3v18h6 M14 8l4 4-4 4 M8 12h13',
 camera:'M3 6h4l2-3h6l2 3h4v15H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 appearance:'M20 14a9 9 0 0 1-10-11 9 9 0 1 0 10 11z',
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
 const rules=[[/referral|refer & earn/,'referral'],[/registration id|account information|^id$/,'id'],[/connected services|^link$/,'link'],[/sign out|logout/,'logout'],[/avatar|camera|picture/,'camera'],[/appearance|theme/,'appearance'],[/subscription|payment|invoice/,'payment'],[/bulk registration/,'bulk'],[/school/,'school'],[/maths4physics|maths|formula|equation/,'maths'],[/flashcard/,'flash'],[/mind map|knowledge map/,'mind'],[/presentation|ppt|smart board|classroom/,'slides'],[/simulation|laboratory|experiment|3d knowledge/,'lab'],[/play|game|challenge/,'game'],[/streak|achievement|award/,'trophy'],[/security|permission/,'shield'],[/settings|integration|control centre/,'settings'],[/profile|account/,'profile'],[/ai studio|assistant|tutor|generate|blueprint|ai feedback|automatic remarks/,'ai'],[/doubt|chat|ask p4f/,'chat'],[/notification/,'bell'],[/progress|analytics|mastery|performance|history|insights|comparison|difficulty/,'chart'],[/assign|users|students|teachers|school/,'users'],[/paper library|library|resource|notebook|bookmark/,'folder'],[/planner|calendar/,'calendar'],[/notes|learn|book|revision/,'book'],[/worksheet|paper|test|assessment|practice|report/,'clipboard'],[/voice|listen/,'mic'],[/search/,'search'],[/download|offline/,'download'],[/refresh/,'refresh'],[/delete|trash/,'trash'],[/save/,'save'],[/back/,'back'],[/close/,'close'],[/menu/,'menu']];
 return rules.find(([r])=>r.test(s))?.[1]||'file';
}
function node(tag,attrs={}){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n}
// The original bottom tabs use a violet face, dark extruded edge and a white
// bevel. Carry those same materials into individual, untiled section symbols.
const face=(d)=>'<path d="'+d+'" fill="url(#V)" stroke="#5b21b6" stroke-width=".8"/>';
const paper=(d)=>'<path d="'+d+'" fill="url(#W)" stroke="#7c3aed" stroke-width=".8"/>';
const ink=(d)=>'<path d="'+d+'" fill="none" stroke="#6d28d9" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>';
const white=(d)=>'<path d="'+d+'" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>';
const dot=(x,y,r=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#V)" stroke="#5b21b6" stroke-width=".55"/>';
const art={
 book:()=>face('M2 4Q7 2 12 5Q17 2 22 4V20Q17 18 12 21Q7 18 2 20Z')+paper('M3 3Q7 1.5 12 5V18Q7 15.5 3 17Z')+paper('M12 5Q17 1.5 21 3V17Q17 15.5 12 18Z')+ink('M5 7l4 1M5 10l4 1M5 13l4 1M15 8l4-1M15 11l4-1M15 14l4-1'),
 notes:()=>face('M4 2H17L21 6V22H4Z')+paper('M6 2H16L20 6V20H6Z')+face('M16 2V7H20Z')+ink('M9 9h8M9 12h8M9 15h6')+face('M2 5h5v2H2zM2 10h5v2H2zM2 15h5v2H2z'),
 worksheet:()=>face('M3 3h18v19H3z')+paper('M5 3h14v17H5z')+ink('M7 7h3v3H7zM12 8h5M7 13h3v3H7zM12 14h5')+face('M17 15l4-4 2 2-4 4-3 1Z'),
 clipboard:()=>face('M4 4h16v18H4z')+paper('M6 6h12v14H6z')+face('M8 2h8v5H8z')+ink('M8 11l2 2 4-4M8 16h8'),
 mock:()=>face('M9 1h6v3H9zM17 4l3-2 2 3-3 2z')+'<circle cx="12" cy="13" r="9" fill="url(#V)" stroke="#5b21b6" stroke-width=".8"/><circle cx="12" cy="13" r="6.8" fill="url(#W)"/>'+ink('M12 7v6l4 2M12 19v1M5 13h1M18 13h1'),
 slides:()=>face('M2 3h20v14H2zM10 17h4v4h4v2H6v-2h4z')+paper('M4 5h16v10H4z')+ink('M6 13l4-4 3 2 5-4'),
 lab:()=>face('M9 2h6v2h-1v6l7 10q1 2-2 2H5q-3 0-2-2l7-10V4H9z')+paper('M11 5h2v6l6 9H5l6-9z')+face('M7 16q4-3 10 0l2 4H5z')+white('M9 18h2')+dot(14,13,1),
 game:()=>face('M6 6h12q3 0 5 10t-5 3l-3-3H9l-3 3q-7 7-5-3T6 6Z')+white('M6 10v5M3.5 12.5h5')+'<circle cx="16" cy="11" r="1.35" fill="#fff"/><circle cx="19" cy="14" r="1.35" fill="#e9d5ff"/>',
 chart:()=>face('M3 14h4v8H3zM10 10h4v12h-4zM17 5h4v17h-4z')+paper('M3 14l2-2h4l-2 2zM10 10l2-2h4l-2 2zM17 5l2-2h4l-2 2z')+ink('M2 9l6-4 5 1 7-5M16 1h4v4'),
 users:()=>dot(8,6,4)+dot(18,8,3)+face('M12 22v-5q0-6 6-6t5 6v5z')+face('M1 22v-6q0-6 7-6t7 6v6z')+white('M3 17q1-4 5-4'),
 referral:()=>dot(7,6,4)+face('M1 21v-5q0-6 6-6t6 6v5z')+white('M3 16q1-3 4-4')+face('M15 3h8v8h-3V8l-5 5-2-2 5-5h-3z')+dot(18,18,4.5)+white('M15.5 18h5M18 15.5v5'),
 profile:()=>dot(12,6.5,5)+face('M3 22v-5q0-6 9-6t9 6v5Z')+white('M6 17q1-3 4-4'),
 classroom:()=>face('M7 2h15v14H7z')+paper('M9 4h11v10H9z')+ink('M11 7h7M11 10h5')+dot(5,10,3.5)+face('M0 23v-5q0-5 5-5t5 5v5zM9 16l7-4 1 2-7 5z'),
 school:()=>face('M2 8L12 1 22 8v14H2Z')+paper('M4 9h16v12H4z')+dot(12,6,1.7)+face('M6 11h3v4H6zM15 11h3v4h-3zM10 16h4v5h-4z'),
 ai:()=>face('M12 1Q14 9 23 12Q14 14 12 23Q9 15 1 12Q9 9 12 1Z')+paper('M12 1Q14 9 23 12L12 12 1 12Q9 9 12 1Z'),
 chat:()=>face('M2 3h20v14H10l-6 5v-5H2z')+paper('M4 5h16v10H4z')+ink('M7 8h10M7 11h7'),
 folder:()=>face('M2 4h8l2 3h10v15H2z')+paper('M3 9h18l-2 11H2z')+ink('M7 13h9M7 16h6'),
 library:()=>face('M2 3h5v18H2zM9 3h5v18H9zM16 3l5-1 3 18-5 1z')+white('M4 7h1M4 17h1M11 7h1M11 17h1M19 7l1 4'),
 shield:()=>face('M12 1l10 4v7q0 7-10 11Q2 19 2 12V5Z')+paper('M12 4l7 3v5q0 5-7 8Q5 17 5 12V7Z')+ink('M8 12l3 3 5-6'),
 payment:()=>face('M1 5h22v15H1z')+paper('M3 7h18v3H3z')+white('M5 15h6M16 15h3'),
 calendar:()=>face('M2 4h20v18H2z')+paper('M4 9h16v11H4z')+face('M6 1h2v6H6zM16 1h2v6h-2z')+ink('M7 12h2M12 12h2M17 12h1M7 16h2M12 16h2'),
 trophy:()=>face('M6 3H1v6q0 5 7 5v-3Q4 11 4 7h3zM18 3h5v6q0 5-7 5v-3q4 0 4-4h-3zM6 1h12v8q0 5-5 7v3h5v3H6v-3h5v-3q-5-2-5-7Z')+white('M9 4v5q0 2 2 3'),
 bell:()=>dot(12,21,2)+face('M3 18q3-3 3-8a6 6 0 1 1 12 0q0 5 3 8Z')+white('M8 11q0-4 3-5'),
 bulk:()=>face('M2 3h15v18H2z')+paper('M4 5h11v14H4z')+ink('M4 9h11M4 13h11M9 5v14')+dot(18,17,5)+white('M15 17h6M18 14v6'),
 maths:()=>face('M3 2h18v20H3z')+paper('M5 4h14v5H5z')+white('M6 13h4M8 11v4M14 13h4M14 17l4 3M18 17l-4 3M6 18h4'),
 mind:()=>ink('M12 12L5 5M12 12l7-7M12 12l-7 7M12 12l7 7')+dot(12,12,4)+dot(4,4,3)+dot(20,4,3)+dot(4,20,3)+dot(20,20,3),
 flash:()=>face('M5 2h17v15H5z')+paper('M2 6h17v15H2z')+face('M11 8l-4 6h4l-1 5 6-7h-5z'),
 file:()=>face('M4 2h12l5 5v15H4z')+paper('M6 3h9l5 5v12H6z')+face('M15 3v5h5z')+ink('M8 11h9M8 14h9M8 17h6'),
};
function artKind(name){
 const s=String(name).toLowerCase().trim().replace(/\s*\(\d+\)\s*$/,'');
 const rules=[
 [/^(learn|learning resources|book)$/,'book'],[/^notes$|^chapter notes$|^notebook$/,'notes'],[/^worksheets?$|^worksheet practice$/,'worksheet'],[/^assessments?$|^mock tests?$|^mock$/,'mock'],
 [/^progress$|^my progress$|^chart$/,'chart'],[/^classroom$|^classes$/,'classroom'],[/^schools?$|^school$/,'school'],[/^users$|^user management$|^students$|^teachers$/,'users'],
 [/^referrals?$|^refer & earn$/,'referral'],[/^ai studio$|^ai$/,'ai'],[/^doubts$|^doubts inbox$|^chat$/,'chat'],[/^paper library$|^library$/,'library'],[/^my resources$|^folder$/,'folder'],
 [/^presentations?$|^ppts?$|^slides$/,'slides'],[/^(chapter )?simulations?$|^lab$/,'lab'],[/^play (&|and) learn$|^games?$|^game$/,'game'],
 [/^shield$|^account security$|^permissions$/,'shield'],[/^payment$|^payments$|^subscription$|^wallet$/,'payment'],[/^bulk registration$|^bulk$/,'bulk'],[/^maths4physics$|^maths$/,'maths'],
 [/^mind maps?$|^mind$/,'mind'],[/^flashcards?$|^flash$/,'flash'],[/^personal details$|^profile$|^profile & settings$/,'profile'],[/^notification(s)?$|^bell$/,'bell'],
 [/^calendar$/,'calendar'],[/^trophy$|^achievements$/,'trophy'],[/^clipboard$/,'clipboard'],[/^file$/,'file']
 ];return rules.find(([r])=>r.test(s))?.[1];
}
function gradient(id,colors){const g=node('linearGradient',{id,x1:'0%',y1:'0%',x2:'85%',y2:'100%'});colors.forEach(([offset,color])=>g.append(node('stop',{offset,'stop-color':color})));return g}
function icon(name,path,light=false){
 const id=P+(++serial),svg=node('svg',{viewBox:'0 0 32 32','aria-hidden':'true',class:'p4f-depth-icon'+(light?' p4f-header-glyph':'')});
 const defs=node('defs');defs.append(gradient(id+'V',light?[['0','#fff'],['.35','#ede1ff'],['1','#bca0ff']]:[['0','#c084fc'],['.30','#a855f7'],['.65','#7c3aed'],['1','#5b21b6']]),gradient(id+'W',[['0','#fff'],['1','#e9d5ff']]),gradient(id+'S',light?[['0','#fff'],['.65','#f5edff'],['1','#d8b4fe']]:[['0','#dfb8ff'],['.25','#a855f7'],['.62','#7c3aed'],['1','#5b21b6']]));
 svg.append(defs);
 const k=artKind(name)||(!path?kind(name):null),drawing=art[k];
 if(drawing&&!light){
  const front=node('g',{transform:'translate(3 2) scale(1.08)'});
  front.innerHTML=drawing().replaceAll('#V','#'+id+'V').replaceAll('#W','#'+id+'W');
  // A single dropped silhouette supplies the bottom-tab style edge, with
  // separate face colours so the pictogram reads clearly even at 24px.
  svg.append(front);svg.classList.add('p4f-filled-art');
 }else{
  const g=node('g',{transform:'translate(3 2) scale(1.08)',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
  const d=path||paths[kind(name)]||paths.file;
  g.append(node('path',{d,transform:'translate(.45 1.05)',stroke:light?'#32115f':'#4c1d95','stroke-width':'2.65',opacity:'.9'}),node('path',{d,stroke:'url(#'+id+'S)','stroke-width':'2.45'}),node('path',{d,transform:'translate(-.16 -.35)',stroke:'#fff','stroke-width':'.55',opacity:light?'.9':'.8'}));svg.append(g);
 }
 return svg;
}
// The same relief material in a high-contrast lavender/white version for the
// purple title bar; no backing tile, no flat monochrome replacement.
function headerIcon(name,path){return icon(name,path,true)}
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
const learningLabels={
 'btn-notes':'Notes','btn-iit-notes':'Notes','btn-pyq':'Previous year questions',
 'btn-desc':'Descriptive questions','btn-objective':'Objective questions','btn-runthrough':'Chapter runthrough',
 'btn-ppt':'PPTs','btn-iit-ppt':'PPTs','btn-flash':'Flashcards','btn-sim':'Simulations',
 'btn-games':'Games','btn-mind':'Mind map','btn-gloss':'Glossary','btn-iit-playlearn':'Play & Learn',
 'btn-iit-compexams':'Competitive exams','btn-iit-examples':'Examples','btn-iit-formulas':'Formula sheet','btn-iit-worksheets':'Worksheets'
};
const controlSelector='.sec-icon-3d svg,.p4f-shell-icon svg,.p4f-vicon svg,.hubAlertGlyph svg,button svg,a svg,.p4f-icon svg,.ps-icon-wrap svg,.hubRecentIcon svg,.activityFieldLabel svg,.p4f-title-glyph,.p4fa-icon svg,.p4f-history-dot svg,.p4f-event-icon svg,.p4f-next-icon svg,.p4f-header-icon svg,.p4f-menu-icon svg,.p4f-nav-icon svg,.activityIcon svg,.activity-icon svg,.hub-icon svg';
function styleGlyph(svg){
 if(svg.classList.contains('p4f-depth-icon')||svg.classList.contains('p4f-header-glyph')||svg.dataset.p4fGlyph||svg.closest('math,mjx-container,.ps-brand-icon,.p4f-google-icon,[data-brand],.mathjax,.smart-board,.smartBoard,.p4fa-avatar,.p4fa-avatar-grid,[data-avatar],.m4-depth-icon,.activityArt'))return;
 if(svg.querySelector('image,foreignObject,text,defs,linearGradient,radialGradient,filter,use'))return;
 const view=(svg.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
 if(view.length!==4||view[2]>32||view[3]>32||view[2]<=0||view[3]<=0)return;
 const control=svg.closest('button,a');
 if(control?.matches('.p4f-google,.p4f-modal-google,[aria-label*="Google" i],[aria-label*="Gemini" i],[aria-label*="WhatsApp" i]'))return;
 if(svg.querySelector('[fill="#4285F4" i],[fill="#34A853" i],[fill="#FBBC04" i],[fill="#25D366" i],[fill="#EA4335" i]'))return;
 const shapes=[...svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon')];
 if(!shapes.length)return;
 const learningLabel=learningLabels[svg.closest('.sec-btn')?.id];
 if(learningLabel && svg.closest('.sec-icon-3d') && artKind(learningLabel)){
  svg.replaceWith(icon(learningLabel));return;
 }
 // Inspect the inherited paint before changing anything. This keeps the
 // original geometry (including toggles and direction arrows) intact.
 const paint=shapes.map(shape=>{const cs=getComputedStyle(shape);return [shape,cs.stroke!=='none',cs.fill!=='none'&&cs.fill!=='transparent']});
 const id=P+'glyph-'+(++serial),defs=node('defs'),grad=gradient(id,[['0','#d8b4fe'],['.24','#a855f7'],['.62','#7c3aed'],['1','#5b21b6']]);
 const pale=gradient(id+'L',[['0','#fff'],['.55','#f4eaff'],['1','#c4a5ff']]);
 defs.append(grad,pale);svg.prepend(defs);svg.dataset.p4fGlyph='true';svg.classList.add('p4f-ui-glyph');
 svg.style.setProperty('--p4f-glyph-normal','url(#'+id+')');svg.style.setProperty('--p4f-glyph-light','url(#'+id+'L)');
 for(const [shape,stroke,fill] of paint){if(stroke)shape.classList.add('p4f-stroked-glyph');else if(fill)shape.classList.add('p4f-filled-glyph')}
 // Most buttons on dark surfaces explicitly set a white foreground. Keep
 // contrast on these controls without flattening their bevel into plain white.
 if(control&&/^rgba?\(\s*25[0-5],\s*25[0-5],\s*25[0-5]/.test(getComputedStyle(control).color))svg.classList.add('p4f-light-glyph');
}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.(controlSelector))styleGlyph(root);const owner=root.closest?.('svg');if(owner?.matches(controlSelector))styleGlyph(owner);root.querySelectorAll(controlSelector).forEach(styleGlyph)}
function start(){scan(document);const observer=new MutationObserver(records=>{for(const rec of records)for(const n of rec.addedNodes)scan(n)});observer.observe(document.body,{childList:true,subtree:true})}
window.P4FUI={icon,headerIcon,symbol,kind,paths,confirm:(m,o)=>enqueue(m,true,o),alert:(m,o)=>enqueue(m,false,o)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
