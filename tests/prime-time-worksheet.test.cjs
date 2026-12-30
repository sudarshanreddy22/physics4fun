const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'boards/iit-foundation/grade6/prime-time');
test('Prime Time is available in Grade 6 CBSE and IIT Foundation; the IIT worksheet remains unchanged', () => {
  const html = fs.readFileSync(path.join(root, 'learning-interface.html'), 'utf8');
  const block = html.match(/<div class="chapter-list" id="iit-f-g6">([\s\S]*?)<\/div>\s*\n\s*<div class="grade-row"/);
  assert.ok(block && block[1].includes("selectChapter('Prime Time','6','🔢',this,false,'prime-time')"));
  assert.equal((html.match(/selectChapter\('Prime Time'/g) || []).length, 2);
  const cbse=html.match(/<div class="chapter-list" id="cbse-g6">([\s\S]*?)<\/div>\s*\n\s*<div class="grade-row"/);
  assert.ok(cbse && cbse[1].includes("selectChapter('Prime Time','6','🔢',this,false,'prime-time')"));
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'others.js'), 'utf8'), context);
  const worksheets = context.window.iitOthersData.worksheets;
  assert.equal(worksheets.length, 1);
  assert.equal(worksheets[0].name, 'WS-1');
  const questions = worksheets[0].questions;
  assert.equal(questions.length, 87);
  const expected = 'BCCBBCADCCBDCBBBCDBBBBBABCCCCBBCBBDCADCCACBBABCBCBCACAABABCDCBCCBBBDBBCBCBCCBCCBCCCBBCB';
  assert.equal(questions.map(q => q.answer).join(''), expected);
  questions.forEach((q, i) => {
    assert.equal(q.no, i + 1);
    assert.equal(q.marks, 1);
    assert.equal(Object.keys(q.options).join(''), 'ABCD');
    assert.ok(q.question && q.options[q.answer] && q.explanation.includes('Option ' + q.answer + ':'));
    if (i >= 75) {
      assert.ok(q.image && fs.existsSync(path.join(root, q.image.slice(1))));
      assert.match(fs.readFileSync(path.join(root, q.image.slice(1)), 'utf8'), /<svg[\s\S]*<\/svg>/);
    }
  });
  assert.ok(questions[24].question.includes('smallest'));
  assert.equal(questions[59].options.D, 'No such grid exists');
});
