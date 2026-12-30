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
// The reference is the ORIGINAL static navigation: a compact illustration,
// violet sides, porcelain-white faces, restrained highlights and a ground shadow.
// Build volume out of surfaces, not stacked strokes or embossed outlines.
const p=(d,f='V',extra='')=>'<path d="'+d+'" fill="url(#'+f+')" '+extra+'/>';
const r=(x,y,w,h,rx,f='V')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="url(#'+f+')"/>';
const ball=(x,y,rad,f='B')=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="url(#'+f+')"/>';
const l=(d,color='#7950c1',w=3)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const hi=(d,w=2)=>'<path d="'+d+'" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="'+w+'" stroke-linecap="round"/>';
const depth=(d,f='V',dx=3,dy=5)=>p(d,'D','transform="translate('+dx+' '+dy+')"')+p(d,f);
const block=(x,y,w,h,rx=5,f='V')=>r(x+3,y+5,w,h,rx,'D')+r(x,y,w,h,rx,f);
const text=(x,y,t,size=22,color='#fff')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" font-family="Arial,sans-serif" font-weight="700" font-size="'+size+'" text-anchor="middle">'+t+'</text>';
const group=(body,transform)=>'<g transform="'+transform+'">'+body+'</g>';
const sparkle=(x=77,y=24,size=17)=>group(p('M0 -18Q3 -3 18 0Q3 3 0 18Q-3 3 -18 0Q-3 -3 0 -18Z','V')+hi('M0 -18Q3 -3 18 0',1.5),'translate('+x+' '+y+') scale('+size/18+')');
const page=(x=23,y=12,w=53,h=74)=>group(depth('M0 5Q0 0 5 0H35L53 18V69Q53 74 48 74H5Q0 74 0 69Z','W',3,4)+p('M35 0L53 18H39Q35 18 35 14Z','L')+hi('M5 3H32',1.4),'translate('+x+' '+y+') scale('+w/53+' '+h/74+')');
const lines=(x=34,y=37,n=3,w=31)=>Array.from({length:n},(_,i)=>r(x,y+i*9,i===n-1?w*.7:w,2.6,1.3,'I')).join('');
const pen=(x=67,y=50,angle=35)=>group(p('M0 5Q0 0 5 0H7Q12 0 12 5V50L6 61 0 50Z','D','transform="translate(2 3)"')+p('M0 5Q0 0 5 0H7Q12 0 12 5V47H0Z','V')+r(0,9,12,5,0,'W')+p('M0 47H12L6 60Z','W')+p('M3.5 55H8.5L6 60Z','D')+hi('M2.5 17V43',1.6),'translate('+x+' '+y+') rotate('+angle+') scale(.69)');
const openBook=(math=false)=>depth('M9 22Q30 12 50 27Q70 12 91 22V78Q73 71 50 87Q29 73 9 78Z','V',2,4)+p('M13 18Q33 9 50 24V78Q32 64 13 70Z','W')+p('M50 24Q67 9 87 18V70Q67 64 50 78Z','W')+l('M50 25V79','#a585e1',2)+hi('M15 19Q33 12 48 25M53 25Q70 12 85 19',1.2)+(math?l('M23 49l10-18 10 18ZM61 32h16M63 32v20m9-20v20','#8150cd',2.7):l('M21 29l21 5M21 39l21 5M21 49l17 4M58 34l21-5M58 44l21-5M58 54l17-4','#9878cc',2.2));
const folder=(mark='')=>depth('M10 25Q10 18 17 18H39L47 27H83Q88 27 88 34V77Q88 82 82 82H16Q10 82 10 76Z','D',2,4)+p('M14 21H37L45 31H80V63H14Z','L')+p('M19 29H78V66H19Z','W')+p('M9 39Q9 34 16 34H86Q93 34 91 40L82 79Q81 83 75 83H15Q9 83 9 77Z','V')+hi('M15 36H85',1.7)+(mark==='bookmark'?p('M57 34H72V62L64.5 55 57 62Z','W'):mark==='plus'?l('M60 58h17M68.5 49.5v17','#fff',3.2):mark==='check'?l('M60 55l6 6 11-13','#fff',3.5):'');
const clock=(stopwatch=false)=> (stopwatch?block(42,7,16,8,2,'V')+group(r(0,0,12,7,2,'D'),'translate(75 16) rotate(35)'):'')+ball(50,53,34,'D')+ball(47,49,34,'V')+ball(47,49,26,'W')+l('M47 27v4M47 67v4M25 49h4M65 49h4M47 35v15l12 8','#6f40bb',2.6)+ball(47,49,2.5,'V')+hi('M22 38Q29 23 43 19',2.1);
const bust=(x=50,y=44,scale=1)=>group(p('M-26 34V22Q-26 6-9 4H9Q26 6 26 22V34Z','D','transform="translate(3 4)"')+p('M-26 32V22Q-26 6-9 4H9Q26 6 26 22V32Q0 37-26 32Z','V')+ball(0,-11,17,'B')+hi('M-22 19Q-19 10-10 9',1.8),'translate('+x+' '+y+') scale('+scale+')');
const board=(content='graph')=>block(9,13,82,57,6,'V')+r(15,19,70,44,3,'W')+p('M42 71H57L60 83H69V88H30V83H39Z','D')+(content==='graph'?l('M24 51l14-13 12 6 20-18M66 26h6v6','#7950c1',3):content==='play'?p('M40 30L63 41 40 52Z','V'):l('M23 30h43M23 41h31M23 52h37','#9a7bcb',2.8))+hi('M16 14H82',1.4);
const check=(x,y,s=1)=>group(ball(0,0,10,'V')+l('M-4 0l3 3 6-7','#fff',2.4),'translate('+x+' '+y+') scale('+s+')');
const calendar=(mark='')=>block(14,19,72,62,7,'W')+r(14,19,72,17,6,'V')+r(25,10,7,20,3.5,'D')+r(68,10,7,20,3.5,'D')+Array.from({length:6},(_,i)=>r(24+i%3*20,44+Math.floor(i/3)*15,10,6,2,'L')).join('')+(mark==='clock'?group(clock(),'translate(52 45) scale(.47)'):mark==='check'?check(76,73,1.08):'');
const bookSpine=(x,y,w,h,tilt=0)=>group(block(0,0,w,h,3,'V')+r(3,6,3,h-12,1,'L')+r(7,11,w-11,3,1,'W')+r(7,h-11,w-11,2.5,1,'L'),'translate('+x+' '+y+') rotate('+tilt+')');
const question=()=>l('M38 38Q38 25 51 25Q64 25 64 37Q64 45 51 51V57','#fff',6)+ball(51,68,3.8,'W');
const chart=(mode='up')=>[0,1,2].map((i)=>{const x=17+i*24,h=[26,43,61][i];return p('M'+x+' '+(82-h)+'l11 -7 16 0v'+h+'l-11 7H'+x+'Z','D')+r(x,82-h,16,h,2,'V')+p('M'+x+' '+(82-h)+'l11 -7 16 0-11 7Z','L')}).join('')+l('M14 35l23-13 18 4 24-17m-8 0h9v9','#7950c1',2.6);
const shield=(content='check')=>depth('M50 9Q67 19 85 22V48Q85 72 50 89Q15 72 15 48V22Q34 19 50 9Z','V')+p('M50 16Q66 24 78 26V48Q78 67 50 81Q22 67 22 48V26Z','L')+p('M50 21Q65 28 72 29V47Q72 62 50 74Q28 62 28 47V29Z','V')+(content==='lock'?r(39,43,22,22,4,'W')+l('M43 43v-6a7 7 0 0 1 14 0v6','#fff',3.5):l('M38 49l9 9 16-20','#fff',5))+hi('M22 26Q36 23 48 17',1.7);
const gear=()=>depth('M43 10H57L60 21 67 24 77 19 87 29 82 39 85 46 96 49V62L85 65 82 72 87 82 77 91 67 86 60 89 57 98H43L40 89 33 86 23 91 13 82 18 72 15 65 4 62V49L15 46 18 39 13 29 23 19 33 24 40 21Z','V',1.5,3)+ball(50,54,21,'D')+ball(50,51,15,'W')+hi('M18 34l8-8M43 13h12',2);
const art={
 book:()=>openBook(),
 notes:()=>block(24,12,55,73,6,'V')+r(30,15,49,66,4,'W')+r(26,15,8,66,3,'L')+[23,37,51,65].map(y=>r(16,y,19,5,2.5,'D')+r(16,y-1,19,3,1.5,'L')).join('')+lines(42,30,4,27)+hi('M39 16H74',1.5),
 descriptive:()=>page(20,10,55,74)+lines(31,35,4,31)+pen(78,43,38),
 objective:()=>page(24,11,53,74)+[0,1,2].map((i)=>ball(36,32+i*15,4,i===1?'V':'L')+r(45,30+i*15,22,3,1.5,'I')).join('')+check(73,75,1.03),
 worksheet:()=>block(20,13,59,71,5,'V')+r(25,17,49,61,3,'W')+r(31,26,37,7,2,'L')+[0,1,2].map(i=>r(32,40+i*11,7,6,1.3,'L')+r(44,41+i*11,23,3,1.5,'I')).join('')+pen(84,55,40),
 clipboard:()=>block(20,17,61,69,5,'V')+r(25,22,51,58,3,'W')+block(36,10,28,14,4,'V')+l('M33 39l4 4 7-9M33 56l4 4 7-9','#7742cb',3)+r(50,39,17,3,1,'I')+r(50,56,17,3,1,'I'),
 mock:()=>clock(true),
 slides:()=>board(),
 lab:()=>depth('M39 15H61V21H58V46L81 77Q86 86 76 86H24Q14 86 19 77L42 46V21H39Z','L',2,4)+p('M43 22H57V46L78 77Q82 82 75 82H25Q18 82 22 77L43 46Z','W')+p('M29 65Q45 58 57 65Q67 70 72 66L79 78Q81 82 74 82H26Q20 82 23 78Z','V')+block(37,10,26,9,2,'V')+hi('M44 27V45L29 68',2.8)+ball(57,69,3,'L')+ball(45,75,3,'W')+ball(60,52,2.5,'L'),
 experiments:()=>group(block(0,0,19,60,9,'L')+r(2,27,15,30,7,'V')+hi('M4 7V24',2)+r(-2,-3,23,7,2,'V'),'translate(26 23) rotate(-23)')+group(block(0,0,19,66,9,'W')+r(2,35,15,28,7,'V')+hi('M4 8V28',2)+r(-2,-3,23,7,2,'D'),'translate(55 15) rotate(20)')+sparkle(80,24,10)+ball(21,17,4,'B'),
 game:()=>depth('M30 29H70Q83 29 90 45L95 65Q98 82 85 83Q79 83 68 68H32Q21 83 15 83Q2 82 5 65L10 45Q17 29 30 29Z','V',2,4)+p('M23 31Q28 25 35 25H65Q76 25 81 32L88 49Q89 56 82 56H18Q11 56 13 49Z','L')+l('M28 40v20M18 50h20','#fff',5)+ball(70,43,5,'W')+ball(81,52,4.8,'B')+r(43,57,14,4,2,'D'),
 chart:()=>chart(),
 student:()=>bust(50,52,.99)+depth('M12 29L50 12 88 29 50 47Z','V',2,3)+p('M27 39L50 48 73 39V51Q50 64 27 51Z','D')+l('M87 29v23','#8a4ed1',2.6)+ball(87,54,3,'B'),
 teacher:()=>group(board('lesson'),'translate(28 0) scale(.73)')+bust(30,54,.87)+p('M43 59L67 40 69 44 46 66Z','D'),
 users:()=>bust(29,46,.72)+bust(74,45,.70)+bust(51,48,.94),
 referral:()=>bust(36,46,.9)+depth('M62 17H85V39H77V28L57 48 51 42 72 21H62Z','V',2,3)+ball(76,69,13,'B')+l('M68 69h16M76 61v16','#fff',3),
 profile:()=>bust(50,46,1.12),
 classroom:()=>group(board('lesson'),'translate(27 6) scale(.71)')+bust(29,57,.81)+p('M44 60L65 40 70 44 48 68Z','V'),
 teaching:()=>group(board('lesson'),'translate(25 1) scale(.74)')+bust(28,58,.78)+p('M42 60L63 42 66 45 45 65Z','D')+sparkle(79,23,10),
 school:()=>depth('M13 38L50 12 87 38V83H13Z','V')+p('M20 40H80V80H20Z','W')+p('M9 36L50 8 91 36 86 43 50 20 14 43Z','V')+ball(50,31,5,'B')+[25,60].map(x=>r(x,47,15,14,2,'L')).join('')+r(43,59,15,22,2,'V')+hi('M15 35L50 12',2),
 ai:()=>depth('M50 7Q60 40 93 50Q60 60 50 93Q40 60 7 50Q40 40 50 7Z','V',2,3)+p('M50 7Q60 40 93 50L50 51 7 50Q40 40 50 7Z','L')+hi('M50 7Q60 40 93 50',2),
 chat:()=>depth('M14 20Q14 14 21 14H81Q88 14 88 21V59Q88 66 81 66H43L25 83V66H21Q14 66 14 59Z','V')+p('M20 21H81V59H43L29 72V59H20Z','W')+r(30,32,40,3,1.5,'I')+r(30,44,26,3,1.5,'I'),
 doubts:()=>depth('M26 13H85Q91 13 91 19V54Q91 60 85 60H72V72L56 60H26Q20 60 20 54V19Q20 13 26 13Z','L')+depth('M12 30H66Q73 30 73 37V71Q73 78 66 78H33L18 89V78H12Q6 78 6 71V37Q6 30 12 30Z','V',2,4)+l('M30 45Q30 36 40 36Q49 36 49 45Q49 51 40 56V60','#fff',4.3)+ball(40,68,2.8,'W'),
 folder:()=>folder(),
 resources:()=>group(folder(),'translate(15 -2) scale(.82)')+group(folder(),'translate(-2 10) scale(.84)'),
 myresources:()=>folder('bookmark'),
 library:()=>bookSpine(16,18,21,63)+bookSpine(41,13,19,68)+bookSpine(67,17,19,64,-10),
 chapters:()=>group(openBook(),'translate(5 2) scale(.90)')+p('M58 18H69V42L63.5 37 58 42Z','V'),
 drafts:()=>group(page(24,12,51,72),'rotate(-9 50 47)')+lines(33,36,3,29)+pen(76,37,30),
 history:()=>group(bust(33,42,.83),'translate(-4 0)')+group(clock(),'translate(39 33) scale(.57)'),
 activity:()=>group(clock(),'translate(-4 0) scale(.93)')+check(78,74,.95),
 questions:()=>group(block(0,0,48,62,5,'L'),'translate(35 12) rotate(8)')+block(15,21,59,65,6,'V')+group(question(),'translate(-6 8)')+check(79,76,.83),
 glossary:()=>depth('M20 14H78V80H25Q19 80 19 73V21Q19 14 20 14Z','V',3,5)+p('M25 80H78V86H27Q22 86 22 82Z','W')+r(23,17,6,61,2,'D')+text(53,40,'A',26)+text(53,68,'Z',24)+hi('M34 17H74',1.8),
 shield:()=>shield(),
 payment:()=>block(9,25,81,53,8,'V')+p('M10 37H90V48H10Z','D')+r(20,55,14,10,2,'W')+r(59,65,21,3,1.5,'L')+hi('M17 26H83',1.7),
 calendar:()=>calendar(),
 trophy:()=>depth('M29 16H71V44Q71 61 56 66V78H69V86H31V78H44V66Q29 61 29 44Z','V')+l('M30 25H12Q12 48 31 50M70 25H88Q88 48 69 50','#9364df',6)+p('M34 20H66V43Q66 55 50 62Q34 55 34 43Z','L')+hi('M38 23V41Q38 49 45 53',2),
 bell:()=>ball(50,83,8,'B')+depth('M19 72Q30 62 30 39Q30 20 50 18Q70 20 70 39Q70 62 81 72Q82 77 77 77H23Q18 77 19 72Z','V',2,4)+ball(50,17,5,'B')+hi('M35 41Q35 28 46 24',2.8),
 bulk:()=>block(14,13,59,73,6,'V')+r(20,19,47,60,3,'W')+r(20,19,47,13,3,'L')+l('M35 33V77M51 33V77M21 44H66M21 57H66M21 68H66','#b399df',2.2)+ball(76,70,15,'B')+l('M69 70h14M76 63v14','#fff',3.5),
 maths:()=>openBook(true),
 formula:()=>page(23,10,54,75)+text(50,50,'Σ',33,'#7c3aed')+l('M35 62h30M35 69h17','#a288cc',2.8),
 mind:()=>l('M25 23L50 50 76 22M24 77L50 50 77 75','#a582dd',4.5)+ball(50,50,15,'B')+ball(24,23,10,'B')+ball(76,22,10,'B')+ball(24,77,10,'B')+ball(77,75,10,'B'),
 flash:()=>group(block(0,0,54,55,6,'L'),'translate(31 13) rotate(9)')+block(12,25,62,53,6,'W')+p('M48 31L29 54H44L38 71 61 46H46Z','V')+hi('M17 28H69',1.5),
 file:()=>page()+lines(),
 examples:()=>page(22,10,55,75)+r(33,28,28,5,2,'L')+text(39,49,'1',20,'#7946c9')+text(61,49,'2',20,'#7946c9')+r(33,59,34,3,1.5,'I')+r(33,68,25,3,1.5,'I'),
 pastpaper:()=>page(19,13,53,73)+lines(30,35,3,28)+group(clock(),'translate(53 42) scale(.48)'),
 video:()=>board('play'),
 review:()=>page(18,11,52,74)+lines(29,35,3,27)+group(check(0,0,1.5),'translate(73 69)')+sparkle(78,22,9),
 bookmark:()=>block(18,12,64,74,5,'V')+r(23,16,54,65,3,'W')+p('M50 12H68V64L59 54 50 64Z','V')+hi('M25 18H45',2),
 requests:()=>folder('plus')+check(77,70,.9),
 settings:()=>group(gear(),'translate(8 1) scale(.84)'),
 id:()=>block(9,23,82,55,8,'V')+r(15,29,70,43,5,'W')+group(bust(0,0,.39),'translate(33 49)')+r(49,37,28,4,2,'I')+r(49,48,23,3,1.5,'L')+r(49,58,17,3,1.5,'L'),
 camera:()=>block(10,29,80,48,8,'V')+r(29,19,29,17,4,'V')+ball(50,53,19,'D')+ball(50,51,14,'B')+ball(46,46,5,'W')+r(73,35,8,5,1.5,'W'),
 appearance:()=>depth('M72 15Q46 20 44 45Q42 68 72 76Q44 93 24 73Q8 58 15 34Q24 10 50 10Z','V')+sparkle(76,32,13)+sparkle(84,55,8),
 link:()=>group(block(0,0,52,24,12,'V')+r(8,7,36,10,5,'W'),'translate(14 57) rotate(-42)')+group(block(0,0,52,24,12,'L')+r(8,7,36,10,5,'W'),'translate(39 35) rotate(-42)'),
 logout:()=>block(16,14,36,69,5,'D')+r(22,20,24,57,3,'W')+depth('M48 41H72V28L92 49 72 70V57H48Z','V',2,3),
 edit:()=>group(page(15,15,47,65),'rotate(-5 40 47)')+lines(24,39,3,26)+pen(77,26,34),
 copy:()=>group(page(31,9,49,68),'rotate(7 56 43)')+page(15,22,52,66)+lines(26,45,3,27),
 upload:()=>depth('M43 72H57V34H72L50 12 28 34H43Z','V',2,3)+depth('M13 67H24V79H76V67H87V85Q87 89 82 89H18Q13 89 13 85Z','L',2,3),
 printer:()=>block(24,13,52,29,4,'W')+block(10,32,80,36,7,'V')+r(19,40,62,7,2,'D')+ball(77,55,3,'L')+p('M24 56H76V86H24Z','W')+lines(32,65,2,33),
 share:()=>l('M22 51L76 22M22 51L76 77','#9d78df',5)+ball(23,51,14,'B')+ball(77,21,12,'B')+ball(77,78,12,'B'),
 external:()=>block(13,30,56,55,6,'V')+r(19,36,44,43,3,'W')+depth('M60 12H89V41H80V28L49 59 42 52 73 21H60Z','V',2,3),
 markread:()=>block(11,22,78,57,7,'V')+p('M12 25L50 53 88 25Z','W')+p('M17 73L40 49 50 57 61 49 83 73Z','L')+check(79,76,1.15),
 help:()=>ball(50,52,35,'D')+ball(48,48,35,'V')+group(question(),'translate(-3 -4) scale(.97)'),
 search:()=>ball(39,40,27,'D')+ball(37,37,26,'V')+ball(37,37,18,'W')+group(block(0,0,13,32,5,'V'),'translate(55 55) rotate(-42)')+hi('M16 32Q20 18 33 16',2),
 download:()=>depth('M43 12H57V52H72L50 74 28 52H43Z','V',2,3)+depth('M13 67H24V79H76V67H87V85Q87 89 82 89H18Q13 89 13 85Z','L',2,3),
 refresh:()=>depth('M17 49Q17 22 44 15Q68 9 83 30L90 19V45H64L75 35Q61 20 44 27Q28 33 28 49Z','V',2,3)+depth('M83 51Q83 78 56 85Q32 91 17 70L10 81V55H36L25 65Q39 80 56 73Q72 67 72 51Z','L',2,3),
 save:()=>depth('M17 13H72L87 28V82Q87 87 82 87H17Q12 87 12 82V18Q12 13 17 13Z','V')+r(27,13,42,24,3,'W')+r(55,16,8,18,2,'D')+r(27,51,47,32,3,'W')+r(35,59,31,3,1.5,'L')+r(35,67,25,3,1.5,'L'),
 trash:()=>depth('M27 29H73L68 85H32Z','V',2,4)+block(19,19,62,10,3,'L')+r(39,12,22,9,3,'D')+l('M40 39v34M50 39v34M60 39v34','#e7d9ff',3),
 info:()=>ball(50,52,35,'D')+ball(48,48,35,'V')+ball(48,30,4.5,'W')+r(44,41,8,27,3,'W'),
 confirm:()=>ball(50,52,35,'D')+ball(48,48,35,'V')+l('M31 48l11 11 22-25','#fff',6),
 menu:()=>[24,45,66].map(y=>block(14,y,72,10,5,'V')).join(''),
 filter:()=>depth('M12 18H88L61 51V77L39 87V51Z','V',2,3)+hi('M20 20H80',2),
 back:()=>depth('M12 50L42 20V41H85V59H42V80Z','V',2,3),
 close:()=>depth('M22 14L50 42 78 14 87 23 59 51 87 79 78 88 50 60 22 88 13 79 41 51 13 23Z','V',2,3),
 mic:()=>block(35,10,30,49,15,'V')+hi('M40 23V40',2.5)+l('M23 44V48Q23 70 50 70Q77 70 77 48V44M50 71V84M37 84H63','#8c63d5',5),
 play:()=>ball(50,52,37,'D')+ball(48,48,37,'V')+p('M38 30L66 48 38 66Z','W'),
 overview:()=>[0,1,2,3].map(i=>block(14+i%2*40,13+Math.floor(i/2)*39,30,29,5,i===2?'L':'V')).join(''),
 average:()=>[0,1,2].map(i=>block(18+i*24,76-[32,51,42][i],16,[32,51,42][i],2,'V')).join('')+l('M10 47H89','#a581db',3),
 least:()=>[0,1,2].map(i=>block(16+i*24,79-[52,37,19][i],17,[52,37,19][i],2,i===2?'L':'V')).join('')+l('M14 14l27 13 16-3 23 15m-10-1 10 1-1-9','#7950c1',3),
 accuracy:()=>ball(50,53,37,'D')+ball(47,49,37,'V')+ball(47,49,29,'W')+ball(47,49,21,'L')+ball(47,49,12,'V')+ball(47,49,4,'W')+p('M52 45L75 17 84 18 86 27 58 50Z','D')+hi('M72 21l9-1',1.5),
 rank:()=>p('M32 14L48 47 62 14 77 17 58 55H43L17 17Z','V')+ball(50,65,23,'D')+ball(48,62,23,'B')+text(48,70,'1',24),
 streak:()=>depth('M47 8Q65 26 59 40Q71 35 72 25Q95 51 79 75Q69 90 50 90Q17 90 16 64Q16 41 31 29Q29 45 40 49Q52 30 47 8Z','V')+p('M49 48Q64 60 60 66Q69 65 70 60Q75 81 50 85Q31 84 34 70Z','L'),
 compare:()=>bust(30,43,.68)+bust(72,43,.68)+r(15,74,25,8,3,'V')+r(58,68,27,14,3,'L'),
 analytics:()=>depth('M47 11V49H85A38 38 0 1 1 47 11Z','V',2,3)+p('M53 8A35 35 0 0 1 89 43H53Z','L')+hi('M18 38Q25 19 43 14',2),
 checkbook:()=>page()+lines(34,33,3,29)+check(75,72,1.45),
 assignment:()=>group(art.clipboard(),'translate(-4 -4) scale(.94)')+check(77,74,1.2),
 planner:()=>calendar('check'),
 trial:()=>calendar('clock'),
 notification:()=>art.bell(),
 smartboard:()=>board('lesson')+pen(84,62,42),
 atom:()=>'<g fill="none" stroke="url(#L)" stroke-width="4"><ellipse cx="50" cy="50" rx="13" ry="40"/><ellipse cx="50" cy="50" rx="13" ry="40" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="13" ry="40" transform="rotate(120 50 50)"/></g>'+ball(50,50,11,'B')+ball(50,11,5,'V')+ball(16,69,5,'V')+ball(85,69,5,'V'),
 heart:()=>depth('M50 84L16 50Q0 33 16 19Q34 4 50 25Q66 4 84 19Q100 33 84 50Z','V')+hi('M18 24Q31 14 42 26',2),
 toolbox:()=>block(9,32,82,49,7,'V')+l('M36 32V22Q36 17 42 17H58Q64 17 64 22V32','#7e49ce',6)+r(9,42,82,8,1,'L')+r(41,43,18,13,3,'W'),
};
function artKind(name){
 const s=String(name??'').toLowerCase().trim().replace(/\s*\(\d+\)\s*$/,'').replace(/\s+/g,' ');
 if(Object.hasOwn(art,s))return s;
 const exact={'worksheets visited':'worksheet','worksheets completed':'checkbook','chapters visited':'chapters','learning days':'calendar','best score':'trophy','highest score':'trophy','least score':'least','lowest score':'least','average score':'average','accuracy':'accuracy','students':'student','teachers':'teacher','my students':'student','my teachers':'teacher','pending teachers':'trial','active accounts':'confirm','registered users':'users','registered schools':'school','active schools':'school','pending schools':'trial','academic details':'chapters','wallet':'payment','sync':'refresh'};if(Object.hasOwn(exact,s))return exact[s];
 const rules=[
 [/^(learn|learning resources)$/,'book'],[/^notes$|chapter notes|notebook/,'notes'],[/^descriptive(?: questions)?$/,'descriptive'],[/^objective(?: questions)?$|multiple choice|mcq/,'objective'],[/worksheet/,'worksheet'],[/^assessments?$|mock tests?|^mock$|^tests$/,'mock'],
 [/^students?$|^my students$/,'student'],[/^teachers?$|^my teachers$/,'teacher'],[/average score/,'average'],[/best score|highest score/,'trophy'],[/least score|lowest score/,'least'],[/accuracy/,'accuracy'],[/worksheets completed/,'checkbook'],[/worksheets visited/,'worksheet'],[/chapters visited/,'chapters'],[/learning days/,'calendar'],[/^progress$|^my progress$|^chart$/,'chart'],[/^overview$|^dashboard$/,'overview'],[/^classroom$|^classes$|live classroom/,'classroom'],[/ifp teaching|teaching mode/,'teaching'],[/^schools?$|registered schools/,'school'],[/users|user management|^students$|^teachers$|registered users/,'users'],[/referr|refer & earn/,'referral'],
 [/^ai studio$|^ai$/,'ai'],[/doubts|ask p4f/,'doubts'],[/paper library|^library$|knowledge library/,'library'],[/^my resources$/,'myresources'],[/^resources$|saved resources|content hub|content manager/,'resources'],[/^chapters$/,'chapters'],[/drafts?$/,'drafts'],[/student history|student activity history/,'history'],[/recent|activity|history/,'activity'],
 [/^presentations?$|^ppts?$|^slides$/,'slides'],[/what if|experiments?/,'experiments'],[/simulations?|laboratory/,'lab'],[/play (&|and) learn|games?/,'game'],[/mind maps?|knowledge maps?/,'mind'],[/flash ?cards?/,'flash'],[/glossary|dictionary/,'glossary'],[/manage questions|question management|question reports/,'questions'],
 [/account security|security centre|permissions|^shield$/,'shield'],[/payments?|subscriptions?|invoice|billing|revenue/,'payment'],[/bulk registration/,'bulk'],[/maths4physics|maths/,'maths'],[/formula/,'formula'],[/examples/,'examples'],[/previous year|^pyq[s]?$/,'pastpaper'],[/runthrough|shorts|video/,'video'],[/review & improve|mistake book|smart revision/,'review'],
 [/personal details|profile & settings|^profile$/,'profile'],[/notification|announcements|notice/,'bell'],[/^saved$|bookmark/,'bookmark'],[/user requests|requests/,'requests'],[/preferences|settings|control centre/,'settings'],[/account information|registration id/,'id'],[/avatar|picture|camera/,'camera'],
 [/appearance|theme/,'appearance'],[/connected services|integration|^link$/,'link'],[/sign out|logout/,'logout'],[/^edit|^change profile picture/,'edit'],[/^duplicate|^copy/,'copy'],[/^upload/,'upload'],[/^print/,'printer'],[/^share/,'share'],[/^mark.*read/,'markread'],[/^open external/,'external'],[/download|offline|^export/,'download'],[/retry|refresh|sync/,'refresh'],[/save/,'save'],[/search/,'search'],[/filter/,'filter'],[/delete|trash|recycle/,'trash'],[/back/,'back'],[/close/,'close'],[/menu/,'menu'],
 [/rank|medal/,'rank'],[/streak/,'streak'],[/student comparison/,'compare'],[/analytics|analysis|insights|difficulty|mastery|report|performance|results/,'analytics'],[/assignment|assign students/,'assignment'],[/planner|calendar/,'planner'],[/trial/,'trial'],[/trophy|challenge|competitive exams|achievements/,'trophy'],[/voice|mic|listen/,'mic'],[/smart board/,'smartboard'],[/3d knowledge|physics/,'atom'],[/manage|teaching tools|public tools/,'toolbox'],[/practice|checkbook/,'checkbook'],[/parent report/,'heart'],[/question paper|create paper/,'clipboard'],
 ];return rules.find(([pattern])=>pattern.test(s))?.[1];
}
function gradient(id,colors){const g=node('linearGradient',{id,x1:'0%',y1:'0%',x2:'86%',y2:'100%'});colors.forEach(([offset,color])=>g.append(node('stop',{offset,'stop-color':color})));return g}
function icon(name,path,light=false){
 const id=P+(++serial),svg=node('svg',{viewBox:'0 0 100 100','aria-hidden':'true',class:'p4f-depth-icon'+(light?' p4f-header-glyph':''),fill:'none',stroke:'none'});
 const defs=node('defs'),palettes={
  V:light?[['0','#f5edff'],['.19','#c9a6fa'],['.48','#a264ed'],['.76','#7c3aed'],['1','#4c1d95']]:[['0','#b78af8'],['.36','#9552ea'],['.68','#7c3aed'],['1','#5b21b6']],
  D:light?[['0','#8350d4'],['1','#351065']]:[['0','#8252d2'],['1','#422083']],W:light?[['0','#fff'],['1','#e9dcff']]:[['0','#ffffff'],['.65','#f8f4ff'],['1','#e3d5fa']],L:light?[['0','#f5edff'],['1','#b792ec']]:[['0','#f4edff'],['.5','#d5bcfa'],['1','#a578e3']],I:light?[['0','#a16aee'],['1','#591bb2']]:[['0','#a883d9'],['1','#8054c3']],
  S:light?[['0','#fff'],['.32','#e5caff'],['.65','#aa6df5'],['1','#6623c2']]:[['0','#a77ce8'],['1','#6a2ad1']]
 };
 for(const [key,stops] of Object.entries(palettes))defs.append(gradient(id+key,stops));
 const radial=node('radialGradient',{id:id+'B',cx:'32%',cy:'23%',r:'80%'});for(const [offset,color] of (light?[['0','#fff'],['.35','#d8baff'],['.7','#a168ed'],['1','#5b21b6']]:[['0','#f8efff'],['.38','#c2a0f8'],['.75','#9560e4'],['1','#6326bd']]))radial.append(node('stop',{offset,'stop-color':color}));defs.append(radial);
 // A fine white silhouette keeps the sculpted violet faces readable on the violet title bar.
 if(light){const edge=node('filter',{id:id+'Edge',x:'-12%',y:'-12%',width:'124%',height:'124%','color-interpolation-filters':'sRGB'});edge.append(node('feMorphology',{in:'SourceAlpha',operator:'dilate',radius:'1.5',result:'rim'}),node('feFlood',{'flood-color':'#fff','flood-opacity':'.86',result:'white'}),node('feComposite',{in:'white',in2:'rim',operator:'in',result:'keyline'}));const merge=node('feMerge');merge.append(node('feMergeNode',{in:'keyline'}),node('feMergeNode',{in:'SourceGraphic'}));edge.append(merge);defs.append(edge)}
 svg.append(defs);
 const key=(light&&art[name]?name:'')||artKind(name)||(!path&&art[kind(name)]?kind(name):'');
 // For unknown section labels, use their actual supplied geometry, but never
 // the old dark external outline + doubled white bevel. This is deliberately
 // a clean compact control glyph, not a faux embossed card illustration.
 if(key&&art[key]){
  if(!light)svg.append(node('ellipse',{cx:'50',cy:'93',rx:'30',ry:'3',fill:'#6d28d9',opacity:'.075'}));
  const front=node('g',{transform:'translate(2 1) scale(.96)',...(light?{filter:'url(#'+id+'Edge)'}:{})});
  front.innerHTML=(light&&headerArtwork[key]?headerArtwork[key]():art[key]()).replace(/#([VDWLIBS])(?=\))/g,(_,n)=>'#'+id+n);
  svg.append(front);svg.classList.add('p4f-filled-art');svg.setAttribute('data-icon-art',key);
 }else{
  const g=node('g',{transform:'translate(9 7) scale(3.35)',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'}),d=path||paths[kind(name)]||paths.file;
  if(light)g.append(node('path',{d,stroke:'#f7efff','stroke-width':'3.15'}));
  g.append(node('path',{d,stroke:'url(#'+id+'S)','stroke-width':'2.25'}));svg.append(g);svg.classList.add('p4f-compact-art');
 }
 return svg;
}
const headerArtwork={
 bell:()=>ball(51,82,10,'D')+ball(48,80,8,'W')+depth('M14 65Q24 56 25 38Q26 18 45 14Q46 7 50 7Q54 7 55 14Q74 18 75 38Q76 56 86 65L88 72Q88 79 80 79H20Q12 79 12 72Z','V',3,4)+p('M15 68Q50 73 85 68L86 74Q86 78 80 78H20Q14 78 14 74Z','D')+p('M18 65Q50 70 82 65L84 71Q84 74 79 74H21Q16 74 16 71Z','L')+hi('M31 41Q31 23 44 20',4)+hi('M23 69Q50 73 77 69',2)+ball(50,12,4,'W'),
 menu:()=>[25,49,73].map(y=>r(15,y+4,74,13,6,'D')+r(12,y,74,13,6,'V')+r(17,y+1,64,4,2,'W')+hi('M20 '+(y+3)+'H77',1.5)).join(''),
 search:()=>group(block(0,0,16,35,6,'V')+hi('M4 5V23',2),'translate(55 55) rotate(-44)')+ball(40,40,28,'D')+ball(36,35,27,'V')+ball(36,35,19,'W')+ball(35,35,14,'L')+hi('M21 34Q23 21 36 20',3),
 filter:()=>depth('M10 18H90L61 49V76L40 87V49Z','V',3,5)+p('M10 18H90L81 28H19Z','W')+p('M40 49L50 56V79L40 87Z','L')+hi('M20 31L41 49',2.5)
};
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
 const inHeader=!!svg.closest('body>header,.p4f-learning-topbar,#schoolHeader');
 if(inHeader&&svg.classList.contains('p4f-depth-icon')&&!svg.classList.contains('p4f-header-glyph')){const key=svg.getAttribute('data-icon-art');if(key&&art[key]){svg.replaceWith(headerIcon(key));return;}}
 if(inHeader&&svg.dataset.p4fGlyph){svg.classList.add('p4f-light-glyph');return;}
 if(svg.classList.contains('p4f-depth-icon')||svg.classList.contains('p4f-header-glyph')||svg.dataset.p4fGlyph||svg.closest('math,mjx-container,.ps-brand-icon,.p4f-google-icon,[data-brand],.mathjax,.smart-board,.smartBoard,.p4fa-avatar,.p4fa-avatar-grid,[data-avatar],.m4-depth-icon,.activityArt'))return;
 const learningLabel=learningLabels[svg.closest('.sec-btn')?.id];
 if(learningLabel&&svg.closest('.sec-icon-3d')&&artKind(learningLabel)){
  svg.replaceWith(icon(learningLabel));return;
 }
 if(svg.querySelector('image,foreignObject,text,defs,linearGradient,radialGradient,filter,use'))return;
 const view=(svg.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
 if(view.length!==4||view[2]>32||view[3]>32||view[2]<=0||view[3]<=0)return;
 const control=svg.closest('button,a');
 if(control?.matches('.p4f-google,.p4f-modal-google,[aria-label*="Google" i],[aria-label*="Gemini" i],[aria-label*="WhatsApp" i],[title*="Google" i],[title*="Gemini" i],[title*="WhatsApp" i]'))return;
 if(svg.querySelector('[fill="#4285F4" i],[fill="#34A853" i],[fill="#FBBC04" i],[fill="#25D366" i],[fill="#EA4335" i]'))return;
 const label=(control?.getAttribute('aria-label')||control?.getAttribute('title')||'').trim().toLowerCase();
 const titleBar=!!svg.closest('body>header,.p4f-learning-topbar,#schoolHeader');
 // Only stable semantic controls (not toggle/direction/visibility states)
 // receive a full pictogram. Preserve logos, DOM handlers and touch targets.
 const actions=[[/^close(?: menu)?$/,'close'],[/^open (?:right-side )?(?:menu|navigation)$|^menu$/,'menu'],[/^notifications?(?:\s*[·(].*)?$/,'bell'],[/^downloads?(?:\s.*)?$|^export(?: content)?$/,'download'],[/^save(?: changes| paper| profile| in paper library)?$/,'save'],[/^refresh(?:\s.*)?$|^regenerate question$/,'refresh'],[/^back(?: to (?:overview|previous section))?$/,'back'],[/^search(?: resources| users| accounts| dashboard)?$/,'search'],[/^filter(?:s| role| status| mock tests)?$|^publication filter$/,'filter'],[/^sign out$|^logout$/,'logout'],[/^delete(?: paper| question)?$|^remove question$|^trash$/,'trash'],[/^edit(?: question| paper| profile)?$/,'edit'],[/^duplicate paper$|^copy$/,'copy'],[/^upload(?: file)?$/,'upload'],[/^print(?: paper| selected content)?$/,'printer'],[/^share(?: file| actual file using your device)?$/,'share'],[/^mark (?:all )?read$/,'markread']];
 const action=actions.find(([pattern])=>pattern.test(label))?.[1];
 if(action){
  const polished=icon(action,undefined,titleBar);
  svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('fill','none');svg.setAttribute('stroke','none');svg.setAttribute('aria-hidden','true');
  svg.classList.add('p4f-depth-icon','p4f-filled-art');if(titleBar)svg.classList.add('p4f-header-glyph');
  svg.setAttribute('data-icon-art',action);svg.replaceChildren(...polished.childNodes);return;
 }
 const shapes=[...svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon')];
 if(!shapes.length)return;
 // Inspect the inherited paint before changing anything. This keeps the
 // original geometry (including toggles and direction arrows) intact.
 const paint=shapes.map(shape=>{const cs=getComputedStyle(shape);return [shape,cs.stroke!=='none',cs.fill!=='none'&&cs.fill!=='transparent']});
 const id=P+'glyph-'+(++serial),defs=node('defs'),grad=gradient(id,[['0','#d8b4fe'],['.24','#a855f7'],['.62','#7c3aed'],['1','#5b21b6']]);
 const pale=gradient(id+'L',[['0','#fff'],['.30','#e5caff'],['.65','#ad78f3'],['1','#6d28d9']]);
 defs.append(grad,pale);svg.prepend(defs);svg.dataset.p4fGlyph='true';svg.classList.add('p4f-ui-glyph');
 svg.style.setProperty('--p4f-glyph-normal','url(#'+id+')');svg.style.setProperty('--p4f-glyph-light','url(#'+id+'L)');
 for(const [shape,stroke,fill] of paint){if(stroke)shape.classList.add('p4f-stroked-glyph');else if(fill)shape.classList.add('p4f-filled-glyph')}
 // Most buttons on dark surfaces explicitly set a white foreground. Keep
 // contrast on these controls without flattening their bevel into plain white.
 if(titleBar||(control&&/^rgba?\(\s*25[0-5],\s*25[0-5],\s*25[0-5]/.test(getComputedStyle(control).color)))svg.classList.add('p4f-light-glyph');
}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.(controlSelector))styleGlyph(root);const owner=root.closest?.('svg');if(owner?.matches(controlSelector))styleGlyph(owner);root.querySelectorAll(controlSelector).forEach(styleGlyph)}
function start(){scan(document);const observer=new MutationObserver(records=>{for(const rec of records)for(const n of rec.addedNodes)scan(n)});observer.observe(document.body,{childList:true,subtree:true})}
window.P4FUI={icon,headerIcon,symbol,kind,artKind,paths,confirm:(m,o)=>enqueue(m,true,o),alert:(m,o)=>enqueue(m,false,o)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
