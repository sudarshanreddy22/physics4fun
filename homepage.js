/* Public, guest-safe homepage interactions. No account or database reads. */
(function(root){
"use strict";
const curriculum={"cbse":{"6":["Exploring Magnets","Measurement of Length and Motion","Temperature and its Measurement"],"7":["The Ever-Evolving World of Science","Electricity - Circuits and their Components","Heat Transfer in Nature"],"8":["Exploring the Investigative World of Science","Electricity: Magnetic and Heating Effects","Exploring Forces"],"9":["Describing Motion Around Us","How Forces Affect Motion","Work, Energy and Simple Machines","Sound Waves - Characteristics and Applications"],"10":["Light – Reflection & Refraction","Human Eye & Colourful World","Electricity","Magnetic Effects of Current"],"11":["Physical World","Units and Measurements","Motion in a Straight Line","Motion in a Plane","Laws of Motion","Work, Energy and Power","Gravitation","Mech. Properties of Solids","Mech. Properties of Fluids","Thermal Properties of Matter","Thermodynamics","Kinetic Theory","Oscillations","Waves"],"12":["Electric Charges and Fields","Electrostatic Potential & Capacitance","Current Electricity","Moving Charges & Magnetism","Magnetism and Matter","Electromagnetic Induction","Alternating Current","Electromagnetic Waves","Ray Optics & Optical Instruments","Wave Optics","Dual Nature of Radiation & Matter","Atoms","Nuclei","Semiconductor Electronics"]},"iit-foundation":{"6":["Kinematics","Physical Quantities & Measurement","Motion","Force & Simple Machines"],"7":["Heat and Temperature","Motion and Speed","Electric Current & Circuits"],"8":["Units and Dimensions"],"9":["Motion in a Straightline","Laws of Motion","Gravitation","Motion in a Plane"],"10":["Electric Charges and Fields","Current Electricity","Moving Charges and Magnetism"]}};
const G=9.8,SOUND_SPEED=340,LIGHT_SPEED=3e8;
function refraction(angle,index){const radians=angle*Math.PI/180;const result=Math.asin(Math.sin(radians)/index);return {angle:result*180/Math.PI,speed:LIGHT_SPEED/index,index,incidence:angle}}
function pendulum(length,amplitude){const period=2*Math.PI*Math.sqrt(length/G);return {length,amplitude,period,frequency:1/period}}
function wave(frequency,amplitude){return {frequency,wavelength:SOUND_SPEED/frequency,period:1000/frequency,amplitude}}
function circuit(voltage,resistance){const current=voltage/resistance;return {voltage,resistance,current,power:voltage*current}}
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
if(typeof module!=="undefined"&&module.exports){module.exports={refraction,pendulum,wave,circuit,dayKey,curriculum,challenges};return}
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
const settings={optics:[45,1.5],pendulum:[1,12],wave:[250,3],circuit:[6,10]};
const descriptions={
 optics:{labels:["Incidence angle","Refractive index"],sliders:[[0,65,5],[1,2,.05]],metrics:["Refraction angle","Light speed in medium"],hint:"Light passes from air into an optical medium. Angles are measured from the normal; the light pulse is slowed for illustration."},
 pendulum:{labels:["Pendulum length","Release angle"],sliders:[[.3,1.5,.1],[5,15,1]],metrics:["Time period","Frequency"],hint:"A simple pendulum swings with an approximate small-angle period. Length changes its period; release angle changes the swing width."},
 wave:{labels:["Frequency","Relative amplitude"],sliders:[[100,500,25],[1,5,1]],metrics:["Wavelength","Period"],hint:"Sound assumed to travel at 340 m/s. Particles oscillate locally while compressions travel; motion is slowed for illustration."},
 circuit:{labels:["Voltage","Resistance"],sliders:[[1,12,1],[2,20,1]],metrics:["Current","Power"],hint:"Ideal DC circuit with a resistive load. Moving dots show conventional current direction; their speed is illustrative."}
};
let experiment="optics",model=null,elapsed=0,last=0,frame=0,visible=true;
const reduce=root.matchMedia("(prefers-reduced-motion: reduce)");
let paused=reduce.matches;
function slider(el,spec,value){const [min,max,step]=spec;Object.assign(el,{min,max,step,value})}
function fmt(v,digits=1){return Number(v).toFixed(digits)}
function medium(n){if(Math.abs(n-1)<.01)return "Air";if(Math.abs(n-1.33)<.035)return "Water";if(Math.abs(n-1.5)<.026)return "Glass";return "Optical medium"}
function setExperiment(which){
 if(!descriptions[which])return;
 experiment=which;elapsed=0;last=0;
 q("[data-experiment]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.experiment===which)));
 const spec=descriptions[which],v=settings[which];
 slider(a,spec.sliders[0],v[0]);slider(b,spec.sliders[1],v[1]);
 $("homeLabALabel").textContent=spec.labels[0];$("homeLabBLabel").textContent=spec.labels[1];
 $("homeMetricALabel").textContent=spec.metrics[0];$("homeMetricBLabel").textContent=spec.metrics[1];
 $("homeLabHint").textContent=spec.hint;render();
}
function render(){
 const va=Number(a.value),vb=Number(b.value);settings[experiment]=[va,vb];
 let vals,metrics,tag,alt;
 if(experiment==="optics"){model=refraction(va,vb);vals=[va+"°",fmt(vb,2)];metrics=[fmt(model.angle)+"°",fmt(model.speed/1e8,2)+" × 10⁸ m/s"];tag="Air → "+medium(vb).toLowerCase();alt="Light refraction: incident angle "+va+" degrees, refracted angle "+fmt(model.angle)+" degrees, refractive index "+fmt(vb,2)}
 else if(experiment==="pendulum"){model=pendulum(va,vb);vals=[fmt(va,1)+" m",vb+"°"];metrics=[fmt(model.period,2)+" s",fmt(model.frequency,2)+" Hz"];tag="Small-angle motion";alt="Simple pendulum of length "+fmt(va,1)+" metres, period "+fmt(model.period,2)+" seconds"}
 else if(experiment==="wave"){model=wave(va,vb);vals=[va+" Hz",vb+" / 5"];metrics=[fmt(model.wavelength,2)+" m",fmt(model.period,1)+" ms"];tag="Longitudinal wave";alt="Animated sound wave with wavelength "+fmt(model.wavelength,2)+" metres and relative amplitude "+vb}
 else{model=circuit(va,vb);vals=[va+" V",vb+" Ω"];metrics=[fmt(model.current,2)+" A",fmt(model.power,2)+" W"];tag="Ohm’s law";alt="DC circuit with "+va+" volts, "+vb+" ohms, current "+fmt(model.current,2)+" amperes"}
 $("homeLabAValue").textContent=vals[0];$("homeLabBValue").textContent=vals[1];
 $("homeMetricA").textContent=metrics[0];$("homeMetricB").textContent=metrics[1];$("homeGraphTag").textContent=tag;canvas.setAttribute("aria-label",alt);
 draw();schedule();
}
const w=640,h=360;
function textAt(text,x,y,opts={}){ctx.save();ctx.fillStyle=opts.color||"#59447b";ctx.font=(opts.bold?"700 ":"500 ")+(opts.size||16)+"px system-ui,sans-serif";ctx.textAlign=opts.align||"left";ctx.textBaseline="middle";ctx.fillText(text,x,y);ctx.restore()}
function line(points,color,width=2,dash=[]){ctx.save();ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.setLineDash(dash);ctx.stroke();ctx.restore()}
function circle(x,y,r,fill,stroke,sw=1){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke()}ctx.restore()}
function rounded(x,y,width,height,r,fill,stroke){ctx.save();ctx.beginPath();ctx.roundRect(x,y,width,height,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}ctx.restore()}
function arrow(from,to,color){const dx=to[0]-from[0],dy=to[1]-from[1],angle=Math.atan2(dy,dx),x=(from[0]+to[0])/2,y=(from[1]+to[1])/2;line([[x-11*Math.cos(angle-.5),y-11*Math.sin(angle-.5)],[x,y],[x-11*Math.cos(angle+.5),y-11*Math.sin(angle+.5)]],color,2.6)}
function ball(x,y,r){const g=ctx.createRadialGradient(x-r*.32,y-r*.38,1,x,y,r);g.addColorStop(0,"#f2e8ff");g.addColorStop(.27,"#b78cf8");g.addColorStop(.67,"#7c3aed");g.addColorStop(1,"#4c1d95");circle(x,y,r,g,"#7c3aed",1.2)}
function lerp(p,q,t){return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]}
function drawOptics(m,t){
 const center=[320,175],rad=m.incidence*Math.PI/180,rr=m.angle*Math.PI/180;
 const from=[320-115*Math.tan(rad),60],to=[320+125*Math.tan(rr),300];
 const bg=ctx.createLinearGradient(0,175,0,360);bg.addColorStop(0,"#d2bbfa66");bg.addColorStop(1,"#b794ef38");ctx.fillStyle=bg;ctx.fillRect(0,175,w,185);
 line([[0,175],[w,175]],"#9d77df",2.5);line([[320,28],[320,325]],"#b29bd5",1.7,[6,6]);
 textAt("Air  ·  n = 1.00",20,28,{bold:true,color:"#6d28d9"});textAt(medium(m.index)+"  ·  n = "+fmt(m.index,2),20,333,{bold:true,color:"#6d28d9"});
 textAt("Normal",327,48,{size:13,color:"#8873a9"});textAt("Interface",620,162,{size:13,align:"right"});
 // Two coloured, labelled rays with an arrow indicating propagation.
 line([from,center],"#c4a3fb",10);line([from,center],"#7c3aed",4);line([center,to],"#d0b5ff",10);line([center,to],"#4c1d95",4);arrow(from,center,"#fff");arrow(center,to,"#fff");
 circle(center[0],center[1],5,"#fff","#7c3aed",2);
 if(m.incidence>0){ctx.save();ctx.beginPath();ctx.arc(320,175,49,-Math.PI/2-rad,-Math.PI/2);ctx.strokeStyle="#8b5cf6";ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(320,175,48,Math.PI/2-rr,Math.PI/2);ctx.strokeStyle="#6d28d9";ctx.stroke();ctx.restore()}
 const p1=320-68*Math.sin(rad/2),p2=320+68*Math.sin(rr/2);
 textAt("i = "+fmt(m.incidence,0)+"°",p1-10,100,{bold:true,align:"right",color:"#6d28d9",size:14});
 textAt("r = "+fmt(m.angle)+"°",p2+13,249,{bold:true,color:"#4c1d95",size:14});
 const durIn=1.05,durOut=1.05*m.index,phase=t%(durIn+durOut);const pulse=phase<=durIn?lerp(from,center,phase/durIn):lerp(center,to,(phase-durIn)/durOut);
 circle(pulse[0],pulse[1],9,"#f1e7ff");circle(pulse[0],pulse[1],4,"#fff","#a855f7",1.5);
}
function drawPendulum(m,t){
 const x=320,y=53,len=m.length*150,amp=m.amplitude*Math.PI/180,ang=amp*Math.cos(2*Math.PI*t/m.period);
 line([[191,32],[449,32]],"#9b78df",7);
 for(let i=196;i<449;i+=17)line([[i,30],[i+12,20]],"#c4adf2",2);
 line([[320,32],[320,y]],"#5b21b6",5);circle(x,y,7,"#7c3aed","#fff",1.7);
 const coord=angle=>[x+len*Math.sin(angle),y+len*Math.cos(angle)];
 const left=coord(-amp),right=coord(amp),center=coord(0),now=coord(ang);
 line([[x,y],center],"#a991cf",1.7,[5,5]);
 line([[x,y],left],"#d6c2f6",2,[4,5]);line([[x,y],right],"#d6c2f6",2,[4,5]);
 ctx.save();ctx.beginPath();ctx.arc(x,y,len,Math.PI/2-amp,Math.PI/2+amp);ctx.strokeStyle="#b89aee";ctx.setLineDash([4,5]);ctx.lineWidth=2;ctx.stroke();ctx.restore();
 line([[x,y],now],"#6632ac",3);
 ball(now[0],now[1],19);
 line([[470,y],[470,y+len]],"#a78bfa",2);line([[464,y],[476,y]],"#a78bfa",2);line([[464,y+len],[476,y+len]],"#a78bfa",2);
 textAt("L = "+fmt(m.length,1)+" m",483,y+len/2,{bold:true,color:"#6d28d9",size:15});
 textAt("Release: "+m.amplitude+"°",26,76,{bold:true,color:"#6d28d9"});textAt("Equilibrium",320,342,{align:"center",size:15});
 rounded(23,282,145,49,10,"#fff","#e4d4f7");textAt("g = 9.8 m/s²",35,305,{bold:true,color:"#59329e",size:15});
}
function drawWave(m,t){
 const L=44,R=596,width=R-L,phase=2*Math.PI*(m.frequency/250)*t;
 const k=2*Math.PI/m.wavelength,xmap=x=>L+width*x/4,amp=m.amplitude/5;
 rounded(L,31,width,100,12,"#eee4ff","#dbcaef");textAt("Air particles",L+12,47,{bold:true,color:"#6331b4",size:14});
 for(let row=0;row<3;row++)for(let i=1;i<=45;i++){const x=i*4/46,displacement=.10*m.wavelength*amp*Math.cos(k*x-phase);circle(xmap(x+displacement),76+row*17,3.2,row===1?"#7c3aed":"#a78bfa")}
 const mid=230;line([[L,mid],[R,mid]],"#b59bdc",1.5,[5,5]);line([[L,152],[L,307]],"#b59bdc",1.5);
 textAt("Relative pressure",L,144,{bold:true,color:"#6331b4",size:14});
 ctx.save();ctx.beginPath();for(let i=0;i<=400;i++){const x=4*i/400,y=mid-60*amp*Math.sin(k*x-phase);if(i===0)ctx.moveTo(xmap(x),y);else ctx.lineTo(xmap(x),y)}ctx.lineTo(R,mid);ctx.lineTo(L,mid);ctx.closePath();ctx.fillStyle="#a78bfa29";ctx.fill();ctx.restore();
 const pts=[];for(let i=0;i<=400;i++){const x=4*i/400;pts.push([xmap(x),mid-60*amp*Math.sin(k*x-phase)])}line(pts,"#6d28d9",4);
 for(let x=0;x<=4;x++){const px=xmap(x);line([[px,309],[px,316]],"#a78bfa",1.3);textAt(x+" m",px,333,{align:"center",size:13})}
 line([[459,48],[575,48]],"#7c3aed",2.2);arrow([459,48],[575,48],"#7c3aed");
}
function drawCircuit(m,t){
 const left=129,right=505,top=82,bottom=282,gapT=151,gapB=220;
 const pts=[[left,gapT],[left,top],[253,top],[264,top-15],[280,top+15],[296,top-15],[312,top+15],[328,top-15],[344,top+15],[360,top],[right,top],[right,bottom],[left,bottom],[left,gapB]];
 line(pts,"#c6acf4",12);line(pts,"#7139cb",4);
 rounded(234,45,144,73,13,"#d9c3ff66","#c9a8f6");
 // Redraw the zigzag resistor on top of the translucent load body.
 line(pts.slice(2,10),"#5b21b6",4.5);
 textAt("Resistor",306,23,{align:"center",bold:true,color:"#5b21b6"});textAt(m.resistance+" Ω",306,129,{align:"center",bold:true,color:"#5b21b6"});
 // Battery: longer plate on the positive terminal.
 line([[left-24,gapT],[left+24,gapT]],"#5b21b6",6);line([[left-13,gapB],[left+13,gapB]],"#5b21b6",6);
 textAt("+",left+34,gapT,{bold:true,color:"#6d28d9",size:22});textAt("−",left+33,gapB,{bold:true,color:"#6d28d9",size:22});
 textAt(m.voltage+" V",left-35,185,{align:"right",bold:true,color:"#5b21b6",size:19});
 textAt("Battery",left,252,{align:"center",size:14});
 const segments=[];let total=0;for(let i=1;i<pts.length;i++){const prev=pts[i-1],next=pts[i],length=Math.hypot(next[0]-prev[0],next[1]-prev[1]);segments.push({prev,next,length,start:total});total+=length}
 const at=(d)=>{const seg=segments.find(x=>d<=x.start+x.length)||segments[segments.length-1];return lerp(seg.prev,seg.next,(d-seg.start)/seg.length)};
 const flowSpeed=28+Math.min(6,m.current)*45;
 for(let i=0;i<15;i++){const p=at((t*flowSpeed+i*total/15)%total);circle(p[0],p[1],5,"#f4eaff","#7c3aed",1.2)}
 arrow([left,top],[253,top],"#fff");arrow([right,top],[right,bottom],"#fff");arrow([right,bottom],[left,bottom],"#fff");
 rounded(277,178,131,54,12,"#fff","#e2d0fa");textAt("Conventional current",342,194,{align:"center",size:12,color:"#6d28d9"});textAt(fmt(m.current,2)+" A →",342,215,{align:"center",bold:true,color:"#4c1d95",size:20});
 }
function draw(){if(!ctx||!model)return;ctx.clearRect(0,0,w,h);if(experiment==="optics")drawOptics(model,elapsed);else if(experiment==="pendulum")drawPendulum(model,elapsed);else if(experiment==="wave")drawWave(model,elapsed);else drawCircuit(model,elapsed)}
function tick(now){frame=0;if(paused||!visible||d.hidden){last=0;return}if(last)elapsed+=Math.min(.05,(now-last)/1000);last=now;draw();schedule()}
function schedule(){if(!frame&&!paused&&visible&&!d.hidden)frame=root.requestAnimationFrame(tick)}
function setPaused(value){paused=value;last=0;motion.setAttribute("aria-pressed",String(paused));motion.setAttribute("aria-label",paused?"Play physics animations":"Pause physics animations");motion.querySelector("span").textContent=paused?"Play":"Pause";hero.classList.toggle("motion-paused",paused);if(paused&&frame){root.cancelAnimationFrame(frame);frame=0}draw();schedule()}
motion.addEventListener("click",()=>setPaused(!paused));reduce.addEventListener?.("change",e=>setPaused(e.matches));
if("IntersectionObserver" in root)new root.IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;if(!visible&&frame){root.cancelAnimationFrame(frame);frame=0}schedule()},{threshold:.01}).observe(canvas);
d.addEventListener("visibilitychange",()=>{last=0;if(d.hidden&&frame){root.cancelAnimationFrame(frame);frame=0}schedule()});
q("[data-experiment]").forEach(x=>x.addEventListener("click",()=>setExperiment(x.dataset.experiment)));a.addEventListener("input",render);b.addEventListener("input",render);
setExperiment("optics");setPaused(paused);
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
})(typeof window!=="undefined"?window:null);
