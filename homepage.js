/* Public, guest-safe homepage interactions. No account or database reads. */
(function(root){
"use strict";
const curriculum={"cbse":{"6":["Exploring Magnets","Measurement of Length and Motion","Perimeter and Area","Fractions","Temperature and its Measurement"],"7":["The Ever-Evolving World of Science","Electricity - Circuits and their Components","Heat Transfer in Nature"],"8":["Exploring the Investigative World of Science","Electricity: Magnetic and Heating Effects","Exploring Forces"],"9":["Describing Motion Around Us","How Forces Affect Motion","Work, Energy and Simple Machines","Sound Waves - Characteristics and Applications"],"10":["Light – Reflection & Refraction","Human Eye & Colourful World","Electricity","Magnetic Effects of Current"],"11":["Physical World","Units and Measurements","Motion in a Straight Line","Motion in a Plane","Laws of Motion","Work, Energy and Power","Gravitation","Mech. Properties of Solids","Mech. Properties of Fluids","Thermal Properties of Matter","Thermodynamics","Kinetic Theory","Oscillations","Waves"],"12":["Electric Charges and Fields","Electrostatic Potential & Capacitance","Current Electricity","Moving Charges & Magnetism","Magnetism and Matter","Electromagnetic Induction","Alternating Current","Electromagnetic Waves","Ray Optics & Optical Instruments","Wave Optics","Dual Nature of Radiation & Matter","Atoms","Nuclei","Semiconductor Electronics"]},"iit-foundation":{"6":["Kinematics","Exponents and Powers","Prime Time","Physical Quantities & Measurement","Motion","Force & Simple Machines"],"7":["Heat and Temperature","Motion and Speed","Electric Current & Circuits"],"8":["Units and Dimensions"],"9":["Calculus","Motion in a Straightline","Laws of Motion","Gravitation","Motion in a Plane"],"10":["Electric Charges and Fields","Current Electricity","Moving Charges and Magnetism"]}};
const G=9.8,SOUND_SPEED=340;
function projectile(angle,speed){const radians=angle*Math.PI/180;const vx=speed*Math.cos(radians),vy=speed*Math.sin(radians);const time=2*vy/G;return {vx,vy,time,range:vx*time,height:vy*vy/(2*G)}}
function wave(frequency,amplitude){return {wavelength:SOUND_SPEED/frequency,period:1000/frequency,amplitude}}
const challenges=[
 {q:"Which of these is the smallest prime number?",a:["0","1","2","3"],correct:2,why:"2 is the smallest prime and the only even prime. Its only positive factors are 1 and 2."},
 {q:"A body travels 60 m in 5 s. What is its average speed?",a:["12 m/s","5 m/s","30 m/s","300 m/s"],correct:0,why:"Average speed = distance ÷ time = 60 ÷ 5 = 12 m/s."},
 {q:"Which expression equals 2⁶?",a:["16","32","64","128"],correct:2,why:"2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64."},
 {q:"What is the SI unit of force?",a:["Joule","Watt","Pascal","Newton"],correct:3,why:"Force is measured in newtons (N), where 1 N = 1 kg·m/s²."},
 {q:"If a wave has frequency 5 Hz and wavelength 2 m, what is its speed?",a:["2.5 m/s","10 m/s","7 m/s","3 m/s"],correct:1,why:"Wave speed = frequency × wavelength = 5 × 2 = 10 m/s."},
 {q:"Which pair of numbers is co-prime?",a:["8 and 12","9 and 15","14 and 21","8 and 15"],correct:3,why:"8 and 15 share no positive common factor other than 1."},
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
if(typeof module!=="undefined"&&module.exports){module.exports={projectile,wave,dayKey,curriculum,challenges};return}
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
// Physics lab. Fixed, labelled axes allow direct comparisons. The sound graph is a spatial snapshot.
const canvas=$("homeLabCanvas"),ctx=canvas.getContext("2d"),a=$("homeLabA"),b=$("homeLabB");let experiment="projectile";
const settings={projectile:[45,20],wave:[250,3]};
function slider(el,min,max,step,value){Object.assign(el,{min,max,step,value})}
function setExperiment(which){experiment=which;q("[data-experiment]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.experiment===which)));const v=settings[which];if(which==="projectile"){slider(a,15,75,5,v[0]);slider(b,5,30,1,v[1]);$("homeLabALabel").textContent="Launch angle";$("homeLabBLabel").textContent="Initial speed";$("homeMetricALabel").textContent="Horizontal range";$("homeMetricBLabel").textContent="Maximum height";$("homeGraphTag").textContent="Ideal trajectory";$("homeLabHint").textContent="Change the controls to see the path. Assumes no air resistance and level ground."}else{slider(a,100,500,25,v[0]);slider(b,1,5,1,v[1]);$("homeLabALabel").textContent="Frequency";$("homeLabBLabel").textContent="Relative amplitude";$("homeMetricALabel").textContent="Wavelength";$("homeMetricBLabel").textContent="Period";$("homeGraphTag").textContent="Spatial snapshot";$("homeLabHint").textContent="Sound speed assumed 340 m/s. Higher frequency means shorter wavelength; amplitude is relative."}render()}
function draw(model){if(!ctx)return;const w=640,h=300,L=52,R=19,T=31,B=42,plotW=w-L-R,plotH=h-T-B;
const isP=experiment==="projectile";const xmax=isP?100:4,ymin=isP?0:-5,ymax=isP?50:5;
const px=x=>L+(x/xmax)*plotW,py=y=>T+(ymax-y)/(ymax-ymin)*plotH;
ctx.clearRect(0,0,w,h);ctx.font="16px system-ui";ctx.lineWidth=1;ctx.strokeStyle="#ddd0f2";ctx.fillStyle="#66577d";
for(let x=0;x<=xmax+.0001;x+=isP?20:1){const X=px(x);ctx.beginPath();ctx.moveTo(X,T);ctx.lineTo(X,h-B);ctx.stroke();ctx.fillText(x+"",X-7,h-B+22)}
for(let y=ymin;y<=ymax+.001;y+=isP?10:2.5){const Y=py(y);ctx.beginPath();ctx.moveTo(L,Y);ctx.lineTo(w-R,Y);ctx.stroke();ctx.textAlign="right";ctx.fillText(y+"",L-8,Y+5)}
ctx.textAlign="left";ctx.font="15px system-ui";ctx.fillText(isP?"Height (m)":"Relative displacement",L,T-10);ctx.textAlign="right";ctx.fillText("Distance (m)",w-R,h-4);ctx.textAlign="left";
ctx.strokeStyle="#9074c8";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,h-B);ctx.moveTo(L,py(0));ctx.lineTo(w-R,py(0));ctx.stroke();
ctx.strokeStyle="#6d28d9";ctx.lineWidth=4;ctx.lineJoin="round";ctx.lineCap="round";ctx.beginPath();
if(isP){for(let i=0;i<=100;i++){const t=model.time*i/100,x=model.vx*t,y=Math.max(0,model.vy*t-G*t*t/2);if(i===0)ctx.moveTo(px(x),py(y));else ctx.lineTo(px(x),py(y))}ctx.stroke();ctx.setLineDash([5,5]);ctx.strokeStyle="#a78bfa";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px(model.range/2),py(0));ctx.lineTo(px(model.range/2),py(model.height));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#6d28d9";ctx.beginPath();ctx.arc(px(model.range/2),py(model.height),6,0,2*Math.PI);ctx.fill();ctx.beginPath();ctx.arc(px(model.range),py(0),5,0,2*Math.PI);ctx.fill()}else{for(let i=0;i<=320;i++){const x=xmax*i/320,y=model.amplitude*Math.sin(2*Math.PI*x/model.wavelength);if(i===0)ctx.moveTo(px(x),py(y));else ctx.lineTo(px(x),py(y))}ctx.stroke()}
}
function render(){const va=Number(a.value),vb=Number(b.value);settings[experiment]=[va,vb];let model;if(experiment==="projectile"){model=projectile(va,vb);$("homeLabAValue").textContent=va+"°";$("homeLabBValue").textContent=vb+" m/s";$("homeMetricA").textContent=model.range.toFixed(1)+" m";$("homeMetricB").textContent=model.height.toFixed(1)+" m";canvas.setAttribute("aria-label","Projectile trajectory: range "+model.range.toFixed(1)+" metres, maximum height "+model.height.toFixed(1)+" metres")}else{model=wave(va,vb);$("homeLabAValue").textContent=va+" Hz";$("homeLabBValue").textContent=vb+" / 5";$("homeMetricA").textContent=model.wavelength.toFixed(2)+" m";$("homeMetricB").textContent=model.period.toFixed(1)+" ms";canvas.setAttribute("aria-label","Sound wave: wavelength "+model.wavelength.toFixed(2)+" metres, period "+model.period.toFixed(1)+" milliseconds")}draw(model)}
q("[data-experiment]").forEach(x=>x.addEventListener("click",()=>setExperiment(x.dataset.experiment)));a.addEventListener("input",render);b.addEventListener("input",render);setExperiment("projectile");
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",init);else init();
})(typeof window!=="undefined"?window:null);
