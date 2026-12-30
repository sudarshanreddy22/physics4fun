const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'boards/cbse/grade6/prime-time');
test('Prime Time is available only in Grade 6 CBSE; all worksheet questions are Objective MCQs', () => {
  const html = fs.readFileSync(path.join(root, 'learning-interface.html'), 'utf8');
  const block = html.match(/<div class="chapter-list" id="iit-f-g6">([\s\S]*?)<\/div>\s*\n\s*<div class="grade-row"/);
  assert.ok(block && !block[1].includes("selectChapter('Prime Time','6','🔢',this,false,'prime-time')"));
  assert.equal((html.match(/selectChapter\('Prime Time'/g) || []).length, 1);
  const cbse=html.match(/<div class="chapter-list" id="cbse-g6">([\s\S]*?)<\/div>\s*\n\s*<div class="grade-row"/);
  assert.ok(cbse && cbse[1].includes("selectChapter('Prime Time','6','🔢',this,false,'prime-time')"));
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'objective.js'), 'utf8'), context);
  const questions = context.window.objectiveData;
  assert.equal(questions.length, 87);
  const expected = 'BCCBBCADCCBDCBBBCDBBBBBABCCCCBBCBBDCADCCACBBABCBCBCACAABABCDCBCCBBBDBBCBCBCCBCCBCCCBBCB';
  assert.equal(questions.map(q => 'ABCD'[q.answer]).join(''), expected);
  questions.forEach((q, i) => {
    assert.equal(q.no, i + 1);
    assert.equal(q.marks, 1);
    assert.equal(q.options.length, 4);
    assert.equal(q.type, 'mcq');
    assert.ok(q.question && q.options[q.answer] && q.explanation.includes('Option ' + 'ABCD'[q.answer] + ':'));
    if (i >= 75) {
      assert.ok(q.image && fs.existsSync(path.join(root, q.image.slice(1))));
      assert.match(fs.readFileSync(path.join(root, q.image.slice(1)), 'utf8'), /<svg[\s\S]*<\/svg>/);
    }
  });
  assert.ok(questions[24].question.includes('smallest'));
  assert.equal(questions[59].options[3], 'No such grid exists');
});

test('CBSE Objective renderer keeps images, numeric answers and simulation controls', () => {
  const context = {window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(dir,'objective.js'),'utf8'),context);
  const data=context.window.objectiveData;
  const engine=fs.readFileSync(path.join(root,'learning-engine.js'),'utf8');
  const renderer=engine.slice(engine.indexOf('function renderObjective(data, wrap)'),engine.indexOf('function filterObjSection('));
  const lab=require(path.join(root,'boards/iit-foundation/grade6/prime-time/prime-time-lab.js'));
  const wrap={innerHTML:''};
  const sandbox={window:{P4FPrimeTimeLab:lab},isIITFoundation:()=>false,isCisceObjGrade:()=>true,mathify:s=>s,objPaletteHTML:()=>'',objNavHTML:()=>'',applyOptionsLayout(){},document:{querySelectorAll:()=>[]},applyObjViewMode(){}};
  vm.runInNewContext(renderer,sandbox);
  sandbox.renderObjective(data,wrap);
  assert.equal((wrap.innerHTML.match(/data-qtype="mcq"/g)||[]).length,87);
  assert.equal((wrap.innerHTML.match(/class="mcq-question-image"/g)||[]).length,12);
  assert.equal((wrap.innerHTML.match(/data-prime-lab="/g)||[]).length,40);
  assert.match(wrap.innerHTML,/data-answer="1"/);
  assert.match(wrap.innerHTML,/Why LCM only\?/);
  assert.match(wrap.innerHTML,/Why HCF only\?/);
});
