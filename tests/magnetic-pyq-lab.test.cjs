const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const window={};
const ctx=vm.createContext({window});
vm.runInContext(fs.readFileSync(path.join(root,'boards/cbse/grade10/magnetic-effects/pyqs.js'),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(root,'magnetic-pyq-lab.js'),'utf8'),ctx);
const questions=window.pyqsData.mcq,lab=window.P4FMagneticPYQLab;
assert.equal(questions.length,35);
assert.equal(questions.filter(q=>q.magneticSolution&&q.explanation).length,35);
assert.equal(questions.filter(q=>q.magneticLab).length,12);
assert.equal(questions.flatMap((q,i)=>q.magneticLab?[i+1]:[]).join(','),'1,3,4,8,14,16,18,19,20,23,26,27');
for(const q of questions){
  assert.ok(q.options[q.answer]);
  if(q.acceptedAnswers)for(const key of q.acceptedAnswers)assert.ok(q.options[key]);
}
assert.equal(questions[10].answer,'A');
assert.equal(questions[15].answer,'A');
assert.equal(questions[23].answer,'D');
assert.match(questions[23].question,/direction of force/);
assert.equal(questions[3].acceptedAnswers.join(','),'B,D');
assert.equal(questions[4].acceptedAnswers.join(','),'A,C');
assert.equal(questions[11].acceptedAnswers.join(','),'B,C');
const expected={pair:[[0,0,-1],[0,0,-1]],alphaOut:[[0,0,1]],alphaDown:[[0,0,1]],positron:[[0,0,-1]],electronCompass:[[0,-1,0]],neutron:[[0,0,0],[0,0,-1]]};
for(const [key,variant] of Object.entries(lab.PARTICLES)){
  variant.items.forEach((p,i)=>assert.equal(Array.from(lab.particleForce(p.v,variant.field,p.q)).join(','),expected[key][i].join(',')));
}
const base={energized:true,currentHigh:true,many:true,core:false,wide:false,reverse:false};
assert.equal(lab.solenoidStrength({...base,energized:false}),0);
assert.equal(lab.solenoidStrength({...base,reverse:true}),lab.solenoidStrength(base));
assert.equal(lab.solenoidStrength({...base,wide:true}),lab.solenoidStrength(base));
assert.ok(lab.solenoidStrength({...base,core:true})>lab.solenoidStrength(base));
assert.ok(lab.solenoidStrength({...base,many:false})<lab.solenoidStrength(base));
assert.ok(lab.solenoidStrength({...base,currentHigh:false})<lab.solenoidStrength(base));
assert.equal(lab.solenoidPoles(base).right,'North');
assert.equal(lab.solenoidPoles({...base,reverse:true}).left,'North');
assert.equal(lab.solenoidPoles({...base,energized:false}).right,'');
console.log('35 solution records, selective labs, particle force directions and qualitative solenoid state checks passed.');
const graded={energized:true,turnLevel:1,currentLevel:1,core:false};
assert.ok(lab.solenoidStrength({...graded,currentLevel:2})>lab.solenoidStrength(graded));
assert.ok(lab.solenoidStrength({...graded,turnLevel:2})>lab.solenoidStrength(graded));
assert.ok(lab.solenoidStrength({...graded,core:true})>lab.solenoidStrength(graded));
