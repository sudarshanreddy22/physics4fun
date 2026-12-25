/* Public, guest-safe homepage interactions. No account or database reads. */
(function(root){
"use strict";
const curriculum={"cbse":{"6":["Exploring Magnets","Measurement of Length and Motion","Temperature and its Measurement"],"7":["The Ever-Evolving World of Science","Electricity - Circuits and their Components","Heat Transfer in Nature"],"8":["Exploring the Investigative World of Science","Electricity: Magnetic and Heating Effects","Exploring Forces"],"9":["Describing Motion Around Us","How Forces Affect Motion","Work, Energy and Simple Machines","Sound Waves - Characteristics and Applications"],"10":["Light – Reflection & Refraction","Human Eye & Colourful World","Electricity","Magnetic Effects of Current"],"11":["Physical World","Units and Measurements","Motion in a Straight Line","Motion in a Plane","Laws of Motion","Work, Energy and Power","Gravitation","Mech. Properties of Solids","Mech. Properties of Fluids","Thermal Properties of Matter","Thermodynamics","Kinetic Theory","Oscillations","Waves"],"12":["Electric Charges and Fields","Electrostatic Potential & Capacitance","Current Electricity","Moving Charges & Magnetism","Magnetism and Matter","Electromagnetic Induction","Alternating Current","Electromagnetic Waves","Ray Optics & Optical Instruments","Wave Optics","Dual Nature of Radiation & Matter","Atoms","Nuclei","Semiconductor Electronics"]},"iit-foundation":{"6":["Kinematics","Physical Quantities & Measurement","Motion","Force & Simple Machines"],"7":["Heat and Temperature","Motion and Speed","Electric Current & Circuits"],"8":["Units and Dimensions"],"9":["Motion in a Straightline","Laws of Motion","Gravitation","Motion in a Plane"],"10":["Electric Charges and Fields","Current Electricity","Moving Charges and Magnetism"]}};
const G=9.8,SOUND_SPEED=340,LIGHT_SPEED=3e8;
const rad=d=>d*Math.PI/180;
function refraction(angle,index,direction="rarer-denser"){
 const reverse=direction==="denser-rarer",n1=reverse?index:1,n2=reverse?1:index;
 const sinR=n1/n2*Math.sin(rad(angle)),tir=sinR>1+1e-10;
 const criticalAngle=n1>n2?Math.asin(n2/n1)*180/Math.PI:null;
 return {angle:tir?null:Math.asin(Math.min(1,sinR))*180/Math.PI,speed:LIGHT_SPEED/n2,index,incidence:angle,n1,n2,direction,tir,criticalAngle,grazing:angle===90};
}
function pendulum(length,amplitude){
 // Exact period for an ideal finite-amplitude pendulum, via the elliptic integral AGM.
 let a=1,b=Math.cos(rad(amplitude)/2);
 for(let i=0;i<10&&Math.abs(a-b)>1e-13;i++){const next=(a+b)/2;b=Math.sqrt(a*b);a=next}
 const period=2*Math.PI*Math.sqrt(length/G)/a;
 return {length,amplitude,period,frequency:1/period};
}
function pendulumCycle(m){
 const steps=360,dt=m.period/steps,k=G/m.length,acc=x=>-k*Math.sin(x);
 let x=rad(m.amplitude),v=0;const cycle=[x];
 for(let i=0;i<steps;i++){
  const a=acc(x),b=acc(x+v*dt/2),c=acc(x+(v+a*dt/2)*dt/2),d=acc(x+(v+b*dt/2)*dt);
  x+=dt*(v+2*(v+a*dt/2)+2*(v+b*dt/2)+(v+c*dt))/6;
  v+=dt*(a+2*b+2*c+d)/6;cycle.push(x);
 }
 return cycle;
}
function wave(frequency,amplitude){return {frequency,wavelength:SOUND_SPEED/frequency,period:1000/frequency,amplitude}}
function circuit(voltage,resistance,closed=true){const current=closed?voltage/resistance:0,power=voltage*current;return {voltage,resistance,closed,current,power,brightness:Math.sqrt(Math.min(1,power/72))}}
const challenges=[
 {q:"Which type of lens can converge a parallel beam of light?",a:["Concave lens","Convex lens","Plane mirror","Flat glass plate"],correct:1,why:"A convex lens in air converges parallel rays toward its principal focus."},
 {q:"A body travels 60 m in 5 s. What is its average speed?",a:["12 m/s","5 m/s","30 m/s","300 m/s"],correct:0,why:"Average speed = distance ÷ time = 60 ÷ 5 = 12 m/s."},
 {q:"Which of these is a good conductor of electricity?",a:["Rubber","Dry wood","Glass","Copper"],correct:3,why:"Copper has mobile charge carriers and conducts electricity well."},
 {q:"What is the SI unit of force?",a:["Joule","Watt","Pascal","Newton"],correct:3,why:"Force is measured in newtons (N), where 1 N = 1 kg·m/s²."},
 {q:"If a wave has frequency 5 Hz and wavelength 2 m, what is its speed?",a:["2.5 m/s","10 m/s","7 m/s","3 m/s"],correct:1,why:"Wave speed = frequency × wavelength = 5 × 2 = 10 m/s."},
 {q:"Which pole of a magnet attracts its north pole?",a:["North","South","Both equally","Neither"],correct:1,why:"Unlike magnetic poles attract; like poles repel."},
 {q:"What happens to the period of a simple pendulum when its length increases (small oscillations)?",a:["It increases","It decreases","It stays the same","It becomes zero"],correct:0,why:"The period is proportional to the square root of the length."},
 {q:"A force of 6 N acts on a mass of 2 kg. What is its acceleration?",a:["12 m/s²","3 m/s²","4 m/s²","0.33 m/s²"],correct:1,why:"Newton’s second law gives a = F/m = 6/2 = 3 m/s²."}
];
const facts=[
 ["Why do we hear echoes?","Sound reflects off surfaces. When the reflected wave reaches your ear late enough, you hear it as a separate sound."],
 ["Why does a straw look bent in water?","Light changes speed and direction as it crosses between water and air. This refraction makes the straw appear displaced."],
 ["Why do seat belts help?","Your body tends to keep moving when a vehicle stops. Seat belts provide a force that restrains your motion."],
 ["Why do magnets attract iron?","A magnet’s field can align magnetic domains in iron, creating an attraction."]
];
function dayKey(date=new Date()){return Math.floor((date.getTime()+330*60000)/86400000)}
if(typeof module!=="undefined"&&module.exports){module.exports={refraction,pendulum,pendulumCycle,wave,circuit,dayKey,curriculum,challenges};return}
if(!root||!root.document)return;
const d=root.document,$=id=>d.getElementById(id),q=(s)=>Array.from(d.querySelectorAll(s));
function init(){
if(!$("homeMain"))return;
const nav=$("homeMenu"),links=$("homeLinks");
function menu(open){nav.setAttribute("aria-expanded",String(open));links.classList.toggle("is-open",open)}
nav.addEventListener("click",()=>menu(nav.getAttribute("aria-expanded")!=="true"));
links.addEventListener("click",e=>{if(e.target.closest("a"))menu(false)});
d.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.getAttribute("aria-expanded")==="true"){menu(false);nav.focus()}});
root.addEventListener("resize",()=>{if(root.innerWidth>820)menu(false)});
// Preserve the existing cinematic intro as an explicit, replayable action.
const intro=$("physicsIntro"),introButton=$("homePlayIntro"),skip=$("skipPhysicsIntro");let introTimer;
function finishIntro(){if(intro.hidden)return;clearTimeout(introTimer);intro.hidden=true;d.body.classList.remove("intro-playing");introButton.focus()}
introButton.addEventListener("click",()=>{if(root.matchMedia("(prefers-reduced-motion: reduce)").matches)return;intro.hidden=false;intro.classList.remove("done");d.body.classList.add("intro-playing");skip.focus();introTimer=setTimeout(finishIntro,10400)});
skip.addEventListener("click",finishIntro);
d.addEventListener("keydown",e=>{if(e.key==="Escape"&&!intro.hidden){e.preventDefault();finishIntro()}});
// Curated chapter names from the repository's learning navigation and matching chapter folders.
let board="cbse",grade="6";
const gradeSelect=$("homeGrade"),chapterSelect=$("homeChapter");
function options(select,values){select.replaceChildren(...values.map(v=>new Option(v[1],v[0])))}
function preview(){const name=board==="cbse"?"CBSE":"IIT Foundation";$("homeCurriculumBoard").textContent=name+" · CLASS "+grade;$("homeCurriculumTitle").textContent=chapterSelect.value}
function fillChapters(){options(chapterSelect,curriculum[board][grade].map(x=>[x,x]));preview()}
function fillGrades(){const grades=Object.keys(curriculum[board]);if(!grades.includes(grade))grade=grades[0];options(gradeSelect,grades.map(x=>[x,x]));gradeSelect.value=grade;fillChapters()}
q("[data-board]").forEach(b=>b.addEventListener("click",()=>{board=b.dataset.board;q("[data-board]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));fillGrades()}));
gradeSelect.addEventListener("change",()=>{grade=gradeSelect.value;fillChapters()});chapterSelect.addEventListener("change",preview);fillGrades();
// Daily challenge uses the Indian calendar day and never needs an account.
let challengeIndex=((dayKey()%challenges.length)+challenges.length)%challenges.length;
$("homeChallengeDate").textContent=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",timeZone:"Asia/Kolkata"}).format(new Date());
function question(){const entry=challenges[challengeIndex];$("homeQuestion").textContent=entry.q;$("homeFeedback").textContent="Choose an answer to reveal the explanation.";$("homeAnswers").replaceChildren(...entry.a.map((answer,index)=>{const b=d.createElement("button");b.type="button";b.textContent=String.fromCharCode(65+index)+". "+answer;b.addEventListener("click",()=>{const buttons=[...$("homeAnswers").children];buttons.forEach((x,i)=>{x.disabled=true;if(i===entry.correct)x.classList.add("correct")});if(index!==entry.correct)b.classList.add("incorrect");$("homeFeedback").textContent=(index===entry.correct?"Correct! ":"Not quite. ")+entry.why});return b}))}
$("homeNextQuestion").addEventListener("click",()=>{challengeIndex=(challengeIndex+1)%challenges.length;question()});question();
let factIndex=0;$("homeNextFact").addEventListener("click",()=>{factIndex=(factIndex+1)%facts.length;$("homeFactTitle").textContent=facts[factIndex][0];$("homeFact").textContent=facts[factIndex][1]});
// Interactive, animated physics models. All simulations are local and guest-safe.
const canvas=$("homeLabCanvas"),ctx=canvas.getContext("2d"),a=$("homeLabA"),b=$("homeLabB"),motion=$("homeLabMotion"),hero=$("lab");
const modeOptics=$("homeOpticsMode"),modeCircuit=$("homeCircuitMode"),plot=$("homePlot");
const settings={optics:[45,1.5],pendulum:[1,40],wave:[250,3],circuit:[6,10]};
const descriptions={
 optics:{labels:["Angle of incidence","Denser medium index"],sliders:[[0,90,1],[1,2,.05]],metrics:["Refraction angle","Light speed in medium"],hint:"Change the direction of travel, incidence angle or refractive index. Angles are measured from the normal."},
 pendulum:{labels:["Pendulum length","Release angle"],sliders:[[.3,1.5,.1],[5,75,1]],metrics:["Time period","Frequency"],hint:"Length and release angle both affect the exact period. Wider swings take longer. No air resistance."},
 wave:{labels:["Frequency","Amplitude"],sliders:[[100,500,25],[1,5,1]],metrics:["Wavelength","Period"],hint:"Watch air particles bunch together and spread apart. Sound travels at 340 m/s; motion is slowed."},
 circuit:{labels:["Battery voltage","Bulb resistance"],sliders:[[1,12,1],[2,20,1]],metrics:["Current","Power"],hint:"Close the switch to complete the circuit. The ideal resistive bulb brightens with power; current markers show conventional current."}
};
let experiment="optics",model=null,elapsed=0,last=0,frame=0,visible=true;
let opticsDirection="rarer-denser",circuitClosed=true;
const reduce=root.matchMedia("(prefers-reduced-motion: reduce)");
let paused=reduce.matches;
function slider(el,spec,value){const [min,max,step]=spec;Object.assign(el,{min,max,step,value})}
function fmt(v,digits=1){return Number(v).toFixed(digits)}
function medium(n){if(Math.abs(n-1)<.01)return "Air";if(Math.abs(n-1.33)<.035)return "Water";if(Math.abs(n-1.5)<.026)return "Glass";return "Optical medium"}
function setExperiment(which){
 if(!descriptions[which])return;
 experiment=which;elapsed=0;last=0;
 q("[data-experiment]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.experiment===which)));
 modeOptics.hidden=which!=="optics";modeCircuit.hidden=which!=="circuit";plot.dataset.lab=which;
 const spec=descriptions[which],v=settings[which];
 slider(a,spec.sliders[0],v[0]);slider(b,spec.sliders[1],v[1]);
 $("homeLabALabel").textContent=spec.labels[0];$("homeLabBLabel").textContent=spec.labels[1];render();
}
function render(){
 const va=Number(a.value),vb=Number(b.value);settings[experiment]=[va,vb];
 let vals,metrics,tag,alt,metricLabels=descriptions[experiment].metrics,hint=descriptions[experiment].hint;
 if(experiment==="optics"){
  model=refraction(va,vb,opticsDirection);vals=[va+"°",fmt(vb,2)];
  metrics=model.tir?[fmt(va,0)+"°",fmt(model.criticalAngle)+"°"]:[fmt(model.angle)+"°",fmt(model.speed/1e8,2)+" × 10⁸ m/s"];
  if(model.tir){metricLabels=["Reflection angle","Critical angle"];tag="Total internal reflection";hint="The incident angle exceeds the critical angle. Light reflects inside the denser medium; no transmitted ray."}
  else if(model.criticalAngle!==null&&Math.abs(model.angle-90)<.001){tag="Critical angle";hint="At the critical angle, the refracted ray travels along the interface."}
  else if(model.grazing){tag="Grazing incidence";hint="90° shows the limiting grazing-incidence ray along the interface."}
  else{tag=medium(model.n1)+" → "+medium(model.n2);if(model.n1===model.n2)hint="Equal refractive indices: light travels straight without bending."}
  alt="Light refraction from "+medium(model.n1)+" to "+medium(model.n2)+", incidence "+va+" degrees, "+(model.tir?"total internal reflection":"refraction "+fmt(model.angle)+" degrees");
 }
 else if(experiment==="pendulum"){model=pendulum(va,vb);model.cycle=pendulumCycle(model);vals=[fmt(va,1)+" m",vb+"°"];metrics=[fmt(model.period,2)+" s",fmt(model.frequency,2)+" Hz"];tag="Pendulum oscillation";alt="Simple pendulum of length "+va+" metres, release angle "+vb+" degrees, period "+fmt(model.period,2)+" seconds"}
 else if(experiment==="wave"){model=wave(va,vb);vals=[va+" Hz",vb+" / 5"];metrics=[fmt(model.wavelength,2)+" m",fmt(model.period,1)+" ms"];tag="Longitudinal sound wave";alt="Sound particles oscillate along a traveling pressure wave, wavelength "+fmt(model.wavelength,2)+" metres, relative amplitude "+vb}
 else{model=circuit(va,vb,circuitClosed);vals=[va+" V",vb+" Ω"];metrics=[fmt(model.current,2)+" A",fmt(model.power,2)+" W"];tag=circuitClosed?"Closed circuit":"Open circuit";alt="DC circuit, "+(circuitClosed?"switch on, bulb lit":"switch off, bulb dark")+", "+va+" volts, "+vb+" ohms, current "+fmt(model.current,2)+" amperes"}
 $("homeMetricALabel").textContent=metricLabels[0];$("homeMetricBLabel").textContent=metricLabels[1];$("homeLabHint").textContent=hint;
 $("homeLabAValue").textContent=vals[0];$("homeLabBValue").textContent=vals[1];
 $("homeMetricA").textContent=metrics[0];$("homeMetricB").textContent=metrics[1];$("homeGraphTag").textContent=tag;canvas.setAttribute("aria-label",alt);
 draw();schedule();
}
const w=640,h=360;
function textAt(text,x,y,opts={}){ctx.save();ctx.fillStyle=opts.color||"#334155";ctx.font=(opts.bold?"700 ":"500 ")+(opts.size||17)+"px system-ui,sans-serif";ctx.textAlign=opts.align||"left";ctx.textBaseline="middle";ctx.fillText(text,x,y);ctx.restore()}
function line(points,color,width=2,dash=[]){ctx.save();ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.setLineDash(dash);ctx.stroke();ctx.restore()}
function circle(x,y,r,fill,stroke,sw=1){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke()}ctx.restore()}
function rounded(x,y,width,height,r,fill,stroke){ctx.save();ctx.beginPath();ctx.roundRect(x,y,width,height,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}ctx.restore()}
function arrow(from,to,color,f=.57){
 const d=Math.atan2(to[1]-from[1],to[0]-from[0]),x=from[0]+(to[0]-from[0])*f,y=from[1]+(to[1]-from[1])*f;
 const ux=Math.cos(d),uy=Math.sin(d);
 ctx.save();ctx.beginPath();ctx.moveTo(x+9*ux,y+9*uy);ctx.lineTo(x-8*ux-6*uy,y-8*uy+6*ux);ctx.lineTo(x-8*ux+6*uy,y-8*uy-6*ux);ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.restore();
}
function lerp(p,q,t){return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]}
function arc(x,y,r,start,end,color,dash=[]){ctx.save();ctx.beginPath();ctx.arc(x,y,r,start,end);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash(dash);ctx.stroke();ctx.restore()}
function ball(x,y,r){const g=ctx.createRadialGradient(x-r*.35,y-r*.38,1,x,y,r);g.addColorStop(0,"#fffcdd");g.addColorStop(.27,"#fcd34d");g.addColorStop(.72,"#e58b1c");g.addColorStop(1,"#995416");circle(x,y,r,g,"#975016",1.5)}
function drawOptics(m,t){
 const c=[320,174],i=rad(m.incidence),r=m.angle===null?null:rad(m.angle);
 const incident="#b45309",transmitted="#087d8c",reflected="#be185d";
 const rayEnd=(dx,dy)=>{const reach=Math.min(264/Math.max(.000001,Math.abs(dx)),(dy<0?119:132)/Math.max(.000001,Math.abs(dy)));return[c[0]+dx*reach,c[1]+dy*reach]};
 const from=rayEnd(-Math.sin(i),-Math.cos(i)),to=m.tir?rayEnd(Math.sin(i),-Math.cos(i)):rayEnd(Math.sin(r),Math.cos(r)),out=m.tir?reflected:transmitted;
 ctx.fillStyle=m.n1>m.n2?"#cce8f9":"#fff7e6";ctx.fillRect(0,0,w,c[1]);
 ctx.fillStyle=m.n2>m.n1?"#cce8f9":m.n2===m.n1?"#fff7e6":"#fff7e6";ctx.fillRect(0,c[1],w,h-c[1]);
 line([[0,c[1]],[w,c[1]]],"#7093a7",2);line([[320,45],[320,316]],"#64748b",1.6,[5,5]);
 textAt(medium(m.n1)+" · n = "+fmt(m.n1,2),18,30,{bold:true,color:"#1e4c68"});textAt(medium(m.n2)+" · n = "+fmt(m.n2,2),18,338,{bold:true,color:"#1e4c68"});
 textAt("Normal",331,52,{size:14});textAt("Interface",622,161,{size:13,align:"right"});
 line([from,c],incident+"29",12);line([c,to],out+"29",12);line([from,c],incident,4,m.grazing?[7,5]:[]);line([c,to],out,4);
 arrow(from,c,incident);arrow(c,to,out);
 circle(c[0],c[1],4,"#334155");
 if(m.incidence>0){
  arc(c[0],c[1],45,-Math.PI/2-i,-Math.PI/2,incident);
  textAt("i = "+m.incidence+"°",c[0]-Math.sin(i/2)*66-9,c[1]-Math.cos(i/2)*66,{bold:true,align:"right",color:incident,size:15});
 }
 const outAngle=m.tir?i:r;
 if(outAngle>0){
  if(m.tir){arc(c[0],c[1],45,-Math.PI/2,-Math.PI/2+i,out);textAt("r = "+fmt(m.incidence,0)+"°",c[0]+Math.sin(i/2)*68+9,c[1]-Math.cos(i/2)*68,{bold:true,color:out,size:15})}
  else{arc(c[0],c[1],45,Math.PI/2-r,Math.PI/2,out);textAt("r = "+fmt(m.angle)+"°",c[0]+Math.sin(r/2)*68+10,c[1]+Math.cos(r/2)*68,{bold:true,color:out,size:15})}
 }else{textAt("i = r = 0°",335,245,{color:out,bold:true,size:15})}
 textAt("Incident",20,91,{color:incident,bold:true,size:15});textAt(m.tir?"Reflected":"Refracted",620,m.tir?91:315,{color:out,align:"right",bold:true,size:15});
 const durIn=1.05*m.n1,durOut=1.05*(m.tir?m.n1:m.n2),phase=t%(durIn+durOut),incoming=phase<=durIn,p=incoming?lerp(from,c,phase/durIn):lerp(c,to,(phase-durIn)/durOut),color=incoming?incident:out;
 circle(p[0],p[1],10,color+"30");circle(p[0],p[1],4.5,color);
}
function drawPendulum(m,t){
 const x=320,y=53,len=m.length*150,amp=rad(m.amplitude),f=(t%m.period)/m.period*360,idx=Math.floor(f),ang=m.cycle[idx]+(m.cycle[idx+1]-m.cycle[idx])*(f-idx);
 line([[191,32],[449,32]],"#405c79",7);for(let i=196;i<449;i+=17)line([[i,30],[i+12,20]],"#94a9bf",2);
 line([[320,32],[320,y]],"#334155",5);circle(x,y,7,"#334155","#dbeafe",1.7);
 const coord=angle=>[x+len*Math.sin(angle),y+len*Math.cos(angle)];
 const left=coord(-amp),right=coord(amp),center=coord(0),now=coord(ang);
 line([[x,y],center],"#94a3b8",1.6,[5,5]);line([[x,y],left],"#94b8db",2,[4,5]);line([[x,y],right],"#94b8db",2,[4,5]);
 arc(x,y,len,Math.PI/2-amp,Math.PI/2+amp,"#4775a4",[4,5]);arc(x,y,42,Math.PI/2-amp,Math.PI/2+amp,"#6b92ba");
 for(const p of [left,right])circle(p[0],p[1],18,"#fef3c74b","#ce9b42",1.4);
 line([[x,y],now],"#264762",3);ball(now[0],now[1],20);
 line([[572,y],[572,y+len]],"#5685ac",1.8);line([[565,y],[579,y]],"#5685ac",2);line([[565,y+len],[579,y+len]],"#5685ac",2);
 textAt("L = "+fmt(m.length,1)+" m",558,y+len/2,{bold:true,color:"#25567e",size:15,align:"right"});
 textAt("−"+m.amplitude+"°",left[0]-24,left[1]+32,{align:"right",color:"#906018",bold:true,size:14});
 textAt("+"+m.amplitude+"°",right[0]+24,right[1]+32,{color:"#906018",bold:true,size:14});
 textAt("Equilibrium",320,334,{align:"center",size:16,color:"#365676"});textAt("θ = "+fmt(ang*180/Math.PI)+"°",24,31,{bold:true,color:"#25567e"});
}
function drawWave(m,t){
 const L=75,R=609,width=R-L,phase=2*Math.PI*(m.frequency/250)*t,k=2*Math.PI/m.wavelength,xmap=x=>L+width*x/4,amp=m.amplitude/5,teal="#087d82";
 rounded(62,55,557,89,12,"#dff4f3","#b9e3e3");
 // A speaker pushes particles longitudinally, not up and down.
 rounded(16,78,18,46,4,"#294764");ctx.save();ctx.beginPath();ctx.moveTo(33,79);ctx.lineTo(57,64);ctx.lineTo(57,138);ctx.lineTo(33,123);ctx.closePath();ctx.fillStyle="#386987";ctx.fill();ctx.restore();
 for(let row=0;row<3;row++)for(let j=1;j<=54;j++){const x=j*4/55,displacement=.085*m.wavelength*amp*Math.cos(k*x-phase);const px=xmap(x+displacement);if(px>L-5&&px<R+5)circle(px,78+row*21,3.7,row===1?teal:"#36a6ab")}
 textAt("Air particles",75,34,{bold:true,color:teal,size:16});line([[469,34],[602,34]],teal,2);arrow([469,34],[602,34],teal,.86);
 textAt("Wave travels",461,34,{align:"right",color:teal,size:14});
 const mid=243;line([[L,mid],[R,mid]],"#9cbbc2",1.4,[5,5]);line([[L,165],[L,302]],"#9cbbc2",1.5);textAt("Pressure",L,165,{bold:true,color:"#28627a",size:15});
 const pts=[];for(let j=0;j<=350;j++){const x=4*j/350;pts.push([xmap(x),mid-56*amp*Math.sin(k*x-phase)])}
 ctx.save();ctx.beginPath();ctx.moveTo(L,mid);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.lineTo(R,mid);ctx.closePath();ctx.fillStyle="#1b9eac19";ctx.fill();ctx.restore();line(pts,"#087d82",3.5);
 for(let x=0;x<=4;x++){const px=xmap(x);line([[px,306],[px,313]],"#6e99ad",1.4);textAt(x+" m",px,330,{align:"center",size:14})}
}
function drawCircuit(m,t){
 const l=116,r=521,top=85,bottom=292,bt=145,bb=226,by=190,br=36,green="#0f766e",wire="#33475c";
 const upper=[[l,bt],[l,top],[239,top]],upperRight=[[319,top],[r,top],[r,by-br]];
 const lower=[[r,by+br],[r,bottom],[l,bottom],[l,bb]];
 line(upper,wire,4);line(upperRight,wire,4);line(lower,wire,4);
 // Two-cell battery: positive long and negative short plates, alternating.
 for(const [y,half] of [[bt,26],[bt+20,12],[bb-20,26],[bb,12]])line([[l-half,y],[l+half,y]],wire,5);
 textAt("+",l+32,bt,{bold:true,color:"#b45309",size:22});textAt("−",l+31,bb,{bold:true,color:"#28627a",size:22});
 textAt(m.voltage+" V",l-30,by,{align:"right",bold:true,color:"#334155",size:19});textAt("Battery",l,263,{align:"center",size:14});
 circle(239,top,6,wire);circle(319,top,6,wire);
 line([[239,top],m.closed?[319,top]:[304,top-37]],m.closed?green:"#c2410c",5);
 textAt(m.closed?"Switch ON":"Switch OFF",279,25,{align:"center",bold:true,color:m.closed?green:"#b45309",size:16});
 // A conventional lamp symbol with a power-dependent amber glow.
 if(m.closed){const strength=m.brightness,g=ctx.createRadialGradient(r,by,12,r,by,60+20*strength);g.addColorStop(0,"rgba(251,191,36,"+(.2+.6*strength)+")");g.addColorStop(.5,"rgba(251,191,36,"+(.1+.25*strength)+")");g.addColorStop(1,"rgba(251,191,36,0)");circle(r,by,60+20*strength,g)}
 circle(r,by,br,m.closed?"rgba(254,211,77,"+(.23+.7*m.brightness)+")":"#e2e8f0",wire,3);
 line([[r-24,by-24],[r+24,by+24]],m.closed?"#a05b10":wire,3);line([[r+24,by-24],[r-24,by+24]],m.closed?"#a05b10":wire,3);
 textAt("Bulb",r,by+54,{align:"center",bold:true,color:"#334155",size:14});textAt(m.resistance+" Ω",r,by+70,{align:"center",size:14});
 if(m.closed){
  const paths=[[[l,bt],[l,top],[239,top],[319,top],[r,top],[r,by-br]],lower];
  for(const points of paths){let total=0;const segs=[];for(let j=1;j<points.length;j++){const p=points[j-1],q=points[j],len=Math.hypot(q[0]-p[0],q[1]-p[1]);segs.push({p,q,len,start:total});total+=len}
   const count=Math.max(3,Math.round(total/48));for(let j=0;j<count;j++){const pos=(t*(24+Math.min(6,m.current)*42)+j*total/count)%total,seg=segs.find(x=>pos<=x.start+x.len)||segs.at(-1),p=lerp(seg.p,seg.q,(pos-seg.start)/seg.len);circle(p[0],p[1],4.2,"#14b8a6","#075e59",1)}
  }
  arrow([l,top],[239,top],green,.52);arrow([319,top],[r,top],green,.57);arrow([r,bottom],[l,bottom],green,.55);
 }
 rounded(219,151,190,79,11,"#ffffff","#cdd8da");textAt(m.closed?"Conventional current":"No current",314,172,{align:"center",color:m.closed?green:"#64748b",bold:true,size:14});textAt(fmt(m.current,2)+" A",314,199,{align:"center",bold:true,color:m.closed?green:"#64748b",size:25});
 textAt(m.closed?"Current flows from + to − outside the battery":"Open switch breaks the circuit",320,333,{align:"center",size:15,color:"#475569"});
}
function draw(){if(!ctx||!model)return;ctx.clearRect(0,0,w,h);if(experiment==="optics")drawOptics(model,elapsed);else if(experiment==="pendulum")drawPendulum(model,elapsed);else if(experiment==="wave")drawWave(model,elapsed);else drawCircuit(model,elapsed)}
function tick(now){frame=0;if(paused||!visible||d.hidden){last=0;return}if(last)elapsed+=Math.min(.05,(now-last)/1000);last=now;draw();schedule()}
function schedule(){if(!frame&&!paused&&visible&&!d.hidden)frame=root.requestAnimationFrame(tick)}
function setPaused(value){paused=value;last=0;motion.setAttribute("aria-pressed",String(paused));motion.setAttribute("aria-label",paused?"Play physics animations":"Pause physics animations");motion.querySelector("span").textContent=paused?"Play":"Pause";hero.classList.toggle("motion-paused",paused);if(paused&&frame){root.cancelAnimationFrame(frame);frame=0}draw();schedule()}
motion.addEventListener("click",()=>setPaused(!paused));reduce.addEventListener?.("change",e=>setPaused(e.matches));
if("IntersectionObserver" in root)new root.IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;if(!visible&&frame){root.cancelAnimationFrame(frame);frame=0}schedule()},{threshold:.01}).observe(canvas);
d.addEventListener("visibilitychange",()=>{last=0;if(d.hidden&&frame){root.cancelAnimationFrame(frame);frame=0}schedule()});
q("[data-experiment]").forEach(x=>x.addEventListener("click",()=>setExperiment(x.dataset.experiment)));
q("[data-optics-direction]").forEach(x=>x.addEventListener("click",()=>{opticsDirection=x.dataset.opticsDirection;q("[data-optics-direction]").forEach(y=>y.setAttribute("aria-pressed",String(y===x)));elapsed=0;render()}));
q("[data-circuit-switch]").forEach(x=>x.addEventListener("click",()=>{circuitClosed=x.dataset.circuitSwitch==="on";q("[data-circuit-switch]").forEach(y=>y.setAttribute("aria-pressed",String(y===x)));elapsed=0;render()}));
a.addEventListener("input",render);b.addEventListener("input",render);
setExperiment("optics");setPaused(paused);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
})(typeof window!=="undefined"?window:null);
