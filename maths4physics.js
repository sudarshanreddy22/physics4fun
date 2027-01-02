/* Maths4Physics learning workbench, embedded in the role dashboards. */
(()=>{
'use strict';
const C=window.P4FMathsCore;
if(!C)return;
const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const B=(text,fn,cls='m4-button')=>{const b=E('button',text,cls);b.type='button';b.onclick=fn;return b};
const title=(p,t)=>p.append(E('h3',t,'m4-title'));
const status=(p,text='')=>{const n=E('p',text,'m4-status');n.setAttribute('role','status');p.append(n);return n};
const FORMAT='Maths4Physics challenge';
const topicMap=new Map(C.topics.map(t=>[t.id,t]));
const levels=['All','Foundation','Physics toolkit','Advanced'];
const levelName={'All':'All','Foundation':'Basics','Physics toolkit':'Physics Tools','Advanced':'Advanced'};
const topicName=t=>({'integers':'Signed Numbers','powers':'Powers','operations':'BODMAS','decimals':'Decimals & %','ratio':'Ratios','units':'Unit Conversion','algebra':'Equations','statistics':'Averages'})[t.id]||t.name;
const gameName=t=>({'tables':'Table Master','addition':'Number Ninja','subtraction':'Number Ninja','multiplication':'Number Ninja','division':'Number Ninja','maths-battle':'Maths Battle','integers':'Integer Runner','fractions':'Fraction Pizza','algebra':'Formula Builder','units':'Unit Converter Race','graphs':'Graph Detective'})[t.id]||'Challenge';
const mathArtwork={
 "integers":"<rect x=\"12\" y=\"32\" width=\"104\" height=\"47\" rx=\"9\" fill=\"url(#m4D)\" transform=\"translate(2 5)\"/><rect x=\"12\" y=\"32\" width=\"104\" height=\"47\" rx=\"9\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M21 55H107M21 55l7-6m-7 6 7 6m79-6-7-6m7 6-7 6\" stroke=\"#7c3aed\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M36 48v14M50 48v14M64 46v18M78 48v14M92 48v14\" stroke=\"#a78bfa\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"33\" r=\"15\" fill=\"url(#m4L)\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M29 33H43\" stroke=\"#6d28d9\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"92\" cy=\"33\" r=\"15\" fill=\"url(#m4V)\" stroke=\"#fff\" stroke-width=\"2\"/><path d=\"M85 33H99M92 26v14\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"64\" y=\"76\" font-weight=\"bold\" font-size=\"13\" text-anchor=\"middle\" fill=\"#6d28d9\">0</text>",
 "operations":"<rect x=\"30\" y=\"13\" width=\"70\" height=\"87\" rx=\"9\" fill=\"url(#m4D)\"/><rect x=\"24\" y=\"8\" width=\"70\" height=\"87\" rx=\"9\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><rect x=\"34\" y=\"18\" width=\"50\" height=\"20\" rx=\"4\" fill=\"url(#m4V)\"/><text x=\"77\" y=\"33\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\" fill=\"#fff\">2\u00d73</text><g fill=\"#ede9fe\"><rect x=\"34\" y=\"46\" width=\"22\" height=\"20\" rx=\"4\"/><rect x=\"62\" y=\"46\" width=\"22\" height=\"20\" rx=\"4\"/><rect x=\"34\" y=\"71\" width=\"22\" height=\"16\" rx=\"4\"/></g><rect x=\"62\" y=\"71\" width=\"22\" height=\"16\" rx=\"4\" fill=\"url(#m4V)\"/><path d=\"M39 56h12M45 50v12M67 56h12M40 75l10 9m0-9-10 9\" stroke=\"#7c3aed\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M67 77h12m-12 5h12\" stroke=\"#fff\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>",
 "fractions":"<circle cx=\"65\" cy=\"59\" r=\"39\" fill=\"url(#m4D)\"/><circle cx=\"61\" cy=\"53\" r=\"39\" fill=\"url(#m4W)\" stroke=\"#a78bfa\" stroke-width=\"2\"/><path d=\"M61 53V14A39 39 0 1 1 22 53Z\" fill=\"url(#m4V)\"/><path d=\"M61 14V92M22 53H100\" stroke=\"#fff\" stroke-width=\"3\"/><circle cx=\"99\" cy=\"80\" r=\"19\" fill=\"url(#m4W)\" stroke=\"#a78bfa\" stroke-width=\"2\"/><text x=\"99\" y=\"85\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#6d28d9\">\u00be</text>",
 "decimals":"<circle cx=\"64\" cy=\"57\" r=\"39\" fill=\"url(#m4D)\"/><circle cx=\"60\" cy=\"51\" r=\"39\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M60 12A39 39 0 1 1 21 51H39A21 21 0 1 0 60 30Z\" fill=\"url(#m4V)\"/><path d=\"M60 12V30A21 21 0 0 0 39 51H21A39 39 0 0 1 60 12Z\" fill=\"#ede9fe\"/><text x=\"60\" y=\"57\" font-size=\"21\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">%</text><rect x=\"80\" y=\"74\" width=\"34\" height=\"22\" rx=\"6\" fill=\"url(#m4W)\" stroke=\"#a78bfa\"/><text x=\"97\" y=\"89\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#6d28d9\">.75</text>",
 "ratio":"<rect x=\"14\" y=\"19\" width=\"100\" height=\"77\" rx=\"8\" fill=\"url(#m4D)\" transform=\"translate(2 4)\"/><rect x=\"14\" y=\"19\" width=\"100\" height=\"77\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><g fill=\"url(#m4V)\"><rect x=\"26\" y=\"32\" width=\"23\" height=\"24\" rx=\"4\"/><rect x=\"53\" y=\"32\" width=\"23\" height=\"24\" rx=\"4\"/></g><g fill=\"url(#m4L)\" stroke=\"#a78bfa\"><rect x=\"26\" y=\"64\" width=\"23\" height=\"24\" rx=\"4\"/><rect x=\"53\" y=\"64\" width=\"23\" height=\"24\" rx=\"4\"/><rect x=\"80\" y=\"64\" width=\"23\" height=\"24\" rx=\"4\"/></g><text x=\"94\" y=\"50\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#6d28d9\">2:3</text>",
 "units":"<g transform=\"rotate(-28 64 57)\"><rect x=\"11\" y=\"35\" width=\"108\" height=\"42\" rx=\"6\" fill=\"url(#m4D)\" transform=\"translate(0 5)\"/><rect x=\"11\" y=\"35\" width=\"108\" height=\"42\" rx=\"6\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M22 36v17M33 36v10M44 36v17M55 36v10M66 36v17M77 36v10M88 36v17M99 36v10M110 36v17\" stroke=\"#7c3aed\" stroke-width=\"2.8\"/><path d=\"M23 65H107\" stroke=\"#a78bfa\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"65\" y=\"63\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">cm</text></g><path d=\"M18 28H65M18 28l8-6m-8 6 8 6m39-6-8-6m8 6-8 6\" stroke=\"#7c3aed\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/>",
 "powers":"<g transform=\"translate(15 18)\"><path d=\"M0 26L27 12 55 25 28 40Z\" fill=\"url(#m4L)\" stroke=\"#a78bfa\"/><path d=\"M0 26L28 40V72L0 58Z\" fill=\"url(#m4V)\"/><path d=\"M28 40L55 25V57L28 72Z\" fill=\"url(#m4D)\"/><path d=\"M0 42L28 56 55 41M14 19L42 34V64M15 34V65M41 19L14 34\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"1.6\"/></g><rect x=\"76\" y=\"19\" width=\"41\" height=\"41\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><text x=\"97\" y=\"46\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">x\u00b2</text>",
 "roots":"<path d=\"M24 22H90V88H24Z\" fill=\"url(#m4D)\" transform=\"translate(4 4)\"/><rect x=\"24\" y=\"18\" width=\"66\" height=\"66\" rx=\"4\" fill=\"url(#m4L)\" stroke=\"#7c3aed\" stroke-width=\"2\"/><path d=\"M46 18V84M68 18V84M24 40H90M24 62H90\" stroke=\"#fff\" stroke-width=\"2.5\"/><path d=\"M17 94H90M24 89v10M90 89v10\" stroke=\"#7c3aed\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"72\" y=\"54\" width=\"43\" height=\"39\" rx=\"7\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"1.8\"/><path d=\"M79 72l5 2 5 10 7-23h13\" stroke=\"#7c3aed\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
 "notation":"<rect x=\"11\" y=\"23\" width=\"106\" height=\"64\" rx=\"9\" fill=\"url(#m4D)\" transform=\"translate(2 5)\"/><rect x=\"11\" y=\"23\" width=\"106\" height=\"64\" rx=\"9\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><rect x=\"19\" y=\"30\" width=\"89\" height=\"32\" rx=\"5\" fill=\"url(#m4V)\"/><text x=\"63\" y=\"52\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#fff\">3\u00d710\u00b3</text><g fill=\"#a78bfa\"><circle cx=\"30\" cy=\"74\" r=\"3\"/><circle cx=\"48\" cy=\"74\" r=\"3\"/><circle cx=\"66\" cy=\"74\" r=\"3\"/><circle cx=\"84\" cy=\"74\" r=\"3\"/><circle cx=\"101\" cy=\"74\" r=\"3\"/></g><path d=\"M35 74H96M96 74l-7-5m7 5-7 5\" stroke=\"#7c3aed\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "inverse":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M30 25V80H93\" stroke=\"#a78bfa\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M40 28Q45 66 92 70\" stroke=\"#7c3aed\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"53\" cy=\"57\" r=\"4.5\" fill=\"#5b21b6\" stroke=\"#fff\" stroke-width=\"1.5\"/><path d=\"M53 80V57H30\" stroke=\"#a78bfa\" stroke-dasharray=\"4 3\" fill=\"none\"/><text x=\"81\" y=\"40\" font-size=\"15\" font-weight=\"bold\" fill=\"#6d28d9\">1/x</text>",
 "algebra":"<path d=\"M64 24V89M41 94H88\" stroke=\"url(#m4D)\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M64 19V85M44 90H83M18 36H110\" stroke=\"url(#m4V)\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"35\" r=\"7\" fill=\"url(#m4W)\" stroke=\"#7c3aed\" stroke-width=\"2\"/><path d=\"M24 37L12 67M24 37L36 67M104 37L92 67M104 37L116 67\" stroke=\"#a78bfa\" stroke-width=\"2.5\"/><path d=\"M8 67H40Q36 81 24 81Q12 81 8 67Z\" fill=\"url(#m4V)\"/><path d=\"M88 67H120Q116 81 104 81Q92 81 88 67Z\" fill=\"url(#m4V)\"/><rect x=\"15\" y=\"49\" width=\"21\" height=\"18\" rx=\"4\" fill=\"url(#m4W)\" stroke=\"#b99bf3\"/><text x=\"25\" y=\"62\" font-size=\"15\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">x</text><rect x=\"93\" y=\"49\" width=\"21\" height=\"18\" rx=\"4\" fill=\"url(#m4W)\" stroke=\"#b99bf3\"/><text x=\"104\" y=\"62\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">4</text>",
 "geometry":"<path d=\"M17 38L65 14 111 34 63 59Z\" fill=\"url(#m4L)\" stroke=\"#a78bfa\" stroke-width=\"1.6\"/><path d=\"M17 38L63 59V99L17 78Z\" fill=\"url(#m4V)\"/><path d=\"M63 59L111 34V74L63 99Z\" fill=\"url(#m4D)\"/><path d=\"M17 38L63 59 111 34M63 59V99\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".55\" stroke-width=\"2.5\"/><path d=\"M12 86L57 107M9 89l6-7M54 110l6-7M118 35v39M114 35h8M114 74h8\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
 "pythagoras":"<path d=\"M19 88V24L104 88Z\" fill=\"url(#m4D)\" transform=\"translate(4 4)\"/><path d=\"M19 88V24L104 88Z\" fill=\"url(#m4W)\" stroke=\"#7c3aed\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M19 71H36V88\" stroke=\"#a78bfa\" fill=\"none\" stroke-width=\"3\"/><path d=\"M19 24L104 88\" stroke=\"url(#m4V)\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"32\" y=\"59\" font-size=\"14\" font-weight=\"bold\" fill=\"#6d28d9\">a</text><text x=\"67\" y=\"84\" font-size=\"14\" font-weight=\"bold\" fill=\"#6d28d9\">b</text><text x=\"69\" y=\"46\" font-size=\"15\" font-weight=\"bold\" fill=\"#6d28d9\">c</text>",
 "trig":"<path d=\"M13 83A51 51 0 0 1 115 83H13Z\" fill=\"url(#m4D)\" transform=\"translate(2 5)\"/><path d=\"M13 83A51 51 0 0 1 115 83H13Z\" fill=\"url(#m4L)\" stroke=\"#a78bfa\" stroke-width=\"2\"/><path d=\"M22 83A42 42 0 0 1 106 83\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M64 32V45M39 39l6 11M20 57l11 7M89 39l-6 11M108 57l-11 7\" stroke=\"#7c3aed\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M64 83H105M64 83L92 41\" stroke=\"#6d28d9\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M82 83A18 18 0 0 0 74 68\" stroke=\"#7c3aed\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"64\" cy=\"83\" r=\"5\" fill=\"url(#m4V)\"/><text x=\"90\" y=\"72\" font-size=\"14\" font-weight=\"bold\" fill=\"#5b21b6\">\u03b8</text>",
 "graphs":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M28 27V80H96M28 66H96M28 52H96M28 38H96M46 27V80M64 27V80M82 27V80\" stroke=\"#e8dcfc\" stroke-width=\"1.7\" fill=\"none\"/><path d=\"M28 24V80H98\" stroke=\"#a78bfa\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M36 72L91 31\" stroke=\"url(#m4V)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M36 72H91V31\" stroke=\"#a78bfa\" stroke-width=\"2\" stroke-dasharray=\"4 3\" fill=\"none\"/><circle cx=\"36\" cy=\"72\" r=\"4\" fill=\"#6d28d9\"/><circle cx=\"91\" cy=\"31\" r=\"4\" fill=\"#6d28d9\"/>",
 "vectors":"<path d=\"M23 86H91L107 43L39 43Z\" fill=\"#ede9fe\" stroke=\"#c4a8f5\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\"/><path d=\"M23 86H90\" stroke=\"#a78bfa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M79 78L94 86 79 94Z\" fill=\"#a78bfa\"/><path d=\"M92 85L107 43\" stroke=\"#a78bfa\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M97 49L109 37 113 54Z\" fill=\"#a78bfa\"/><path d=\"M23 86L105 43\" stroke=\"url(#m4D)\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M23 82L102 40\" stroke=\"url(#m4V)\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M82 40L113 33 98 57Z\" fill=\"url(#m4V)\"/><circle cx=\"23\" cy=\"86\" r=\"5.5\" fill=\"#6d28d9\" stroke=\"#fff\" stroke-width=\"1.5\"/>",
 "statistics":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M27 81H96\" stroke=\"#a78bfa\" stroke-width=\"2\"/><rect x=\"31\" y=\"51\" width=\"16\" height=\"30\" rx=\"3\" fill=\"url(#m4L)\"/><rect x=\"53\" y=\"34\" width=\"16\" height=\"47\" rx=\"3\" fill=\"url(#m4V)\"/><rect x=\"75\" y=\"43\" width=\"16\" height=\"38\" rx=\"3\" fill=\"url(#m4V)\"/><path d=\"M26 43H96\" stroke=\"#7c3aed\" stroke-width=\"2.5\" stroke-dasharray=\"5 3\"/><text x=\"84\" y=\"27\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#6d28d9\">\u03bc</text>",
 "derivative":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M29 24V80H96\" stroke=\"#a78bfa\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M30 78Q72 77 88 26\" stroke=\"url(#m4V)\" stroke-width=\"4.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M50 82L94 28\" stroke=\"#a78bfa\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"73\" cy=\"54\" r=\"6\" fill=\"#6d28d9\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"47\" y=\"37\" font-size=\"14\" font-style=\"italic\" font-weight=\"bold\" fill=\"#6d28d9\">dx/dt</text>",
 "integral":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M29 24V80H96\" stroke=\"#a78bfa\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M30 80L90 32V80Z\" fill=\"url(#m4L)\"/><path d=\"M30 80L90 32\" stroke=\"url(#m4V)\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M44 69V80M56 59V80M68 50V80M80 40V80\" stroke=\"#fff\" stroke-width=\"1.6\"/><text x=\"42\" y=\"43\" font-size=\"26\" font-weight=\"bold\" fill=\"#6d28d9\">\u222b</text>",
 "logs":"<rect x=\"19\" y=\"15\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4D)\"/><rect x=\"15\" y=\"10\" width=\"93\" height=\"84\" rx=\"8\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M29 24V80H96\" stroke=\"#a78bfa\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M32 78Q35 40 92 29\" stroke=\"url(#m4V)\" stroke-width=\"4.5\" fill=\"none\" stroke-linecap=\"round\"/><g fill=\"#6d28d9\" stroke=\"#fff\" stroke-width=\"1.5\"><circle cx=\"42\" cy=\"50\" r=\"4.5\"/><circle cx=\"65\" cy=\"38\" r=\"4.5\"/><circle cx=\"92\" cy=\"29\" r=\"4.5\"/></g><text x=\"75\" y=\"68\" font-size=\"15\" font-weight=\"bold\" fill=\"#6d28d9\">log</text>",
 "xp":"<path d=\"M66 13L30 58H56L47 101 104 43H74L86 13Z\" fill=\"url(#m4D)\" transform=\"translate(3 3)\"/><path d=\"M62 10L26 55H53L44 98 100 40H70L82 10Z\" fill=\"url(#m4V)\" stroke=\"#a78bfa\" stroke-width=\"1.7\"/><path d=\"M62 10L26 55H53L58 43 46 43 73 10Z\" fill=\"url(#m4L)\"/>",
 "mastered":"<path d=\"M33 16H95V49Q95 76 64 79Q33 76 33 49Z\" fill=\"url(#m4D)\" transform=\"translate(2 4)\"/><path d=\"M34 25H16V41Q16 60 37 61M94 25H112V41Q112 60 91 61\" stroke=\"#7c3aed\" stroke-width=\"6\" fill=\"none\"/><path d=\"M33 16H95V49Q95 76 64 76Q33 76 33 49Z\" fill=\"url(#m4V)\"/><path d=\"M64 75V91M46 97H82\" stroke=\"#5b21b6\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M64 27l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z\" fill=\"#fff\"/>",
 "played":"<path d=\"M30 36H97Q108 36 112 50L119 80Q121 94 109 96Q103 97 94 87L81 75H47L32 87Q19 99 11 90Q5 84 11 68L17 50Q20 36 30 36Z\" fill=\"url(#m4D)\" transform=\"translate(2 4)\"/><path d=\"M30 31H97Q108 31 112 45L119 75Q121 89 109 91Q103 92 94 82L81 70H47L32 82Q19 94 11 85Q5 79 11 63L17 45Q20 31 30 31Z\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M29 50H49M39 40V60\" stroke=\"#7c3aed\" stroke-width=\"6\" stroke-linecap=\"round\"/><g fill=\"url(#m4V)\"><circle cx=\"89\" cy=\"43\" r=\"5\"/><circle cx=\"99\" cy=\"53\" r=\"5\"/><circle cx=\"89\" cy=\"63\" r=\"5\"/><circle cx=\"79\" cy=\"53\" r=\"5\"/></g><path d=\"M59 52H68\" stroke=\"#a78bfa\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
 "progress":"<rect x=\"18\" y=\"16\" width=\"94\" height=\"84\" rx=\"9\" fill=\"url(#m4D)\"/><rect x=\"14\" y=\"11\" width=\"94\" height=\"84\" rx=\"9\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M27 82H97\" stroke=\"#a78bfa\" stroke-width=\"2\"/><rect x=\"31\" y=\"59\" width=\"16\" height=\"23\" rx=\"3\" fill=\"url(#m4L)\"/><rect x=\"54\" y=\"45\" width=\"16\" height=\"37\" rx=\"3\" fill=\"url(#m4V)\"/><rect x=\"77\" y=\"32\" width=\"16\" height=\"50\" rx=\"3\" fill=\"url(#m4V)\"/><path d=\"M30 48L56 29 68 34 91 16M82 16H91V25\" stroke=\"#7c3aed\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
 "simulation":"<path d=\"M42 12H82V25H76V47L107 90Q112 99 100 101H27Q16 99 21 89L50 47V25H42Z\" fill=\"url(#m4D)\" transform=\"translate(2 3)\"/><path d=\"M42 12H82V25H76V47L107 90Q112 99 100 101H27Q16 99 21 89L50 47V25H42Z\" fill=\"url(#m4W)\" stroke=\"#b99bf3\" stroke-width=\"2\"/><path d=\"M33 69Q49 61 63 70T92 69L104 90Q108 96 98 97H28Q21 95 25 88Z\" fill=\"url(#m4V)\"/><circle cx=\"48\" cy=\"82\" r=\"5\" fill=\"#ede9fe\"/><circle cx=\"73\" cy=\"87\" r=\"4\" fill=\"#fff\"/><circle cx=\"67\" cy=\"57\" r=\"5\" fill=\"#a78bfa\"/><path d=\"M42 22H82\" stroke=\"#7c3aed\" stroke-width=\"5\" stroke-linecap=\"round\"/>"
};
// The new arithmetic symbols use the same dimensional violet/white artwork.
for(const t of C.topics)if(!mathArtwork[t.id]){
 const symbol=(t.id==='tables'?'1–20':t.icon).replace(/[&<>]/g,'');
 mathArtwork[t.id]='<rect x="22" y="20" width="86" height="78" rx="15" fill="url(#m4D)"/><rect x="16" y="12" width="86" height="78" rx="15" fill="url(#m4W)" stroke="#b99bf3" stroke-width="2"/><rect x="25" y="21" width="68" height="60" rx="10" fill="url(#m4V)"/><text x="59" y="61" font-family="system-ui" font-size="'+(symbol.length>2?23:40)+'" text-anchor="middle" font-weight="bold" fill="#fff">'+symbol+'</text>';
}
let artSerial=0;
function artIcon(id,cls='m4-art'){
 const span=E('span',null,cls+' m4-depth-icon');span.setAttribute('aria-hidden','true');
 const uid='m4Art'+(++artSerial),body=mathArtwork[id]||mathArtwork.simulation;
 span.innerHTML=('<svg viewBox="0 0 128 112" aria-hidden="true"><defs><linearGradient id="m4V" x2="1" y2="1"><stop stop-color="#a855f7"/><stop offset=".5" stop-color="#7c3aed"/><stop offset="1" stop-color="#5b21b6"/></linearGradient><linearGradient id="m4D" x2="1" y2="1"><stop stop-color="#7c3aed"/><stop offset="1" stop-color="#3b0764"/></linearGradient><linearGradient id="m4W" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#faf6ff"/></linearGradient><linearGradient id="m4L" x2="1" y2="1"><stop stop-color="#f4eaff"/><stop offset="1" stop-color="#b794ef"/></linearGradient></defs><ellipse cx="64" cy="106" rx="43" ry="5" fill="#5b21b6" opacity=".09"/>'+body+'</svg>').replace(/m4([VDWL])/g,uid+'$1');
 return span;
}
function stateFor(ctx){
 let s={best:{},pending:[]};
 try{const v=JSON.parse(localStorage.getItem('p4f-maths:'+ctx.uid)||'null');if(v&&typeof v==='object'){for(const t of C.topics){const n=v.best?.[t.id];if(Number.isInteger(n)&&n>=0&&n<=5)s.best[t.id]=n}s.pending=Array.isArray(v.pending)?v.pending.filter(x=>topicMap.has(x?.topic)&&Number.isInteger(x.score)&&x.score>=0&&x.score<=5&&typeof x.id==='string'&&/^m4-[a-z0-9-]+$/.test(x.id)).slice(0,100):[]}}catch{}
 return s;
}
function draw(canvas,v){
 const g=canvas.getContext('2d');if(!g)return;
 const W=560,H=280,V='#6d28d9',L='#c4b5fd',D='#2e1065',G='#0d9488',O='#ea580c';
 g.clearRect(0,0,W,H);g.fillStyle='#f7f4ff';g.fillRect(0,0,W,H);
 g.strokeStyle='#e9e2ff';g.lineWidth=1;
 for(let x=20;x<W;x+=28){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
 for(let y=14;y<H;y+=28){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const line=(x,y,X,Y,color=V,width=3,dash=[])=>{g.beginPath();g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.setLineDash([])};
 const arrow=(x,y,X,Y,color=V)=>{line(x,y,X,Y,color,4);const a=Math.atan2(Y-y,X-x);if(Math.hypot(X-x,Y-y)<2)return;line(X,Y,X-12*Math.cos(a-.5),Y-12*Math.sin(a-.5),color,4);line(X,Y,X-12*Math.cos(a+.5),Y-12*Math.sin(a+.5),color,4)};
 const txt=(s,x,y,color=D,size=16,align='center')=>{g.fillStyle=color;g.font='600 '+size+'px system-ui,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(String(s),x,y)};
 const rect=(x,y,w,h,color=V)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const dot=(x,y,color=V)=>{g.beginPath();g.fillStyle=color;g.arc(x,y,6,0,Math.PI*2);g.fill()};
 const poly=(p,color=V)=>{g.fillStyle=color;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 const f=C.fmt,{a,b,c}=v;
 const strip=(selected,total,label)=>{const w=460/total;for(let i=0;i<total;i++){rect(50+i*w,107,w-4,70,i<selected?V:L)}txt(label,280,207)};
 const axes=(xLabel,yLabel,maxX,maxY)=>{const X=x=>58+450*x/maxX,Y=y=>230-170*y/maxY;arrow(58,230,520,230,D);arrow(58,230,58,38,D);txt(xLabel,480,257);txt(yLabel,68,19,D,13,'left');for(let i=0;i<=4;i++){const x=maxX*i/4,y=maxY*i/4;line(X(x),230,X(x),234,D,1);txt(f(x),X(x),244,D,12);if(i){line(54,Y(y),58,Y(y),D,1);txt(f(y),28,Y(y),D,12)}}return [X,Y]};
 switch(v.kind){
  case 'line':{const X=x=>280+10.5*x,R='#b91c1c',P='#047857',color=n=>n<0?R:n>0?P:D;line(58,145,280,145,R,3);line(280,145,502,145,P,3);for(let i=-20;i<=20;i++){line(X(i),i%5?142:137,X(i),i%5?148:153,color(i),i%5?1:2);if(i%5===0)txt(i,X(i),172,color(i),16)}dot(X(a),145,color(a));const end=v.current??v.end;dot(X(end),145,color(end));line(X(a),141,X(a),91,color(a),2,[5,4]);arrow(X(a),91,X(end),91,color(b));line(X(end),95,X(end),141,color(end),2,[5,4]);txt('Start '+a+' m',Math.max(76,Math.min(484,X(a))),60,color(a));txt('Position '+end+' m',Math.max(84,Math.min(476,X(end))),210,color(end));txt('Displacement: '+(b>0?'+':'')+b+' m',280,249,color(b),20);break}
  case 'arithmetic':{
   const {op}=v;
   if(op==='+'||op==='−'){
    const subtract=op==='−',n=subtract?Math.max(a,b):a+b,cols=10;
    for(let i=0;i<n;i++){const x=92+(i%cols)*42,y=84+Math.floor(i/cols)*35;const removed=subtract&&i<a&&i>=Math.max(0,a-b),debt=subtract&&i>=a;rect(x,y,30,26,removed?'#fecaca':debt?'#fef2f2':i<a?V:G);if(debt){g.strokeStyle='#b91c1c';g.strokeRect(x,y,30,26)}if(removed){line(x+4,y+4,x+26,y+22,'#b91c1c',2);line(x+26,y+4,x+4,y+22,'#b91c1c',2)}}
    txt(subtract?'Remove '+b+' from '+a:'Combine '+a+' and '+b,280,39,D,23);
    txt(subtract?(a<b?'Need '+(b-a)+' more → result −'+(b-a):a-b+' remaining'):a+b+' altogether',280,248,D,21);
   }else{
    const size=Math.min(18,420/a,174/b),left=280-a*size/2,top=54+(174-b*size)/2;
    for(let r=0;r<b;r++)for(let col=0;col<a;col++)rect(left+col*size,top+r*size,size-2,size-2,r%2?G:V);
    txt(op==='÷'?a*b+' objects shared among '+b+' groups':b+' groups of '+a,280,28,D,22);
    txt(op==='÷'?a+' in each group':a*b+' objects altogether',280,252,D,21);
   }break}
  case 'estimate':{const low=Math.floor(a/10)*10,high=low+10,X=x=>70+(x-low)*42;line(70,150,490,150,D,3);for(let i=0;i<=10;i++){line(70+42*i,144,70+42*i,157,D,2);txt(low+i,70+42*i,175,D,14)}dot(X(a),150,V);arrow(X(a),110,X(v.n),110,G);txt('Nearest ten to '+a,280,42,D,24);txt('Rounded: '+v.n,280,235,G,24);break}
  case 'significant':{const digits=String(a);for(let i=0;i<3;i++){const x=153+i*85;rect(x,70,76,72,i<b?V:L);txt(digits[i],x+38,106,i<b?'#fff':D,36);txt(i<b?'Keep':'Round',x+38,166,D,15)}txt('Rounded: '+v.n.toExponential(b-1),280,235,G,24);break}
  case 'place':{[a,b,c].forEach((n,i)=>{const x=46+i*164;txt(['Hundreds','Tens','Ones'][i],x+68,32,D,20);for(let j=0;j<n;j++){const xx=x+(j%3)*45,yy=58+Math.floor(j/3)*48;rect(xx,yy,38,38,[V,G,O][i]);txt(['100','10','1'][i],xx+19,yy+19,'#fff',13)}txt(n+' × '+[100,10,1][i],x+68,218,D,19)});txt(a*100+b*10+c,280,256,V,24);break}
  case 'multiples':{const n=v.n;for(const [i,k,col] of [[0,a,V],[1,b,G]]){const y=100+i*88;line(45,y,515,y,D,2);for(let x=k;x<=n;x+=k){const xx=45+470*x/n;rect(xx-3,y-13,6,26,col);if(n/k<=12||x===n)txt(x,xx,y+24,D,13)}txt('Multiples of '+k,110,y-30,col,19)}txt('First common multiple = '+n,280,260,V,20);break}
  case 'factors':{for(const [i,k,col] of [[0,a,V],[1,b,G]]){const y=67+i*96,groups=k/v.n,w=460/groups;for(let j=0;j<groups;j++){rect(50+j*w,y,w-3,42,L);txt(v.n,50+(j+.5)*w,y+21,col,Math.min(20,w*.65))}txt(k+' = '+groups+' groups of '+v.n,280,y-23,D,18)}txt('Largest equal group size = '+v.n,280,257,V,20);break}
  case 'groups':{const w=440/b;for(let i=0;i<b;i++){rect(60+i*w,72,w-4,125,L);for(let j=0;j<c;j++){const cols=Math.ceil(Math.sqrt(c));dot(60+i*w+(w-4)*(j%cols+.5)/cols,87+Math.floor(j/cols)*27,V)}}txt(a+' extra + '+b+' groups of '+c,280,36);txt('Total = '+(a+b*c),280,235);break}
  case 'fraction':{const cx=280,cy=137,r=83;for(let i=0;i<b;i++){g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,-Math.PI/2+i*2*Math.PI/b,-Math.PI/2+(i+1)*2*Math.PI/b);g.closePath();g.fillStyle=i<a?V:L;g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}txt(a+' of '+b+' equal parts',280,27,D,21);txt(f(a/b*c)+' L of '+c+' L',280,252,V,21);break}
  case 'percent':{for(let i=0;i<100;i++)rect(189+(i%10)*18.2,47+Math.floor(i/10)*18.2,16,16,i<b?V:L);txt(b+'% = '+f(b/100),280,25,D,22);txt(f(a*b/100)+' J useful · '+f(a-a*b/100)+' J not useful',280,254,D,17);break}
  case 'motion':{const w=440/b;line(60,162,500,162,D);for(let i=0;i<=b;i++){line(60+i*w,151,60+i*w,173,D,2);txt(i,60+i*w,191,D,12)}rect(467,125,34,26,V);dot(475,151,D);dot(493,151,D);arrow(60,97,500,97,G);txt(a+' m each second',280,67);txt('Time (s) · distance '+a*b+' m',280,234);break}
  case 'units':{for(let i=0;i<10;i++){rect(50+i*46,112,43,55,i%2?L:V);txt(i+1,72+i*46,185,D,12)}txt(a+' metre'+(a===1?'':'s')+' = '+(a*v.factor)+' '+(b===1?'cm':'mm'),280,52);txt('One metre in 10 equal intervals · '+(v.factor/10)+' per interval',280,225);break}
  case 'power':{const size=Math.min(150/a,38),left=280-a*size/2;for(let i=0;i<a;i++)for(let j=0;j<a;j++)rect(left+i*size,58+j*size,size-3,size-3,V);txt('Square: '+a+' × '+a+' = '+a*a,280,225);if(b>2)txt('Multiply by '+a+' another '+(b-2)+' time'+(b===3?'':'s'),280,254,D,13);break}
  case 'roots':{const size=168/a;for(let i=0;i<a;i++)for(let j=0;j<a;j++)rect(196+i*size,48+j*size,size-1.5,size-1.5,V);txt(a*a+' cm²',280,25,V,20);txt('Side = '+a+' cm',280,248,D,18);break}
  case 'inverse':{const [X,Y]=axes('Speed (m/s)','Time (s)',12,a);for(let i=1;i<=100;i++){const n=1+11*i/100,p=1+11*(i-1)/100;line(X(p),Y(a/p),X(n),Y(a/n),V,3)}dot(X(b),Y(a/b),G);txt(f(a/b)+' s',Math.min(485,X(b)+30),Math.max(46,Y(a/b)-18),G,15);break}
  case 'notation':{const val=a*10**b;txt(a+' × 10^('+b+')',280,65,V,35);arrow(135,115,425,115,G);txt(b===0?'No decimal shift':Math.abs(b)+' place'+(Math.abs(b)===1?'':'s')+' '+(b<0?'left':'right'),280,144);txt(f(val),280,207,D,38);break}
  case 'balance':{line(105,147,455,147,D,5);poly([[280,149],[247,203],[313,203]],L);rect(115,91,100,53,V);rect(345,91,100,53,G);txt(a*b+' N',165,117,'#fff');txt(a+' × a',395,117,'#fff');txt('F = m × acceleration',280,50);txt('Divide both sides by '+a,280,241);break}
  case 'cuboid':{const s=Math.min(20,140/Math.max(a,b,c)),x=170,y=207,w=a*s,h=c*s,dx=b*s*.65,dy=b*s*.45;poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],V);poly([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y-dy-h],[x+w,y-h]],'#8b5cf6');poly([[x,y-h],[x+w,y-h],[x+w+dx,y-h-dy],[x+dx,y-h-dy]],L);txt(a+' cm',x+w/2,y+20);txt(c+' cm',x-15,y-h/2,D,13,'right');txt(b+' cm',x+w+dx/2+12,y-dy/2+15,D,13,'left');txt(a*b*c+' cm³',280,24,V,23);break}
  case 'triangle':{const s=Math.min(305/Math.max(a,1),155/Math.max(b,1)),x=108,y=213,X=x+a*s,Y=y-b*s;line(x,y,X,y,G,4);line(X,y,X,Y,O,4);arrow(x,y,X,Y,V);txt('x = '+f(a),x+(X-x)/2,y+23,G);txt('y = '+f(b),X+12,y+(Y-y)/2,O,14,'left');txt('r = '+f(v.h),280,34,V,23);if(v.angle!=null)txt(v.angle+'°',x+28,y-22);break}
  case 'graph':{const [X,Y]=axes('Time (s)','Position (m)',c,a+b*c+5);line(X(0),Y(a),X(c),Y(a+b*c),V,4);dot(X(0),Y(a));dot(X(c),Y(a+b*c));line(X(0),Y(a),X(c),Y(a),G,2,[6,4]);line(X(c),Y(a),X(c),Y(a+b*c),O,2,[6,4]);break}
  case 'vectors':{const s=150/Math.max(a+b,1),x=200,y=205,X=x+a*s,Y=y-b*Math.sin(c*Math.PI/180)*s,XX=x+v.x*s;arrow(x,y,X,y,G);arrow(X,y,XX,Y,O);arrow(x,y,XX,Y,V);txt('A = '+a+' N',x+a*s/2,y+22,G);txt('B = '+b+' N',X+17,y-20,O);txt('Resultant = '+f(Math.hypot(v.x,v.y))+' N',280,36,V,22);break}
  case 'bars':{const max=Math.max(a,b,c),ys=n=>223-150*n/max;[a,b,c].forEach((n,i)=>{const x=100+i*145;rect(x,ys(n),85,223-ys(n),V);txt(n,x+42,ys(n)-12);txt('Reading '+(i+1),x+42,246,D,13)});const mean=(a+b+c)/3;line(70,ys(mean),510,ys(mean),G,3,[7,5]);txt('Mean '+f(mean),475,ys(mean)-14,G,13);break}
  case 'derivative':{const [X,Y]=axes('Time (s)','Position (m)',b+1,a*(b+1)**2);for(let i=1;i<=80;i++){const t=(b+1)*i/80,p=(b+1)*(i-1)/80;line(X(p),Y(a*p*p),X(t),Y(a*t*t),V,3)}const lo=Math.max(0,b-1),hi=b+1;line(X(lo),Y(a*b*b+2*a*b*(lo-b)),X(hi),Y(a*b*b+2*a*b*(hi-b)),G,3);dot(X(b),Y(a*b*b),O);break}
  case 'integral':{const [X,Y]=axes('Time (s)','Velocity (m/s)',b,a*b+2);poly([[X(0),Y(0)],[X(b),Y(0)],[X(b),Y(a*b)]],L);line(X(0),Y(0),X(b),Y(a*b),V,4);txt('Area = '+f(a*b*b/2)+' m',X(b*.7),Y(a*b*.25),D,16);break}
  case 'logs':{const x=i=>60+i*73;line(x(0),140,x(6),140,D,3);for(let i=0;i<=6;i++){dot(x(i),140,i===a?G:V);txt('10^'+i,x(i),170,D,14)}txt('log₁₀('+10**a+') = '+a,280,70,V,30);break}
 }
}
function mount(parent,ctx){
 const root=E('div',null,'m4-root');parent.append(root);
 const student=ctx.role==='student',state=stateFor(ctx);
 let filter='All',queryText='',screen='library',topic=null,tab='explore',animation=0,storeOK=true,syncing=false;
 const alive=()=>root.isConnected&&ctx.current();
 function save(){try{localStorage.setItem('p4f-maths:'+ctx.uid,JSON.stringify(state));storeOK=true}catch{storeOK=false}}
 const note=E('p','','m4-status');note.setAttribute('role','status');
 function refreshNote(){note.textContent=student?(!storeOK?'Device storage unavailable. Keep this page open to retry saving.':syncing?'Syncing activity…':state.pending.length?state.pending.length+' game result(s) saved on this device; cloud sync pending.':'Progress saved on this device. Completed games sync to Activity History.'): 'Classroom preview · Games do not affect student scores.'}
 async function sync(){
  if(!student||syncing||!ctx.fs||!ctx.record||!alive()||!state.pending.length)return;
  syncing=true;refreshNote();
  try{
   for(const entry of state.pending.slice()){
    if(!alive())break;
    try{
     const ref=ctx.fs.doc(ctx.db,'users',ctx.uid,'activityHistory',entry.id);
     const existing=await ctx.fs.getDoc(ref);
     if(!alive())break;
     const t=topicMap.get(entry.topic);
     const ok=existing.exists()||await ctx.record('learn',{title:'Maths4Physics · '+t.name+' · '+entry.score+'/5',format:FORMAT,count:entry.score,board:ctx.profile.board,grade:ctx.profile.grade},entry.id);
     if(!ok)break;
     state.pending=state.pending.filter(x=>x.id!==entry.id);save();
    }catch{break}
   }
  }finally{syncing=false;if(alive())refreshNote()}
 }
 function cancelAnimation(){if(animation)cancelAnimationFrame(animation);animation=0}
 function shell(){cancelAnimation();root.replaceChildren();const top=E('div',null,'m4-top');root.append(top);return top}
 function library(){
  screen='library';topic=null;const top=shell();ctx.mathsHeader?.();
  const controls=E('div',null,'m4-controls'),searchBox=E('div',null,'m4-search');
  searchBox.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 21l-5-5M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"/></svg>';
  const search=E('input');search.type='search';search.placeholder='Find a maths topic';search.value=queryText;search.setAttribute('aria-label','Search maths topics');searchBox.append(search);controls.append(searchBox);top.append(controls);
  const filters=E('div',null,'m4-tabs m4-filter-tabs');filters.setAttribute('role','group');filters.setAttribute('aria-label','Topic level');controls.append(filters);
  const catalog=E('div',null,'m4-catalog');root.append(catalog);
  function list(){
   catalog.replaceChildren();queryText=search.value;const q=queryText.trim().toLowerCase();
   const found=C.topics.filter(t=>(filter==='All'||t.level===filter)&&[t.name,topicName(t),t.desc,t.level,levelName[t.level]].join(' ').toLowerCase().includes(q));
   for(const level of levels.slice(1)){
    const matches=found.filter(t=>t.level===level);if(!matches.length)continue;
    const group=E('section',null,'m4-group');
    if(filter==='All')group.append(E('h3',levelName[level],'m4-group-title'));
    const grid=E('div',null,'m4-grid');group.append(grid);catalog.append(group);
    for(const t of matches){
     const b=B('',()=>lesson(t),'m4-tile'),icon=artIcon(t.id,'m4-icon'),info=E('span',null,'m4-tile-info');
     b.setAttribute('data-topic',t.id);info.append(E('strong',topicName(t)));
     b.append(icon,info);grid.append(b)
    }
   }
   if(!found.length){const empty=E('p','No topics match your search.','m4-empty');empty.setAttribute('role','status');catalog.append(empty)}
  }
  function updateFilters(){for(const btn of filters.children)btn.setAttribute('aria-pressed',String(btn.dataset.level===filter))}
  for(const l of levels){const b=B(levelName[l],()=>{filter=l;updateFilters();list()},'m4-tab');b.dataset.level=l;filters.append(b)}
  updateFilters();search.oninput=list;list();
  if(student&&state.pending.length){root.append(note,B('Retry activity sync',sync,'m4-secondary'));refreshNote()}
 }
 function lesson(t,mode='explore'){
  topic=t;screen='lesson';tab=mode;const top=shell();
  if(ctx.mathsHeader)ctx.mathsHeader(topicName(t),library,()=>artIcon(t.id,'m4-header-icon'));
  else{const intro=E('div',null,'m4-lesson-intro'),back=B('←',library,'m4-back');back.setAttribute('aria-label','Back to topics');intro.append(back,artIcon(t.id,'m4-lesson-art'),E('h2',topicName(t),'m4-heading'));top.append(intro)}
  const tabs=E('div',null,'m4-tabs m4-lesson-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Learning mode');
  for(const [id,label] of [['explore','Explore'],['game','Play']]){const b=B(label,()=>lesson(t,id),'m4-tab');b.setAttribute('aria-pressed',String(mode===id));tabs.append(b)}top.append(tabs);
  if(mode==='game')game(t);else if(t.id==='tables')tables(t);else simulation(t);
  if(document.documentElement?.requestFullscreen&&document.exitFullscreen){
   const full=B(document.fullscreenElement?'↙':'⛶',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();full.textContent=document.fullscreenElement?'↙':'⛶';full.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen')}catch{/* Some embedded browsers disallow full screen. */}},'m4-fullscreen');
   full.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');tabs.append(full);tabs.classList.add('m4-has-fullscreen');
  }
 }
 function simulation(t){
  const p=E('section',null,'m4-card m4-sim');root.append(p);
  const visual=E('div',null,'m4-sim-visual'),controlsPanel=E('div',null,'m4-sim-controls');p.append(visual,controlsPanel);
  const canvas=E('canvas',null,'m4-canvas');canvas.width=560;canvas.height=280;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',t.name+' interactive diagram');visual.append(canvas);
  const formula=E('div',null,'m4-formula'),explain=E('p',null,'m4-explain'),controls=E('div',null,'m4-sliders');visual.append(formula,explain);
  controlsPanel.append(controls);
  const sliders=t.controls.map((c,index)=>{
   const l=E('div',null,'m4-slider'),head=E('span',null,'m4-slider-label'),out=E('output',C.fmt(c.value)),i=E('input'),row=E('div',null,'m4-step-row');
   head.append(E('span',c.name),out);i.type='range';i.min=c.min;i.max=c.max;i.step=c.step;i.value=c.value;i.setAttribute('aria-label',c.name);
   const adjust=delta=>{i.value=Math.max(c.min,Math.min(c.max,+i.value+delta*c.step));stop();render()};
   const minus=B('−',()=>adjust(-1),'m4-step'),plus=B('+',()=>adjust(1),'m4-step');minus.setAttribute('aria-label','Decrease '+c.name);plus.setAttribute('aria-label','Increase '+c.name);
   i.oninput=()=>{stop();render()};row.append(minus,i,plus);l.append(head,row);controls.append(l);return {i,out,c,minus,plus};
  });
  let play,moveStep=0;
  function model(){return t.model(...sliders.map(({i})=>+i.value))}
  function render(current){const m=model();sliders.forEach(({i,out,c,minus,plus},index)=>{out.textContent=t.id==='maths-battle'&&index===2?['+','−','×','÷'][+i.value-1]:C.fmt(+i.value);minus.disabled=+i.value<=c.min;plus.disabled=+i.value>=c.max});draw(canvas,current==null?m.visual:{...m.visual,current});formula.textContent=m.formula;canvas.setAttribute('aria-label',t.name+': '+m.formula);explain.textContent=m.explanation}
  function stop(reset=true){cancelAnimation();if(reset)moveStep=0;if(play){play.textContent=moveStep?'▶ Resume':'▶ Move';play.setAttribute('aria-pressed','false')}}
  const actions=E('div',null,'m4-actions m4-sim-actions');controlsPanel.append(actions);
  if(t.id==='integers'){
   play=B('▶ Move',()=>{if(animation){stop(false);return}const m=model().visual;let last=0;render(m.a+Math.sign(m.b)*moveStep);play.textContent='Ⅱ Pause';play.setAttribute('aria-pressed','true');const tick=now=>{if(!alive()||!p.isConnected){stop();return}if(!last)last=now;if(now-last>=220){last=now;moveStep++;render(m.a+Math.sign(m.b)*Math.min(moveStep,Math.abs(m.b)))}if(moveStep>=Math.abs(m.b)){stop();render();return}animation=requestAnimationFrame(tick)};animation=requestAnimationFrame(tick)},'m4-secondary');play.setAttribute('aria-pressed','false');actions.append(play);
  }
  actions.append(B('Reset',()=>{stop();sliders.forEach(({i,c})=>i.value=c.value);render()},'m4-secondary'));render();
 }
 let tablePrefs={table:7,limit:10,mult:4,mode:'mixed'};
 function selectControl(label,values,value,change){
  const l=E('label',null,'m4-select-label'),s=E('select');l.append(E('span',label),s);s.setAttribute('aria-label',label);
  for(const [v,n] of values){const o=E('option',n);o.value=String(v);s.append(o)}s.value=String(value);s.onchange=()=>change(s.value);return l;
 }
 function tables(t){
  const p=E('section',null,'m4-card m4-table-lab'),visual=E('div',null,'m4-sim-visual'),panel=E('div',null,'m4-sim-controls');root.append(p);p.append(visual,panel);
  const canvas=E('canvas',null,'m4-canvas');canvas.width=560;canvas.height=280;canvas.setAttribute('role','img');const formula=E('div',null,'m4-formula');visual.append(canvas,formula);
  const toolbar=E('div',null,'m4-table-toolbar'),grid=E('div',null,'m4-table-grid');panel.append(toolbar,grid);
  const numbers=Array.from({length:20},(_,i)=>[i+1,String(i+1)]);
  toolbar.append(selectControl('Table',numbers,tablePrefs.table,v=>{tablePrefs.table=+v;renderRows()}),selectControl('Up to',[[10,'× 10'],[20,'× 20']],tablePrefs.limit,v=>{tablePrefs.limit=+v;tablePrefs.mult=Math.min(tablePrefs.limit,tablePrefs.mult);renderRows()}));
  function renderRows(){grid.replaceChildren();for(let n=1;n<=tablePrefs.limit;n++){const b=B(`${tablePrefs.table} × ${n} = ${tablePrefs.table*n}`,()=>{tablePrefs.mult=n;update()},'m4-table-row');b.dataset.mult=String(n);grid.append(b)}update()}
  function update(){const m=t.model(tablePrefs.table,tablePrefs.mult);draw(canvas,m.visual);formula.textContent=m.formula;canvas.setAttribute('aria-label',m.formula);for(const b of grid.children)b.setAttribute('aria-pressed',String(+b.dataset.mult===tablePrefs.mult))}
  renderRows();
 }
 function game(t){
  const p=E('section',null,'m4-card m4-game');root.append(p);
  if(t.id==='tables'){
   const settings=E('div',null,'m4-table-toolbar m4-game-settings');
   settings.append(selectControl('Table',[[0,'Mixed tables'],...Array.from({length:20},(_,i)=>[i+1,String(i+1)])],tablePrefs.gameTable??tablePrefs.table,v=>{tablePrefs.gameTable=+v;start()}),selectControl('Mode',[['direct','Multiply'],['reverse','Reverse'],['missing','Missing number'],['mixed','Mixed']],tablePrefs.mode,v=>{tablePrefs.mode=v;start()}));
   root.append(settings);root.append(p);
  }
  let qs=[];
  let index=0,correct=0,answered=false,streak=0,bestStreak=0;
  function start(){qs=C.game(t,Math.random,{table:tablePrefs.gameTable??tablePrefs.table,limit:tablePrefs.limit,mode:tablePrefs.mode});index=correct=streak=bestStreak=0;p.className='m4-card m4-game';render()}
  function render(){
   p.replaceChildren();answered=false;
   if(index>=qs.length){finish();return}
   const q=qs[index],header=E('div',null,'m4-game-head'),progress=E('progress');progress.max=qs.length;progress.value=index;header.append(E('strong',gameName(t)+' · '+(index+1)+'/'+qs.length),E('span','★ '+correct+' correct'));p.append(header,progress,E('h3',q.prompt,'m4-question'));
   const options=E('div',null,'m4-options'),feedback=E('div',null,'m4-feedback'),next=B(index===qs.length-1?'See results':'Next question →',()=>{index++;render()});next.disabled=true;feedback.setAttribute('aria-live','polite');p.append(options,feedback,next);
   q.options.forEach((option,i)=>{const b=B('',()=>{if(answered||!alive())return;answered=true;const hit=option===q.answer;if(hit){correct++;streak++;bestStreak=Math.max(bestStreak,streak)}else streak=0;for(const item of options.children){item.disabled=true;if(item.dataset.answer===q.answer)item.classList.add('m4-correct')}if(!hit)b.classList.add('m4-wrong');feedback.append(E('strong',hit?'Correct!':'Not quite. Correct answer: '+q.answer),E('p',q.solution),E('small',q.explanation));next.disabled=false;progress.value=index+1;header.lastChild.textContent='★ '+correct+' · Streak '+streak},'m4-option');b.dataset.answer=option;b.append(E('span',String.fromCharCode(65+i)),E('strong',option));options.append(b)});
  }
  function finish(){
   const earned=student?Math.max(0,correct-(state.best[t.id]||0))*20:0;
   if(student&&qs.length===5&&alive()){
    state.best[t.id]=Math.max(correct,state.best[t.id]||0);
    const id='m4-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
    state.pending.push({id,topic:t.id,score:correct});save();
   }
   p.className+=' m4-result';const celebration=E('div',null,'m4-celebrate');celebration.append(artIcon(correct>=4?'mastered':'played','m4-result-art'));p.append(celebration,E('h3',correct>=4?'Fantastic work!':'Keep exploring!','m4-result-title'),E('strong',correct+' / '+qs.length,'m4-score'),E('p','Best streak: '+bestStreak,'m4-status'),E('p',student?(earned?'+'+earned+' XP earned · ':'')+(correct>=4?'Topic mastered!':'Try the simulation and play again.'):'Classroom preview complete.','m4-result-message'),note);
   const row=E('div',null,'m4-actions');row.append(B('Play again',()=>lesson(t,'game')),B('Review simulation',()=>lesson(t),'m4-secondary'));p.append(row);refreshNote();sync();
  }
  start();
 }
 library();sync();
 if(student&&ctx.fs){(async()=>{try{const {fs,db}=ctx,q=fs.query(fs.collection(db,'users',ctx.uid,'activityHistory'),fs.where('format','==',FORMAT));const snap=await fs.getDocs(q);if(!alive())return;let changed=false;for(const d of snap.docs){const e=d.data();if(e.kind!=='learn'||e.recycled||!Number.isInteger(e.count)||e.count<0||e.count>5)continue;const t=C.topics.find(t=>e.title?.startsWith('Maths4Physics · '+t.name+' · '));if(t&&(!Object.hasOwn(state.best,t.id)||state.best[t.id]<e.count)){state.best[t.id]=e.count;changed=true}}if(changed)save()}catch{/* Local progress continues to work if cloud is unavailable. */}})()}

}
window.P4FMaths={mount};
})();
