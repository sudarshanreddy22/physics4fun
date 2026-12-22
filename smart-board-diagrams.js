/* Original classroom SVG teaching diagrams. All coordinates use the 200 × 120 viewBox. */
(() => {
  'use strict';
  const shapes = {}, catalog = {};
  const L = (d, c='#554184', w=2.5, extra='') => '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
  const R = (x,y,w,h,f='#c7a4f5',s='#6041a0') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+f+'" stroke="'+s+'" stroke-width="1.6"/>';
  const O = (x,y,r,f='#d6c5ff',s='#6041a0') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.6"/>';
  const T = (x,y,t,size=11,c='#30234b') => '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="system-ui,sans-serif" text-anchor="middle" fill="'+c+'">'+t+'</text>';
  const A = (x,y,X,Y,c='#7440c9') => {const a=Math.atan2(Y-y,X-x);return L('M'+x+' '+y+'L'+X+' '+Y+'l'+(-9*Math.cos(a-.5))+' '+(-9*Math.sin(a-.5))+'M'+X+' '+Y+'l'+(-9*Math.cos(a+.5))+' '+(-9*Math.sin(a+.5)),c,2.6)};
  const P = (d,f,s='#554184')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.8" stroke-linejoin="round"/>';
  const E = (x,y,rx,ry,f,s='#554184')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.8"/>';
  const dash=(d,c='#8791ad')=>L(d,c,1.2,'stroke-dasharray="4 4"');
  const base=()=>L('M8 101H192','#7b7290',2);
  const car=(x,y,f='#8f60dc')=>'<g transform="translate('+x+' '+y+')">'+P('M0 20H55V9H42L33 0H19L10 9H0Z',f)+R(17,4,17,9,'#d7f1ff')+O(12,22,6,'#43435a')+O(44,22,6,'#43435a')+'</g>';
  const graph=(d,x,y)=>A(27,100,190,100)+A(27,100,27,8)+L(d,'#2087c3',3)+T(185,115,x)+T(13,13,y);
  const hatch=()=>L('M5 10H195','#6b6085',3)+Array.from({length:12},(_,i)=>L('M'+(8+i*16)+' 10l6 -7','#a49ab7',1)).join('');
  const coil=(x,y,n=7)=>L('M'+x+' '+y+'h8'+Array.from({length:n},(_,i)=>'l5 '+(i%2===0?-13:13)+' 5 '+(i%2===0?13:-13)).join('')+'h8');
  const resistor=(x,y)=>L('M'+x+' '+y+'h12l5 -9 10 18 10 -18 10 18 5 -9h12','#554184',2.5);
  const bulb=(x,y)=>O(x,y,12,'#fff4ad','#987331')+L('M'+(x-8)+' '+(y-8)+'l16 16m0-16l-16 16','#987331',1.8);
  const battery=(x,y)=>L('M'+(x-30)+' '+y+'h24m12 0h24M'+(x-6)+' '+(y-15)+'v30m12-9v-12','#554184',2.7);
  function add(subject,topic,entries){catalog[subject]??={};catalog[subject][topic]??=[];for(const [name,svg] of Object.entries(entries)){shapes[name]=svg;catalog[subject][topic].push(name)}}
  add('Physics','Motion & kinematics',{
    'Two moving cars':base()+car(15,74)+car(126,74,'#eb9851')+A(35,62,100,62)+A(157,62,190,62,'#d56c38')+T(62,53,'v₁')+T(175,53,'v₂'),
    'Train in motion':R(12,48,145,40,'#b8a0e8')+R(157,55,28,33,'#7b48c7')+Array.from({length:5},(_,i)=>R(20+i*26,54,18,15,'#e2f1ff')).join('')+Array.from({length:5},(_,i)=>O(28+i*35,91,9,'#43435a')).join('')+base()+A(15,27,181,27)+T(100,18,'velocity'),
    'Distance and displacement':L('M20 90Q75 10 170 85','#278ac2',3,'stroke-dasharray="5 4"')+A(20,90,170,85,'#d55e42')+O(20,90,5)+O(170,85,5)+T(20,108,'A')+T(170,105,'B')+T(100,39,'distance')+T(100,103,'displacement'),
    'Position–time graph (constant velocity)':graph('M27 95L172 20','t','x'),
    'Velocity–time graph (acceleration)':graph('M27 85L175 18','t','v'),
    'Velocity–time graph (constant velocity)':graph('M27 44H175','t','v'),
    'Acceleration–time graph':graph('M27 48H175','t','a'),
    'Free fall':dash('M100 10V112')+[0,1,2,3].map((_,i)=>O(100,15+i*i*10,6,'#b89aef')).join('')+A(145,20,145,105,'#dc4a4a')+T(156,63,'g'),
    'Uniform circular motion':O(100,60,42,'none')+O(142,60,6,'#eb9f57')+A(142,60,142,15,'#278ac2')+A(142,60,100,60,'#d55e42')+T(154,25,'v')+T(119,53,'a'),
    'Relative velocity (opposite)':base()+car(15,72)+car(130,72,'#ed9e56')+A(20,45,85,45)+A(180,45,115,45,'#d55e42')+T(55,36,'v₁')+T(146,36,'v₂')
  });
  add('Physics','Vectors & forces',{
    'Vector components':A(25,100,175,100)+A(25,100,25,10)+A(25,100,150,30,'#d45546')+dash('M150 30V100M25 30H150')+A(25,100,150,100,'#278ac2')+A(25,100,25,30,'#28996d')+T(85,113,'Aₓ')+T(13,58,'Aᵧ')+T(110,53,'A'),
    'Triangle law of vectors':A(20,100,90,35)+A(90,35,180,78,'#2087c3')+A(20,100,180,78,'#d45546')+T(47,58,'A')+T(141,43,'B')+T(103,104,'R'),
    'Parallelogram law':A(20,100,100,100)+A(20,100,95,25,'#2087c3')+dash('M100 100L175 25H95')+A(20,100,175,25,'#d45546')+T(60,114,'A')+T(47,53,'B')+T(113,52,'R'),
    'Opposite forces':R(78,35,44,48)+A(78,60,12,60,'#d45546')+A(122,60,188,60,'#2583bd')+T(41,49,'F₁')+T(155,49,'F₂'),
    'Weight and normal force':base()+R(77,60,46,40)+A(100,60,100,9,'#2583bd')+A(100,75,100,116,'#d45546')+T(114,15,'N')+T(119,113,'mg'),
    'Tension in string':hatch()+L('M100 10V68')+R(80,68,40,35)+A(100,66,100,22,'#2583bd')+A(100,88,100,115,'#d45546')+T(114,33,'T')+T(119,114,'mg'),
    'Friction on horizontal surface':base()+R(80,62,40,38)+A(120,80,190,80)+A(80,80,15,80,'#d45546')+T(156,70,'F')+T(49,70,'f'),
    'Incline force components':P('M15 108H185L15 18Z','#ebe2fa')+'<g transform="rotate(28 86 52)">'+R(66,28,40,30)+A(86,28,86,3,'#2087c3')+A(86,48,143,48,'#bd762a')+'</g>'+A(86,52,86,112,'#d45546')+T(103,113,'mg'),
    'Balanced forces':R(80,42,40,38)+A(80,61,20,61)+A(120,61,180,61)+T(50,50,'10 N')+T(150,50,'10 N'),
    'Unbalanced forces':R(80,42,40,38)+A(80,61,45,61)+A(120,61,190,61)+T(49,50,'5 N')+T(157,50,'10 N')
  });
  add('Physics','Laws of motion',{
    'Atwood machine':hatch()+L('M100 10V25')+O(100,42,22,'#d0d8e5')+L('M78 42V91M122 42V75','#444',2)+R(60,90,36,22)+R(104,74,36,22,'#e9b46b')+T(78,105,'m₁')+T(122,89,'m₂'),
    'Block and hanging mass':L('M15 80H135V112','#666',3)+R(50,52,42,27)+O(145,73,11,'#c6cde0')+L('M92 65H145Q156 65 156 76V92')+R(144,92,24,25,'#e9b46b'),
    'Newton third law (two skaters)':O(45,26,10)+O(155,26,10)+L('M45 37V67L30 92M45 67L62 92M45 47L88 53M155 37V67L139 92M155 67L171 92M155 47L112 53')+L('M20 97H72M128 97H182','#777',3)+A(87,17,30,17,'#d45546')+A(113,17,170,17,'#2087c3'),
    'Momentum collision':base()+O(45,83,17,'#b89aef')+O(145,83,17,'#eab56b')+A(45,49,113,49)+A(145,49,112,49,'#2087c3')+T(78,39,'u₁')+T(136,39,'u₂')
  });
  add('Physics','Work, energy & machines',{
    'Fixed pulley':hatch()+L('M100 10V20')+O(100,46,24,'#ccd2e2')+L('M76 46V96M124 46V90')+R(60,96,32,20)+A(124,78,124,110,'#d45546')+T(144,106,'F'),
    'Movable pulley':hatch()+L('M55 10V75Q80 108 105 75V12H154V65')+O(80,73,25,'#c0d0e6')+L('M80 98V103')+R(62,103,36,15)+A(154,52,154,94,'#d45546'),
    'Wheel and axle':O(95,60,50,'#c7b2ee')+O(95,60,19,'#8660c3')+L('M95 10V110M45 60H145','#fff',2)+A(145,60,145,111)+T(164,108,'F'),
    'First-class lever':P('M80 102L100 63L120 102Z','#b7a0e7')+L('M20 70H180','#7149bc',7)+R(25,43,30,26,'#efc176')+A(172,24,172,66,'#d45546')+T(100,115,'fulcrum'),
    'Second-class lever':P('M15 100L30 66L45 100Z','#b7a0e7')+L('M10 68H190','#7149bc',7)+R(84,42,30,25,'#efc176')+A(180,68,180,16,'#2087c3')+T(100,113,'load between'),
    'Third-class lever':P('M15 100L30 66L45 100Z','#b7a0e7')+L('M10 68H190','#7149bc',7)+R(152,42,30,25,'#efc176')+A(95,68,95,16,'#2087c3')+T(100,113,'effort between'),
    'Gravitational potential energy':base()+R(25,27,45,74,'#d9c9f1')+R(30,10,35,17,'#edb766')+A(90,98,90,27)+A(90,27,90,98)+T(104,66,'h')+T(148,44,'PE = mgh',12),
    'Elastic potential energy':L('M10 15V105','#777',4)+coil(10,60)+R(97,42,32,36)+A(129,60,186,60,'#d45546')+T(158,50,'F'),
    'Screw jack':R(65,95,70,12,'#c8b6e7')+R(83,20,34,75,'#c8b6e7')+L('M80 30L120 40M80 43L120 53M80 56L120 66M80 69L120 79')+R(45,10,110,12,'#8b62ce')+L('M100 18H180','#6f46b1',4)
  });
  add('Physics','Gravitation & fluids',{
    'Orbit of satellite':O(100,60,24,'#75b3e7')+E(100,60,84,45,'none')+R(170,45,15,15,'#e7b66c')+A(177,45,177,14)+A(170,53,124,59,'#d45546'),
    'Earth and Moon':O(60,60,34,'#77b8e7')+P('M41 32L55 42L69 35L81 49L64 62L69 81L50 89L37 69Z','#81c778','#508b60')+O(158,60,14,'#c7cbd5')+A(144,60,105,60,'#d45546'),
    'Archimedes principle':P('M35 10V108H165V10','none','#578db5')+R(37,50,126,56,'#a6dff5','#75bdda')+R(80,45,40,40,'#e7b46b')+A(100,45,100,12,'#2087c3')+A(100,85,100,114,'#d45546')+T(117,20,'Fᵦ'),
    'Hydraulic press':P('M20 24V105H180V24M62 24V78H125V24','none','#64718c')+P('M22 62H60V80H127V50H178V103H22Z','#a7d9f0','#578db5')+R(23,51,36,10)+R(128,39,50,10)+A(42,15,42,49,'#d45546')+A(153,39,153,4,'#2087c3'),
    'Pressure at depth':P('M24 8V110H176V8','none','#578db5')+R(26,34,148,74,'#bfe5f9','#8ecde8')+A(95,50,126,50)+A(95,75,145,75)+A(95,99,167,99)+T(38,26,'water'),
    'U-tube manometer':P('M45 8V80Q45 108 100 108Q155 108 155 80V8','none','#6387ac')+L('M45 48V80Q45 108 100 108Q155 108 155 80V28','#84c8ef',14)+dash('M44 48H174M153 28H174')+A(178,28,178,48)+T(190,42,'h')
  });
  add('Physics','Heat & thermodynamics',{
    'Thermometer':R(88,8,24,83,'#eff7fc','#6685a2')+O(100,94,18,'#f07070','#b94e56')+L('M100 88V38','#eb5a60',8)+Array.from({length:7},(_,i)=>L('M105 '+(18+i*10)+'h7','#6685a2',1)).join('')+T(150,65,'°C',16),
    'Conduction through rod':R(20,55,160,18,'#e8bc76','#a17b40')+[0,1,2,3].map((_,i)=>A(30+i*38,44,62+i*38,44,'#d65b43')).join('')+P('M25 105Q10 85 28 76Q45 91 25 105Z','#ef9352','#d65b43')+T(100,100,'heat flows'),
    'Convection in water':P('M35 12V108H165V12','none','#4e87b2')+R(37,34,126,72,'#bce3f6','#82c1e6')+A(70,91,70,46,'#d45546')+A(70,46,130,46,'#d45546')+A(130,46,130,91,'#2087c3')+A(130,91,70,91,'#2087c3'),
    'Radiation from Sun':O(42,60,25,'#f5c45e','#cf8733')+[35,60,85].map(y=>A(75,y,156,y,'#e09b37')).join('')+O(175,60,15,'#79b6e7'),
    'Solid liquid gas particles':[0,1,2].map((n)=>R(4+n*65,15,61,79,'#f5f0ff')+Array.from({length:9},(_,i)=>O(16+n*65+(n===2?(i*19)%44:(i%3)*17)+(n===1?(i%2)*3:0),27+(n===2?(i*31)%56:Math.floor(i/3)*18+(n===1?(i%3)*3:0)),3.5,'#8c5ad1')).join('')+T(34+n*65,109,['solid','liquid','gas'][n])).join(''),
    'Gas piston':R(62,12,76,100,'#e6f3fb','#6387ac')+R(63,45,74,12,'#bba2e6')+L('M100 8V45','#66558d',5)+Array.from({length:12},(_,i)=>O(72+(i*23)%56,66+(i*17)%36,2.5,'#5696d0')).join('')+A(160,10,160,44,'#d45546')
  });
  add('Physics','Oscillations & waves',{
    'Transverse wave':dash('M5 60H195')+L('M5 60Q28 -20 52 60T100 60T148 60T195 60','#2787bd',3)+A(53,60,53,20,'#d45546')+T(65,16,'A')+L('M28 12V5M124 12V5M28 8H124','#7a4ec0',1.5)+T(76,16,'λ'),
    'Longitudinal wave':Array.from({length:34},(_,i)=>{let x=5+i*5.7;return L('M'+(x+5*Math.sin(i*.65)).toFixed(1)+' 28v50','#7c54bc',1.6)}).join('')+A(18,100,180,100)+T(100,115,'direction of propagation'),
    'Standing wave':dash('M10 60H190')+L('M10 60Q40 5 70 60T130 60T190 60','#2787bd',2.5)+L('M10 60Q40 115 70 60T130 60T190 60','#d45546',2.5)+[10,70,130,190].map(x=>O(x,60,3,'#554184')).join(''),
    'Sound wave from speaker':P('M15 42H35L60 20V100L35 78H15Z','#ba9deb')+[0,1,2,3].map(i=>L('M'+(75+i*22)+' '+(36-i*5)+'Q'+(95+i*22)+' 60 '+(75+i*22)+' '+(84+i*5),'#2187bc',2.7)).join(''),
    'Spring mass oscillator':hatch()+L('M100 10v10l-12 6 24 12-24 12 24 12-24 12 12 6v8')+R(78,88,44,27)+A(150,34,150,95)+A(150,95,150,34),
    'Pendulum positions':hatch()+dash('M100 10V105')+L('M100 10L56 93M100 10L144 93','#9e86c7',1.8)+O(56,93,10)+O(100,105,10)+O(144,93,10)
  });
  add('Physics','Light & optics',{
    'Plane mirror reflection':L('M10 90H190','#5a83ad',5)+dash('M100 10V110')+A(30,18,100,90,'#d45546')+A(100,90,170,18,'#d45546')+T(73,59,'i')+T(127,59,'r'),
    'Refraction through glass':R(8,52,184,50,'#c7e9f8','#629ecc')+dash('M100 8V113')+A(30,10,100,52,'#d45546')+A(100,52,126,101,'#d45546')+T(155,66,'glass'),
    'Convex lens ray diagram':P('M100 6Q133 60 100 114Q67 60 100 6Z','#c8eaff','#558db4')+dash('M5 60H195')+A(30,60,30,22,'#7243ba')+L('M30 22H100L170 98M30 22L100 60L170 98','#d45546',1.8)+A(170,60,170,98,'#7243ba')+O(133,60,2,'#444'),
    'Concave lens':P('M82 8Q100 60 82 112H118Q100 60 118 8Z','#c8eaff','#558db4')+dash('M5 60H195')+L('M10 35H96L190 8M10 85H96L190 112','#d45546',2)+dash('M96 35L54 60M96 85L54 60'),
    'Concave mirror ray diagram':L('M145 8Q185 60 145 112','#5790c2',4)+dash('M8 60H193')+L('M15 30H158L80 60M15 90H158L80 60','#d45546',2)+O(80,60,3,'#554184')+T(80,75,'F'),
    'Glass slab lateral displacement':P('M65 10L135 10 155 110 85 110Z','#c6e9fd','#578db5')+L('M15 15L75 48L145 67L195 95','#d45546',2.3)+dash('M15 15L195 114')+T(100,104,'glass slab'),
    'Dispersion through prism':P('M90 10L154 110H26Z','#d2eefb','#578db5')+L('M0 45H63L123 72','#777',2)+['#e64043','#ed9433','#d4b428','#5cb55d','#4596df','#674cb8','#a55fc8'].map((c,i)=>L('M123 72L198 '+(50+i*10),c,2.5)).join(''),
    'Human eye (schematic)':E(105,60,66,49,'#f5dfd4','#a87972')+P('M48 31Q15 60 48 89Q72 60 48 31Z','#c8eaff','#5b8fb6')+E(67,60,9,25,'#c0d6f0','#6b86ad')+L('M145 29Q168 60 145 91','#bb6e77',4)+L('M0 42L67 48L155 60M0 78L67 72L155 60','#d45546',1.5),
    'Pinhole camera':R(56,15,128,90,'#e9e0f7')+R(58,17,4,86,'#6945a6')+O(60,60,3,'#fff')+A(18,90,18,24)+A(170,36,170,90)+L('M18 24L60 60L170 90M18 90L60 60L170 36','#d45546',1.6)
  });
  add('Physics','Electricity & magnetism',{
    'Cell symbol':battery(100,60)+T(73,38,'+')+T(127,38,'−'),
    'Series resistors':L('M15 28H185V100H15V28')+R(43,17,42,22,'#fff')+R(115,17,42,22,'#fff')+T(64,32,'R₁')+T(136,32,'R₂')+R(82,90,36,20,'#fff')+battery(100,100),
    'Parallel resistors':L('M20 15H180V105H20V15M45 15V85H155V15M45 48H155')+R(85,38,30,20,'#fff')+R(85,75,30,20,'#fff')+T(100,52,'R₁')+T(100,89,'R₂'),
    'Ammeter and voltmeter':O(58,57,34,'#fff')+O(142,57,34,'#fff')+T(58,66,'A',25)+T(142,66,'V',25)+L('M5 57H24M92 57H108M176 57H195'),
    'Closed switch':L('M10 60H70M130 60H190M70 60H130')+O(70,60,5,'#fff')+O(130,60,5,'#fff'),
    'Open switch':L('M10 60H70M130 60H190M70 60L126 30')+O(70,60,5,'#fff')+O(130,60,5,'#fff'),
    'Light bulb circuit':L('M20 20H180V100H20V20')+R(73,88,54,24,'#fff')+battery(100,100)+R(85,4,30,32,'#fff')+bulb(100,20),
    'Ohm’s law graph':graph('M27 100L170 20','I','V'),
    'Capacitor':L('M10 60H90M110 60H190M90 25V95M110 25V95','#554184',3),
    'Magnetic field of bar magnet':R(60,45,40,30,'#ee777b')+R(100,45,40,30,'#79b6e6')+T(80,64,'N')+T(120,64,'S')+[12,23,34].map(v=>L('M60 50C'+(10+v)+' '+(v/2)+' '+(190-v)+' '+(v/2)+' 140 50M60 70C'+(10+v)+' '+(120-v/2)+' '+(190-v)+' '+(120-v/2)+' 140 70','#8a62cd',1.4)).join('')+A(100,14,118,14),
    'Solenoid':R(24,46,152,28,'#e1e5ea','#8791a5')+Array.from({length:9},(_,i)=>E(30+i*17,60,8,30,'none','#c28140')).join('')+L('M22 60H5V105M180 60H195V105')+A(56,60,151,60,'#2087c3'),
    'Electromagnet':P('M45 20V95H155V20H135V75H65V20Z','#aeb9c9','#64758f')+Array.from({length:5},(_,i)=>E(55,35+i*10,18,4,'none','#cc8946')).join('')+L('M37 35H15V110M37 75H20V110')+T(100,113,'iron core'),
    'Transformer':R(60,12,80,96,'none','#8493aa')+Array.from({length:6},(_,i)=>E(60,26+i*12,22,5,'none','#c28140')).join('')+Array.from({length:9},(_,i)=>E(140,22+i*9,18,3.5,'none','#6c57bc')).join('')+T(26,112,'primary')+T(174,112,'secondary')
  });
  add('Physics','Measurement & instruments',{
    'Vernier caliper':R(10,48,180,18,'#d3d9e4','#768099')+R(20,25,13,70,'#abb7ca')+R(72,28,13,64,'#abb7ca')+R(50,63,75,20,'#e6d6ff')+Array.from({length:17},(_,i)=>L('M'+(15+i*10)+' 48v'+(i%5===0?12:7),'#60677a',1)).join(''),
    'Micrometer screw gauge':P('M27 15Q8 15 8 60T27 105H105V88H35Q23 88 23 60T35 32H105V15Z','#b9a4e4')+R(96,43,90,34,'#d1d7e1','#798399')+R(125,35,52,50,'#b1bcce','#798399')+L('M102 50H122M102 60H122M102 70H122','#6d7589',1),
    'Stopwatch':O(100,65,43,'#d8c5fa')+O(100,65,34,'#fff')+R(88,4,24,13)+L('M100 65V39M100 65L124 68','#6641ad',3)+Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;return L('M'+(100+29*Math.cos(a))+' '+(65+29*Math.sin(a))+'l'+(-5*Math.cos(a))+' '+(-5*Math.sin(a)),'#8a7ba0',1)}).join(''),
    'Spring balance':R(64,9,72,90,'#ede6fb')+L('M100 10v10l-12 6 24 12-24 12 24 12-12 6v25Q112 118 123 104')+Array.from({length:7},(_,i)=>L('M70 '+(23+i*10)+'h9','#7e65b7',1)).join(''),
    'Beam balance':L('M100 11V105M22 30H178','#7546b8',4)+P('M70 110H130L100 90Z','#c8b3ed')+L('M45 30L25 78H65L45 30M155 30L135 78H175L155 30')+P('M20 78Q45 105 70 78Z','#d8c7f6')+P('M130 78Q155 105 180 78Z','#d8c7f6')
  });
  add('Mathematics','Plane geometry',{
    'Right triangle':P('M30 100H170L30 15Z','#e4d6fb')+L('M30 87H43V100')+T(100,115,'base')+T(17,57,'h'),
    'Angles on straight line':A(8,90,190,90)+A(100,90,145,12)+L('M122 90A22 22 0 0 0 111 72','#e07842')+T(132,79,'θ'),
    'Parallel lines and transversal':L('M15 32H185M15 85H185M50 110L150 8')+T(122,25,'a')+T(83,78,'a'),
    'Quadrilateral':P('M25 18L165 8 185 95 42 111Z','#dbccfa')+T(19,15,'A')+T(173,10,'B')+T(190,106,'C')+T(40,119,'D'),
    'Circle chord and tangent':O(100,63,43,'#e6f2ff')+L('M57 63H143M48 20H152','#7440c9',2)+O(100,20,3,'#444')+T(100,13,'tangent')+T(100,59,'chord')
  });
  add('Mathematics','Solid geometry',{
    'Cone':P('M100 7L44 93Q100 122 156 93Z','#c5a8f2')+E(100,93,56,18,'#ddc8fa')+dash('M100 7V93')+T(110,60,'h'),
    'Sphere':O(100,60,48,'#c5a8f2')+E(100,60,48,15,'none')+L('M100 60H148')+T(124,54,'r'),
    'Rectangular prism':P('M35 30L65 10H169L139 30Z','#e5d7fa')+P('M139 30L169 10V80L139 100Z','#a080d8')+R(35,30,104,70),
    'Pyramid':P('M100 10L28 90 100 112 172 90Z','#cbb0f3')+L('M100 10V112M28 90L172 90')
  });
  add('Mathematics','Data handling & algebra',{
    'Bar graph':A(20,105,190,105)+A(20,105,20,8)+[42,68,53,88].map((h,i)=>R(33+i*38,105-h,23,h,['#9b77d5','#83bbdc','#e4b86e','#90c8a1'][i])).join(''),
    'Pie chart':O(100,60,49,'#baa0ec')+P('M100 60V11A49 49 0 0 1 149 60Z','#79b8e0')+P('M100 60H149A49 49 0 0 1 100 109Z','#efbf72'),
    'Cartesian grid':Array.from({length:9},(_,i)=>L('M'+(20+i*20)+' 8V112','#d3dbea',.7)).join('')+Array.from({length:6},(_,i)=>L('M20 '+(10+i*20)+'H180','#d3dbea',.7)).join('')+A(10,60,190,60)+A(100,112,100,5)+T(186,54,'x')+T(111,13,'y'),
    'Parabola':A(16,105,190,105)+A(100,113,100,8)+L('M26 15Q100 190 174 15','#2586ba',3)
  });
  add('Chemistry','Laboratory apparatus',{
    'Conical flask':P('M82 10H118V42L160 101Q164 112 150 112H50Q36 112 40 101L82 42Z','#e7f5fb','#6099ba')+P('M62 72H138L158 102Q159 109 149 109H51Q41 109 42 102Z','#a9d9ef','#6bb5d6'),
    'Bunsen burner':E(100,106,45,7,'#b9a4e3')+R(92,48,16,57,'#aab5c8','#728099')+P('M100 50Q74 25 100 3Q126 25 100 50Z','#f3ba57','#df8b36')+P('M100 48Q88 30 100 17Q112 30 100 48Z','#75c7f1','#4a92bc'),
    'Graduated cylinder':R(83,8,34,91,'#d9f0fc','#6099ba')+R(85,53,30,43,'#8dcce9','#6099ba')+R(67,99,66,12,'#bbc4d8')+Array.from({length:8},(_,i)=>L('M104 '+(16+i*10)+'h10','#6099ba',1)).join(''),
    'Funnel and filter':P('M48 18H152L109 68V108H91V68Z','#e4f2fb','#6099ba')+P('M57 24H143L100 76Z','#f6e2b7','#bc9c61')+L('M100 109V116','#5ba9da'),
    'Distillation apparatus':O(46,80,29,'#d6edf9','#6099ba')+R(37,22,18,35,'#e4f2fb','#6099ba')+L('M45 22H68L153 70','#6099ba',5)+P('M79 23L158 65 149 83 70 41Z','#cae9f8','#6099ba')+R(145,77,42,37,'#e4f2fb','#6099ba'),
    'Periodic table (outline)':Array.from({length:7},(_,r)=>Array.from({length:18},(_,c)=>((r===0&&c>0&&c<17)||((r===1||r===2)&&c>1&&c<12))?'':R(5+c*10.5,12+r*11,9,9,['#bfa7ed','#86c4df','#e9bc73'][c<2?0:c>11?2:1])).join('')).join('')+T(100,108,'periodic table')
  });
  add('Chemistry','Atoms & molecules',{
    'Sodium chloride lattice':Array.from({length:5},(_,r)=>Array.from({length:7},(_,c)=>O(25+c*25,12+r*23,9,(r+c)%2?'#9ac989':'#b89eee')).join('')).join(''),
    'Carbon dioxide molecule':L('M40 55H160M40 65H160','#6d6584',3)+O(40,60,23,'#eb8887')+O(100,60,18,'#969caf')+O(160,60,23,'#eb8887')+T(40,64,'O')+T(100,64,'C')+T(160,64,'O')
  });
  add('Biology','Human body',{
    'Lungs schematic':L('M100 6V45M100 45L70 65M100 45L130 65','#8b6a8f',8)+P('M90 32Q50 15 25 86Q18 111 75 110L90 85Z','#f1b6bc','#b75b70')+P('M110 32Q150 15 175 86Q182 111 125 110L110 85Z','#f1b6bc','#b75b70')+L('M100 45L63 80M100 45L137 80','#99627a',3),
    'Neuron schematic':O(60,60,24,'#d8c9f5')+O(60,60,10,'#a48bd6')+L('M40 43L12 15M37 60L5 60M40 79L12 105M80 60H174M174 60L192 35M174 60L192 85','#8760c4',3)+[95,115,135,155].map(x=>R(x,49,16,22,'#e9bc79')).join(''),
    'Digestive system schematic':L('M90 4V35','#c38d93',9)+P('M90 32Q160 16 160 66Q150 90 111 69Q93 65 90 32Z','#efb5b0','#b46e75')+L('M128 77Q30 72 46 105Q52 116 145 108Q158 96 70 93Q48 86 132 86','#bd7c83',10)+L('M74 15Q37 12 44 48L77 48Z','#ad7766',8),
    'Kidneys schematic':P('M70 15Q30 8 30 65Q30 108 70 100Q88 90 62 60Q90 39 70 15Z','#dda3a6','#b56f78')+P('M130 15Q170 8 170 65Q170 108 130 100Q112 90 138 60Q110 39 130 15Z','#dda3a6','#b56f78')+L('M67 60Q95 65 94 107M133 60Q105 65 106 107','#d0a04e',4)+E(100,109,15,8,'#efc477')
  });
  add('Biology','Plants & ecosystems',{
    'Flower structure':Array.from({length:6},(_,i)=>'<g transform="rotate('+i*60+' 100 42)">'+E(100,19,15,22,'#edb0d6','#b677a1')+'</g>').join('')+O(100,42,14,'#f5c970','#be9b46')+L('M100 57V113','#6ca46c',4)+P('M100 87Q60 58 57 83Q65 109 100 87Z','#91cc91','#589b65'),
    'Plant root system':L('M100 1V55','#559b61',5)+P('M100 25Q43 2 48 40Q80 53 100 25Z','#8bc381','#559b61')+P('M100 20Q153 1 150 38Q120 51 100 20Z','#8bc381','#559b61')+L('M10 55H190','#a87953',2)+L('M100 55V114M100 70L72 93 52 110M100 80L131 101 150 113M100 92L88 115M72 93L59 85M131 101L148 90','#a87953',2),
    'Food chain':O(25,60,17,'#f3c66b')+A(42,60,63,60)+P('M65 76Q70 20 95 76Z','#8ec68a','#57975f')+A(98,60,121,60)+O(136,60,12,'#c2a78c')+A(150,60,170,60)+O(183,60,12,'#e7ad76')+T(25,101,'Sun')+T(80,101,'plant')+T(136,101,'herbivore')+T(182,101,'predator')
  });
  add('Social Studies','Geography & environment',{
    'Water cycle':O(30,22,16,'#f5c767','#d4a445')+P('M10 93Q35 76 60 93T110 93T160 93T200 93V120H10Z','#9ad7ef','#6aaed3')+P('M110 65L155 15 198 65Z','#b8c3d6','#788ba7')+E(75,25,31,14,'#dce8f2','#99adbf')+A(50,85,50,42,'#2988c2')+A(95,26,136,32,'#2988c2')+A(141,42,141,80,'#2988c2')+T(43,78,'evap.')+T(155,92,'rain'),
    'Layers of Earth':O(100,60,52,'#a97c51')+O(100,60,45,'#eeb36c')+O(100,60,30,'#eb7e64')+O(100,60,15,'#f4d56c')+L('M152 60H187M144 43H185M125 78H185M115 60H186','#6e5870',1),
    'Volcano cross-section':P('M8 108L76 28L100 45L124 28L192 108Z','#c09673','#98694d')+P('M80 108L91 43L109 43L120 108Z','#e87950','#bb5a3d')+E(100,99,30,12,'#efad62','#bb5a3d')+L('M96 35Q73 10 90 5M107 35Q131 12 113 2','#dc795a',4)
  });
  add('Social Studies','History & civics',{
    'Timeline':A(12,60,190,60)+[30,70,110,150].map((x,i)=>O(x,60,5)+L('M'+x+' 55V30')+T(x,24,'Event '+(i+1),9)).join(''),
    'Parliament schematic':P('M20 38L100 8L180 38Z','#e7d8f5')+R(20,39,160,12)+[32,62,92,122,152].map(x=>R(x,51,16,48,'#d6c3f0')).join('')+R(12,100,176,12),
    'Three branches of government':R(65,5,70,25)+T(100,21,'Government',10)+L('M100 30V50M34 50H166M34 50V70M100 50V70M166 50V70')+[0,1,2].map((i)=>R(7+i*66,70,54,40,'#eadffb')+T(34+i*66,92,['Legislature','Executive','Judiciary'][i],8)).join('')
  });
  add('English','Language & writing',{
    'Story map':R(66,5,68,24)+T(100,20,'Story',12)+L('M100 29V45M34 45H166M34 45V61M100 45V61M166 45V61')+[0,1,2].map((i)=>R(6+i*66,61,56,45,'#e7dcfb')+T(34+i*66,86,['Beginning','Middle','Ending'][i],9)).join(''),
    'Sentence structure':R(5,36,55,42)+R(72,36,55,42,'#a8d8f4')+R(139,36,56,42,'#f7d497')+T(32,61,'Subject')+T(99,61,'Verb')+T(167,61,'Object')+T(66,62,'+')+T(133,62,'+'),
    'Parts of speech':R(60,5,80,25)+T(100,21,'Word classes',11)+[0,1,2,3].map((i)=>R(4+i*49,65,45,40,'#e8defa')+T(26+i*49,88,['Noun','Verb','Adj.','Adverb'][i],9)+L('M100 30L'+(26+i*49)+' 65')).join('')
  });
  for(const lang of ['Telugu','Hindi','Sanskrit'])add(lang,'Writing & language activities',{
    [lang+' handwriting practice']:Array.from({length:5},(_,i)=>L('M10 '+(15+i*22)+'H190',i%2?'#ad9bc6':'#d0c4e0',1.2)).join(''),
    [lang+' vocabulary organizer']:R(62,8,76,32)+L('M100 40V58M40 58H160M40 58V72M100 58V72M160 58V72')+R(10,72,60,34,'#e8defa')+R(70,72,60,34,'#e8defa')+R(130,72,60,34,'#e8defa')
  });
  add('Computer Science','Computing & flowcharts',{
    'Desktop computer':R(32,9,135,80,'#c6b2ec')+R(40,17,119,64,'#d9effb')+L('M100 89V105M70 109H130','#6c4caa',4),
    'Flowchart – decision':R(65,3,70,20)+T(100,17,'Start')+A(100,23,100,38)+P('M100 38L145 60 100 82 55 60Z','#e7d5fa')+T(100,64,'Decision',10)+A(55,60,15,60)+A(145,60,185,60)+T(31,51,'No')+T(169,51,'Yes')+A(100,82,100,106),
    'Computer network':O(100,60,17,'#bfa2ef')+[[25,20],[175,20],[25,100],[175,100]].map(([x,y])=>L('M100 60L'+x+' '+y)+R(x-17,y-12,34,24,'#d8eefa')).join(''),
    'Input process output':R(4,35,53,43)+R(74,35,53,43)+R(144,35,53,43)+T(31,61,'Input')+T(100,61,'Process')+T(170,61,'Output')+A(57,56,74,56)+A(127,56,144,56)
  });
  add('Environmental Science','Nature & conservation',{
    'Waste segregation':R(30,35,50,72,'#8dc994','#559a68')+R(120,35,50,72,'#96caf0','#508db9')+L('M24 35H86M114 35H176','#685a8a',4)+T(55,73,'Wet')+T(145,73,'Dry'),
    'Renewable energy':O(30,23,16,'#f4cc65')+P('M10 65H75L85 98H0Z','#82b8eb','#5589b8')+L('M25 65L20 98M50 65L55 98M5 82H80','#dbeeff',1)+L('M150 45V112M150 45L128 7M150 45L190 44M150 45L130 83','#7c6d99',3)+O(150,45,5,'#c4ace9')
  });
  add('General Science','Scientific method',{
    'Scientific method':R(57,6,86,24)+T(100,22,'Observe')+A(100,30,100,42)+R(57,43,86,24)+T(100,59,'Hypothesis')+A(100,67,100,79)+R(57,80,86,25)+T(100,96,'Experiment')+A(150,94,185,94)+A(185,94,185,20)+A(185,20,143,20)
  });
  window.P4F_EXTRA_DIAGRAMS={shapes,catalog};
})();
