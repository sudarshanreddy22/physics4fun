/* Original, deterministic practice and revision helpers. No profile data leaves device. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FNextCore=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const topics=[
 {id:'speed',name:'Speed & distance',grade:6,formula:'v = d / t',unit:'m/s',fact:'Speed measures distance travelled per unit time.'},
 {id:'powers',name:'Exponents & powers',grade:6,formula:'aᵐ × aⁿ = aᵐ⁺ⁿ',unit:'',fact:'For the same base, add exponents when multiplying.'},
 {id:'area',name:'Perimeter & area',grade:6,formula:'A = l × b',unit:'m²',fact:'Area measures the surface enclosed by a plane figure.'},
 {id:'acc',name:'Acceleration',grade:8,formula:'a = (v − u) / t',unit:'m/s²',fact:'Acceleration is the rate of change of velocity.'},
 {id:'vector',name:'Perpendicular vectors',grade:9,formula:'R = √(A² + B²)',unit:'N',fact:'Perpendicular vectors combine using the Pythagorean theorem.'},
 {id:'wave',name:'Waves',grade:9,formula:'v = fλ',unit:'m/s',fact:'Wave speed is frequency multiplied by wavelength.'},
 {id:'ohm',name:'Electricity',grade:10,formula:'V = IR',unit:'V',fact:'For an ohmic resistor at constant temperature, voltage is proportional to current.'},
 {id:'energy',name:'Kinetic energy',grade:9,formula:'KE = ½mv²',unit:'J',fact:'Kinetic energy increases with the square of speed.'},
];
const find=id=>topics.find(t=>t.id===id)||topics[0];
const day=(time=Date.now())=>new Date(time+19800000).toISOString().slice(0,10);
function seed(value){let a=2166136261;for(const c of String(value))a=Math.imul(a^c.charCodeAt(0),16777619);return a>>>0}
function question(id,n=Date.now()){
 const t=find(id),a=2+seed(n)%8,b=2+seed(n+'b')%5;
 const q={
 speed:[`A cyclist covers ${a*b} m in ${b} s. Find the average speed.`,a,`${a*b} ÷ ${b} = ${a}`],
 powers:[`Evaluate ${a} raised to the power ${b}.`,a**b,Array(b).fill(a).join(' × ')],
 area:[`Find the area of a rectangle of length ${a} m and width ${b} m.`,a*b,`${a} × ${b} = ${a*b}`],
 acc:[`Velocity changes from ${a} m/s to ${a+b*3} m/s in 3 s. Find acceleration.`,b,`(${a+b*3} − ${a}) ÷ 3 = ${b}`],
 vector:[`Two perpendicular forces are ${3*a} N and ${4*a} N. Find their resultant magnitude.`,5*a,`√(${3*a}² + ${4*a}²) = ${5*a}`],
 wave:[`A wave has frequency ${a} Hz and wavelength ${b} m. Find its speed.`,a*b,`${a} × ${b} = ${a*b}`],
 ohm:[`A resistor of ${b} Ω carries ${a} A. Find the potential difference.`,a*b,`${a} × ${b} = ${a*b}`],
 energy:[`Find the kinetic energy of a ${2*a} kg object moving at ${b} m/s.`,a*b*b,`½ × ${2*a} × ${b}² = ${a*b*b}`]
 }[t.id];
 return {id:t.id,prompt:q[0],value:q[1],solution:t.formula+'; '+q[2],unit:t.unit};
}
function mastery(records){
 const groups=new Map();
 for(const r of records||[]){
  const score=Number(r.score),total=Number(r.total);
  if(!Number.isFinite(score)||!Number.isFinite(total)||total<=0||score<0||score>total)continue;
  const name=String(r.chapter||r.name||'Unclassified'),key=[r.board||'',r.grade||'',name].join('|');
  const g=groups.get(key)||{name,board:r.board||'',grade:r.grade||'',score:0,total:0,attempts:0};g.score+=score;g.total+=total;g.attempts++;groups.set(key,g);
 }
 return [...groups.values()].map(g=>({...g,percent:Math.round(100*g.score/g.total)})).sort((a,b)=>a.percent-b.percent||a.name.localeCompare(b.name));
}
function recommended(records,grade){
 const available=topics.filter(t=>t.grade<=Math.max(6,Number(grade)||6));
 const weakest=mastery(records)[0]?.name.toLowerCase()||'';
 const aliases={speed:/speed|kinematic|motion/,powers:/exponent|power/,area:/area|perimeter/,acc:/acceleration|straight line/,vector:/vector|plane/,wave:/wave|sound/,ohm:/electric|ohm/,energy:/energy|work/};
 return [...available].sort((a,b)=>Number(aliases[b.id].test(weakest))-Number(aliases[a.id].test(weakest)));
}
function schedule(previous,known,time=Date.now()){const repeat=known?Math.min(6,(previous?.repeat||0)+1):0;return {repeat,due:day(time+(known?[0,1,3,7,14,30,60][repeat]:1)*86400000)}}
function daily(grade,date=day()){const available=recommended([],grade);return question(available[seed(date)%available.length].id,date)}
return {topics,find,day,seed,question,mastery,recommended,schedule,daily};
});
