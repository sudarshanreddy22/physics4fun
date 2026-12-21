/* Physics4Fun — IIT Foundation Grade 9, Motion in a Plane.
 * Vectors–2: addition and subtraction of vectors. Based on supplied pages 1–7.
 * The Core/Optimal Level worksheet pages remain in the existing Worksheets area.
 */
window.chapterNotes = (() => {
  const V = '#7c3aed', B = '#2563eb', R = '#b45309', G = '#64748b';
  const tex = String.raw;
  const eq = t => '<div style="overflow-x:auto;text-align:center;margin:8px 0;padding:2px 0">\\[\\begin{aligned}'+t+'\\end{aligned}\\]</div>';
  const p = t => '<p style="margin:7px 0">'+t+'</p>';
  const h = t => '<h3 style="font-size:1.05em;margin:15px 0 5px;color:#7c3aed">'+t+'</h3>';
  const bullet = a => '<ul style="padding-left:1.5em;margin:6px 0;line-height:1.65">'+a.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
  const note = t => '<div style="border-left:3px solid #7c3aed;padding:7px 10px;margin:10px 0;background:rgba(124,58,237,.07)">'+t+'</div>';
  const arrow = (x,y,X,Y,c,w=3) => {
    const a = Math.atan2(Y-y,X-x), l=9, b=.44;
    return '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon fill="'+c+'" points="'+X+','+Y+' '+(X-l*Math.cos(a-b))+','+(Y-l*Math.sin(a-b))+' '+(X-l*Math.cos(a+b))+','+(Y-l*Math.sin(a+b))+'"/>';
  };
  const line = (x,y,X,Y,c=G,dash=false) => '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="1.5" '+(dash?'stroke-dasharray="5 4"':'')+'/>';
  const label = (x,y,t,c='currentColor',anchor='middle') => '<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+anchor+'" font-family="system-ui,sans-serif" font-size="14" font-weight="600">'+t+'</text>';
  const arc = (x,y,r,a1,a2,c=G) => {
    const pt=a=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)];
    const s=pt(a1),e=pt(a2);
    return '<path d="M '+s.join(' ')+' A '+r+' '+r+' 0 '+(Math.abs(a2-a1)>180?1:0)+' '+(a2<a1?1:0)+' '+e.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="1.6"/>';
  };
  const fig = (title,body,height=155) => '<figure style="margin:10px auto;max-width:480px;text-align:center"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+'" viewBox="0 0 360 '+height+'" style="display:block;width:100%;height:auto;background:rgba(124,58,237,.035);border-radius:8px">'+body+'</svg><figcaption style="font-size:.87em;opacity:.85;margin-top:4px">'+title+'</figcaption></figure>';
  const same = fig('Same direction: 10 + 8 = 18 units',arrow(36,35,166,35,V)+label(101,25,'A = 10',V)+arrow(166,35,270,35,B)+label(218,25,'B = 8',B)+arrow(36,86,270,86,R)+label(153,76,'R = 18',R),108);
  const opposite = fig('Opposite directions: 10 − 8 = 2 units',arrow(65,26,195,26,V)+label(130,19,'A = 10',V)+arrow(195,60,91,60,B)+label(143,53,'B = 8',B)+arrow(65,96,91,96,R)+label(103,118,'R = 2',R),132);
  const triangle = fig('Triangle law: place the tail of Q at the head of P',arrow(42,124,193,124,V)+label(118,144,'P',V)+arrow(193,124,262,34,B)+label(242,90,'Q',B)+arrow(42,124,262,34,R)+label(130,61,'R = P + Q',R)+label(30,133,'O')+label(200,145,'A')+label(271,29,'B'),157);
  const polygon = fig('Polygon law: from the first tail to the final head',arrow(50,128,156,128,V)+label(101,146,'V₁',V)+arrow(156,128,218,78,B)+label(199,117,'V₂',B)+arrow(218,78,184,24,V)+label(221,39,'V₃',V)+arrow(184,24,93,24,B)+label(138,17,'V₄',B)+arrow(93,24,61,70,V)+label(63,42,'V₅',V)+arrow(50,128,61,70,R)+label(40,94,'R',R),158);
  const para = fig('Parallelogram law and rectangular components',line(37,132,317,132,G)+line(107,48,267,48,G,true)+line(197,132,267,48,G,true)+line(267,48,267,132,G,true)+line(259,132,259,124,G)+line(259,124,267,124,G)+arrow(37,132,197,132,V)+arrow(37,132,107,48,B)+arrow(37,132,267,48,R)+label(117,149,'P',V)+label(62,77,'Q',B)+label(163,74,'R',R)+label(26,148,'A')+label(197,149,'B')+label(106,39,'D')+label(269,39,'C')+label(269,151,'E')+label(235,165,'Q cos θ',G)+label(306,94,'Q sin θ',G)+arc(37,132,32,0,50,B)+arc(37,132,52,0,20,R)+label(61,111,'θ',B)+label(94,125,'α',R),177);
  const equal = fig('Equal vectors: resultant bisects the angle',arrow(42,105,150,174,V)+arrow(42,105,150,36,B)+line(150,174,258,105,G,true)+line(150,36,258,105,G,true)+arrow(42,105,258,105,R)+label(89,159,'P',V)+label(95,50,'P',B)+label(205,96,'R',R)+arc(42,105,40,-33,33)+label(92,89,'θ/2')+label(92,133,'θ/2'),190);
  const minus = fig('Difference: from the head of B to the head of A',arrow(50,142,276,142,V)+label(175,160,'A',V)+arrow(50,142,124,35,B)+label(72,75,'B',B)+arrow(124,35,276,142,R)+label(223,72,'A − B',R)+arc(50,142,30,0,55,G)+label(87,129,'θ'),172);
  const compass = fig('Exercise 1: east and north velocity components',line(45,132,310,132,G)+line(45,132,45,15,G)+arrow(45,132,135,132,V)+arrow(135,132,135,12,B)+arrow(45,132,135,12,R)+label(90,151,'30 m/s E',V)+label(161,75,'40 m/s N',B,'start')+label(51,74,'50 m/s',R,'start')+arc(45,132,30,0,53,R)+label(84,116,'β',R),160);
  const space = fig('Exercise 2: perpendicular east, north and upward displacements',arrow(49,142,229,142,V)+arrow(229,142,297,85,B)+arrow(297,85,297,17,R)+line(49,142,297,85,G,true)+arrow(49,142,297,17,'#6d28d9')+label(142,158,'12 m east',V)+label(274,127,'9 m north',B)+label(304,54,'8 m up',R,'start')+label(167,69,'17 m',V),172);
  const boat = fig('Exercise 11: upstream steering cancels the river current',arrow(125,130,175,130,B)+label(150,149,'current 5',B)+arrow(125,130,75,43,V)+label(58,91,'boat 10',V)+arrow(75,43,125,43,B)+arrow(125,130,125,43,R)+label(159,81,'across',R)+arc(125,130,27,0,120,G)+label(163,113,'120°'),163);
  const rain = fig('Exercise 10: umbrella tilts towards the incoming rain (east)',arrow(190,20,190,125,B)+label(205,72,'35 m/s down',B,'start')+arrow(190,125,154,125,V)+label(153,145,'12 m/s west',V)+arrow(190,20,154,125,R)+label(129,62,'rain',R)+line(154,125,154,77,G,true)+arc(154,125,31,71,90,G)+label(164,91,'θ'),155);
  const section = (heading,icon,content) => ({heading,icon,content:'<div style="padding:4px 12px 12px;line-height:1.7;overflow-wrap:break-word">'+content+'</div>'});
  const exercise=(no,question,work,extra='')=>'<div style="margin:10px 0;padding:8px 0;border-bottom:1px solid rgba(124,58,237,.18)">'+h(no+'. '+question)+extra+work+'</div>';
  return {title:'Motion in a Plane — Vectors–2',grade:'9',icon:'↗',sections:[
    section('Addition of vectors','➕',
      p('Only vectors representing the same physical quantity can be added. Unlike ordinary scalar addition, a vector sum depends on both magnitudes and directions. The single vector that produces the combined effect is called the resultant.')+
      eq(tex`\vec R&=\vec A+\vec B`)+
      p('For example, adding lengths of 10 m and 8 m gives 18 m. Adding two vectors of magnitudes 10 and 8 can instead give any magnitude between 2 and 18 units, depending on their relative directions.')+
      h('Two methods')+bullet(['Geometrical method: triangle law, polygon law and parallelogram law.','Component method: resolve each vector along mutually perpendicular axes and add the corresponding components.'])+
      h('1. Vectors in the same direction')+p('The resultant points in the common direction; its magnitude is the sum of the individual magnitudes.')+eq(tex`R&=A+B`)+same+
      h('2. Vectors in opposite directions')+p('The resultant points along the larger vector. If their magnitudes are equal, the resultant is the zero vector, whose direction is undefined.')+eq(tex`R&=|A-B|`)+opposite+
      h('3. Mutually inclined vectors')+p('Shift the second free vector parallel to itself until its tail touches the head of the first. The resultant runs from the original tail to the final head. The next section illustrates this method.')),
    section('Triangle law','△',
      p('When two vectors are drawn as successive sides of a triangle, the vector joining the tail of the first to the head of the second represents their sum in both magnitude and direction.')+triangle+
      eq(tex`\overrightarrow{OA}+\overrightarrow{AB}&=\overrightarrow{OB}\\\vec P+\vec Q&=\vec R`)+
      note('The closing side in the reverse direction would represent the negative of the resultant, not the resultant itself.')),
    section('Polygon law','⬡',
      p('Arrange several vectors head to tail without changing their lengths or directions. Their resultant is the vector from the starting point to the final endpoint.')+polygon+
      eq(tex`\vec R&=\vec V_1+\vec V_2+\vec V_3+\vec V_4+\vec V_5`)+
      p('If the last vector ends at the starting point, the polygon closes. The resultant is zero. For concurrent forces this means no net force, a condition for translational equilibrium.')+
      eq(tex`\vec V_1+\vec V_2+\cdots+\vec V_n&=\vec 0`)),
    section('Parallelogram law','▱',
      p('Draw the vectors P and Q with a common tail, inclined at an angle θ. Complete a parallelogram using them as adjacent sides. The diagonal starting at the common tail represents their resultant.')+para+
      h('Magnitude of the resultant')+
      p('Take P along the positive x-axis. Q has horizontal component Q cos θ and vertical component Q sin θ. The resultant has components:')+
      eq(tex`R_x&=P+Q\cos\theta\\R_y&=Q\sin\theta`)+
      eq(tex`R^2&=R_x^2+R_y^2\\&=(P+Q\cos\theta)^2+(Q\sin\theta)^2\\&=P^2+2PQ\cos\theta+Q^2\cos^2\theta+Q^2\sin^2\theta\\&=P^2+2PQ\cos\theta+Q^2(\cos^2\theta+\sin^2\theta)\\&=P^2+Q^2+2PQ\cos\theta\\R&=\sqrt{P^2+Q^2+2PQ\cos\theta}`)+
      h('Direction of the resultant')+p('Let α be the angle measured from P towards Q. If β is the angle with Q, then α + β = θ for a nonzero resultant between the two directions.')+
      eq(tex`\tan\alpha&=\frac{R_y}{R_x}\\&=\frac{Q\sin\theta}{P+Q\cos\theta}\\\tan\beta&=\frac{P\sin\theta}{Q+P\cos\theta}`)+
      note('Use the signs of the components to choose the correct quadrant. If the horizontal component is zero and the vertical component is nonzero, the direction is 90° to P. A zero resultant has no direction.')),
    section('Special cases & properties','∠',
      h('Parallel (θ = 0°)')+eq(tex`R&=\sqrt{P^2+Q^2+2PQ}\\&=\sqrt{(P+Q)^2}\\&=P+Q`)+p('Maximum resultant, in the common direction.')+
      h('Antiparallel (θ = 180°)')+eq(tex`R&=\sqrt{P^2+Q^2-2PQ}\\&=\sqrt{(P-Q)^2}\\&=|P-Q|`)+p('Minimum resultant, along the larger vector unless both cancel.')+
      h('Perpendicular (θ = 90°)')+eq(tex`R&=\sqrt{P^2+Q^2}\\\tan\alpha&=\frac{Q}{P}`)+
      h('Equal magnitudes (P = Q)')+equal+eq(tex`R&=\sqrt{2P^2+2P^2\cos\theta}\\&=P\sqrt{2(1+\cos\theta)}\\&=2P\cos\frac{\theta}{2}\\\alpha&=\frac{\theta}{2}\quad (\theta<180^\circ)`)+
      h('Range of resultant')+eq(tex`|P-Q|\le R\le P+Q`)+p('For nonzero, noncollinear vectors, the resultant is closer in direction to the larger vector.')+
      h('Properties of addition')+eq(tex`\vec A+\vec B&=\vec B+\vec A\\(\vec A+\vec B)+\vec C&=\vec A+(\vec B+\vec C)\\\vec A+\vec 0&=\vec A\\\vec A+(-\vec A)&=\vec 0`)),
    section('Component method','⊞',
      p('Resolve each vector into x, y (and, where needed, z) components. Add corresponding components; then find magnitude and direction.')+
      eq(tex`\vec A&=A_x\hat i+A_y\hat j+A_z\hat k\\\vec B&=B_x\hat i+B_y\hat j+B_z\hat k\\R_x&=A_x+B_x\\R_y&=A_y+B_y\\R_z&=A_z+B_z\\\vec R&=R_x\hat i+R_y\hat j+R_z\hat k\\R&=\sqrt{R_x^2+R_y^2+R_z^2}`)+
      p('For vectors in the xy-plane, use the signs of Rₓ and Rᵧ for direction. The tangent of the angle to the x-axis is given by:')+eq(tex`\tan\alpha&=\frac{R_y}{R_x}`)+
      h('Example')+eq(tex`\vec P&=4\hat i+2\hat j+6\hat k\\\vec Q&=\hat i+3\hat j-3\hat k\\\vec P+\vec Q&=(4+1)\hat i+(2+3)\hat j+(6-3)\hat k\\&=5\hat i+5\hat j+3\hat k`)),
    section('Subtraction of vectors','−',
      p('The negative of a vector has the same magnitude and the opposite direction. Subtract B from A by adding the negative of B.')+eq(tex`\vec A-\vec B&=\vec A+(-\vec B)`)+minus+
      p('The angle between A and −B is 180° − θ when θ is the angle between A and B. With a common tail, the difference A − B is the arrow from the tip of B to the tip of A.')+
      h('Magnitude')+eq(tex`D&=|\vec A-\vec B|\\&=\sqrt{A^2+B^2+2AB\cos(180^\circ-\theta)}\\&=\sqrt{A^2+B^2-2AB\cos\theta}`)+
      h('Direction')+p('With A along positive x and B above it, the difference vector has the following signed components:')+eq(tex`D_x&=A-B\cos\theta\\D_y&=-B\sin\theta`)+p('For the angle α measured from A towards −B, and β measured from −B towards A:')+
      eq(tex`\tan\alpha&=\frac{B\sin\theta}{A-B\cos\theta}\\\tan\beta&=\frac{A\sin\theta}{B-A\cos\theta}`)+
      note('Check the quadrant; if the difference is zero its direction is undefined. Subtraction is not generally commutative or associative.')+
      h('Useful identities')+eq(tex`\vec B-\vec A&=-(\vec A-\vec B)\\|\vec A+\vec B|^2+|\vec A-\vec B|^2&=2(A^2+B^2)`)+
      p('For two nonzero vectors, equal magnitudes of sum and difference imply θ = 90°. If the sum and difference are nonzero and perpendicular, then A = B in magnitude.')),
    section('Worked exercises 1–5','✎',
      exercise(1,'Velocity: 30 m/s east and 40 m/s north',eq(tex`v&=\sqrt{30^2+40^2}\\&=\sqrt{900+1600}\\&=\sqrt{2500}\\&=50\ \mathrm{m/s}\\\tan\beta&=\frac{40}{30}=\frac43\\\beta&=\tan^{-1}\frac43\approx53.13^\circ`)+p('Direction: 53.13° north of east.'),compass)+
      exercise(2,'Displacements: 12 m east, 9 m north, 8 m upward',eq(tex`s&=\sqrt{12^2+9^2+8^2}\\&=\sqrt{144+81+64}\\&=\sqrt{289}\\&=17\ \mathrm m`),space)+
      exercise(3,'Forces of 5 N and 7 N inclined at 60°',eq(tex`R&=\sqrt{5^2+7^2+2(5)(7)\cos60^\circ}\\&=\sqrt{25+49+70\left(\frac12\right)}\\&=\sqrt{109}\\&\approx10.44\ \mathrm N`))+
      exercise(4,'Equal vectors with resultant equal to either magnitude',eq(tex`P&=2P\cos\frac\theta2\\1&=2\cos\frac\theta2\\\cos\frac\theta2&=\frac12\\\frac\theta2&=60^\circ\\\theta&=120^\circ`))+
      exercise(5,'Forces in the ratio 3 : 5, resultant 35 N, angle 60°',p('Let the magnitudes be 3x and 5x.')+eq(tex`35^2&=(3x)^2+(5x)^2+2(3x)(5x)\cos60^\circ\\1225&=9x^2+25x^2+30x^2\left(\frac12\right)\\&=49x^2\\x^2&=\frac{1225}{49}=25\\x&=5\\P&=3(5)=15\ \mathrm N\\Q&=5(5)=25\ \mathrm N`))),
    section('Worked exercises 6–10','✎',
      exercise(6,'Forces P and 2P: first doubled, second increased by 20 N',p('Assume the two force directions are fixed and noncollinear. If the resultant direction is unchanged, the two force magnitudes must change by the same factor.')+eq(tex`\frac{2P}{P}&=\frac{2P+20}{2P}\\2&=\frac{2P+20}{2P}\\4P&=2P+20\\2P&=20\\P&=10\ \mathrm N`))+
      exercise(7,'Greatest resultant 29 N, least 5 N; both forces increased by 3 N',p('Let P be the larger magnitude and Q the smaller. The original wording is unclear about the increase; increasing each force by 3 N gives the printed result.')+eq(tex`P+Q&=29\\P-Q&=5\\2P&=34\\P&=17\ \mathrm N\\Q&=29-17=12\ \mathrm N\\P'&=17+3=20\ \mathrm N\\Q'&=12+3=15\ \mathrm N\\R&=\sqrt{20^2+15^2}\\&=\sqrt{400+225}\\&=\sqrt{625}\\&=25\ \mathrm N`))+
      exercise(8,'Sum of magnitudes 18 N; resultant 12 N perpendicular to smaller force',p('Let P be the smaller force and Q the larger. Since R is perpendicular to P and Q = R − P, their magnitudes form a right triangle.')+eq(tex`P+Q&=18\\Q&=18-P\\Q^2&=P^2+12^2\\(18-P)^2&=P^2+144\\324-36P+P^2&=P^2+144\\36P&=324-144=180\\P&=\frac{180}{36}=5\ \mathrm N\\Q&=18-5=13\ \mathrm N`))+
      exercise(9,'Boat moving north at 25 km/h; current 10 km/h, 60° east of south',p('Choose east and north as the positive directions.')+eq(tex`v_E&=10\sin60^\circ=10\frac{\sqrt3}{2}=5\sqrt3\\v_N&=25-10\cos60^\circ=25-5=20\\v&=\sqrt{(5\sqrt3)^2+20^2}\\&=\sqrt{75+400}=\sqrt{475}\\&\approx21.79\ \mathrm{km/h}\\\tan\beta&=\frac{5\sqrt3}{20}=\frac{\sqrt3}{4}\\\beta&\approx23.41^\circ`)+p('Direction: 23.41° east of north.'))+
      exercise(10,'Rain: 35 m/s down, wind: 12 m/s west',eq(tex`v&=\sqrt{35^2+12^2}\\&=\sqrt{1225+144}\\&=\sqrt{1369}=37\ \mathrm{m/s}\\\tan\theta&=\frac{12}{35}=0.3429\\\theta&\approx18.92^\circ`)+p('A stationary person should tilt the top of the umbrella 18.92° from the vertical towards the east, the direction from which the rain comes.'),rain)),
    section('Worked exercises 11–15','✎',
      exercise(11,'Boat speed 10 km/h, river speed 5 km/h, river width 2 km',p('Take θ from the downstream direction. To reach the point directly across, the upstream component of the boat velocity must cancel the current.')+eq(tex`10\cos\theta+5&=0\\\cos\theta&=-\frac5{10}=-\frac12\\\theta&=120^\circ\\v_{\rm across}&=10\sin120^\circ=5\sqrt3\ \mathrm{km/h}\\t&=\frac{2}{5\sqrt3}\ \mathrm h\approx13.86\ \mathrm{min}`)+p('Steer 120° from downstream, or 30° upstream from straight across.'),boat)+
      exercise(12,'Car turns from 20 m/s north to 15 m/s east in 50 s',p('Find average acceleration during the stated 50-second turn (not an additional unspecified interval).')+eq(tex`\vec u&=20\hat j\\\vec v&=15\hat i\\\Delta\vec v&=\vec v-\vec u=15\hat i-20\hat j\\|\Delta\vec v|&=\sqrt{15^2+(-20)^2}\\&=\sqrt{225+400}=25\ \mathrm{m/s}\\a_{\rm avg}&=\frac{|\Delta\vec v|}{\Delta t}\\&=\frac{25}{50}\\&=0.5\ \mathrm{m/s^2}`))+
      exercise(13,'Two equal forces with resultant squared equal to three times the product of magnitudes',p('Let each force have magnitude F ≠ 0.')+eq(tex`R^2&=3F^2\\3F^2&=F^2+F^2+2F^2\cos\theta\\3&=2+2\cos\theta\\\cos\theta&=\frac12\\\theta&=60^\circ`))+
      exercise(14,'Forces P + Q and P − Q, resultant magnitude √(3P² + Q²)',p('Assume P &gt; Q ≥ 0 so both force magnitudes are positive.')+eq(tex`3P^2+Q^2&=(P+Q)^2+(P-Q)^2+2(P+Q)(P-Q)\cos\theta\\&=2P^2+2Q^2+2(P^2-Q^2)\cos\theta\\P^2-Q^2&=2(P^2-Q^2)\cos\theta\\\cos\theta&=\frac12\\\theta&=60^\circ`))+
      exercise(15,'Two equal perpendicular forces, resultant 1414 dyne',eq(tex`1414&=\sqrt{F^2+F^2}\\&=F\sqrt2\\F&=\frac{1414}{\sqrt2}\\&\approx1000\ \mathrm{dyne}`)))
  ]};
})();

window.chapterNotes.sections.push(...[
  {
    "heading": "Vectors-3 — Scalar product",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\">The product of two vectors may be scalar (dot product) or vector (cross product). For magnitudes A and B and included angle θ: \\[\\vec A\\cdot\\vec B=AB\\cos\\theta\\] Positive for acute angles, zero at 90°, negative for obtuse angles. Maximum AB at 0°, minimum −AB at 180°. Applications: \\[W=\\vec F\\cdot\\vec s,\\qquad P=\\vec F\\cdot\\vec v\\]</div>"
  },
  {
    "heading": "Dot product properties and projections",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\">\\[\\begin{aligned}\\vec A\\cdot\\vec B&=\\vec B\\cdot\\vec A\\\\\\vec A\\cdot(\\vec B+\\vec C)&=\\vec A\\cdot\\vec B+\\vec A\\cdot\\vec C\\\\\\vec A\\cdot\\vec A&=A^2\\\\\\hat i\\cdot\\hat i&=\\hat j\\cdot\\hat j=\\hat k\\cdot\\hat k=1\\\\\\hat i\\cdot\\hat j&=\\hat j\\cdot\\hat k=\\hat k\\cdot\\hat i=0\\\\\\vec A\\cdot\\vec B&=A_xB_x+A_yB_y+A_zB_z\\\\\\cos\\theta&=\\frac{\\vec A\\cdot\\vec B}{AB}\\end{aligned}\\] Scalar projection of A along nonzero B: \\[A\\cos\\theta=\\frac{\\vec A\\cdot\\vec B}{B}=\\vec A\\cdot\\hat B\\] Vector projection: \\[\\operatorname{proj}_{\\vec B}\\vec A=\\frac{\\vec A\\cdot\\vec B}{B^2}\\vec B\\]</div>"
  },
  {
    "heading": "Dot product — illustrations 1–5",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\"><b>1. Projection of (2,−1,1) on (1,−2,1)</b>\\[\\frac{2+2+1}{\\sqrt{1+4+1}}=\\frac5{\\sqrt6}\\]<b>2. Perpendicular vectors (2,−3,1) and (1,1,1)</b>\\[\\vec A\\cdot\\vec B=2-3+1=0\\Rightarrow\\theta=90^\\circ\\]<b>3. Angle between (2,1,−1) and (1,0,−1)</b>\\[\\cos\\theta=\\frac{3}{\\sqrt6\\sqrt2}=\\frac{\\sqrt3}{2}\\Rightarrow\\theta=30^\\circ\\]<b>4. Unit vectors with A+2B perpendicular to 5A−4B</b>\\[5-4\\cos\\theta+10\\cos\\theta-8=0\\Rightarrow\\cos\\theta=\\frac12\\Rightarrow\\theta=60^\\circ\\]<b>5. Unit vectors inclined at 60°</b>\\[(\\vec A-\\vec B)\\cdot(2\\vec A+\\vec B)=2+\\frac12-1-1=\\frac12\\]</div>"
  },
  {
    "heading": "Vector product — direction and properties",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\">\\[\\vec A\\times\\vec B=AB\\sin\\theta\\,\\hat n\\] Curl the right-hand fingers from A towards B; the thumb points along the cross product. A right-handed screw rotated in the same sense advances in that direction. The result is perpendicular to both vectors when nonzero. \\[\\begin{aligned}\\vec A\\times\\vec B&=-\\vec B\\times\\vec A\\\\\\vec A\\times(\\vec B+\\vec C)&=\\vec A\\times\\vec B+\\vec A\\times\\vec C\\\\\\hat i\\times\\hat j&=\\hat k\\\\\\hat j\\times\\hat k&=\\hat i\\\\\\hat k\\times\\hat i&=\\hat j\\end{aligned}\\] Reverse order gives negative signs; self-products vanish. Parallel and antiparallel vectors have zero cross product; perpendicular vectors give maximum magnitude AB.</div>"
  },
  {
    "heading": "Determinant, perpendicular unit vector and areas",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\">\\[\\vec A\\times\\vec B=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\A_x&A_y&A_z\\\\B_x&B_y&B_z\\end{vmatrix}\\] For nonparallel vectors: \\[\\hat n=\\frac{\\vec A\\times\\vec B}{|\\vec A\\times\\vec B|}\\] Both signs give perpendicular unit vectors. Coplanarity condition (corrected from printed page 6): \\[\\vec A\\cdot(\\vec B\\times\\vec C)=0\\] Nonzero parallel vectors have proportional components and zero cross product. The sum is perpendicular to the cross product when both are nonzero. \\[\\begin{aligned}S_{\\rm triangle}&=\\tfrac12|\\vec A\\times\\vec B|\\\\S_{\\rm parallelogram}&=|\\vec A\\times\\vec B|=\\tfrac12|\\vec d_1\\times\\vec d_2|\\\\S_{ABC}&=\\tfrac12|\\vec a\\times\\vec b+\\vec b\\times\\vec c+\\vec c\\times\\vec a|\\end{aligned}\\]</div>"
  },
  {
    "heading": "Cross product — illustrations 1–4",
    "icon": "↗",
    "content": "<div style=\"padding:8px 12px;line-height:1.7;overflow-wrap:break-word\"><b>1. Identity</b>\\[|\\vec a\\times\\vec b|^2=a^2b^2(1-\\cos^2\\theta)=a^2b^2-(\\vec a\\cdot\\vec b)^2\\]<b>2. Unit vector perpendicular to (2,3,1) and (1,−1,1)</b>\\[\\vec A\\times\\vec B=4\\hat i-\\hat j-5\\hat k,\\quad\\hat n=\\frac{4\\hat i-\\hat j-5\\hat k}{\\sqrt{42}}\\]<b>3. Unit A perpendicular to unit B and C, inclined at 30°</b>\\[|\\vec B\\times\\vec C|=\\frac12\\Rightarrow\\vec A=\\pm2(\\vec B\\times\\vec C)\\]<b>4. Triangle with adjacent sides (3,1,−4) and (6,5,−2)</b>\\[\\vec A\\times\\vec B=18\\hat i-18\\hat j+9\\hat k\\]\\[S=\\frac12\\sqrt{324+324+81}=\\frac{27}{2}=13.5\\]</div>"
  }
]);
