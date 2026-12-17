const test=require('node:test'),assert=require('node:assert/strict');
require('../paper-math.js');require('../paper-attachments.js');require('../paper-export.js');
const math=global.P4FPaperMath,refs=global.P4FReferences;
test('options remain canonical with responsive layout and same-length numeric labels',()=>{
 const text=math.questionText('Find $x$. (A) $1$ (B) $2$ (C) $3$ (D) $4$','MCQ');
 const p=math.optionParts(text,'MCQ');assert.equal(p.columns,4);assert.equal(p.options.length,4);
 assert.equal(text.slice(p.options[0].start,p.options[0].start+p.options[0].text.length),p.options[0].text);
 assert.equal(math.optionLabels('(A) $A$ and Option B','numbers'),'(1) $A$ and Option 2');
 assert.equal(math.formattedQuestion(text,'MCQ','numbers'),'Find $x$.\n(1) $1$    (2) $2$    (3) $3$    (4) $4$');
});
test('long MCQ choices have one column',()=>{
 const question=['Question?',...['A','B','C','D'].map(x=>'('+x+') '+('Long mathematical statement '.repeat(4)))].join('\n');
 assert.equal(math.optionParts(question,'MCQ').columns,1);
});
test('references preserve text and inline binary, reject oversized or unsupported files',async()=>{
 const a=await refs.read(new File(['vectors'], 'notes.txt'));
 const b=await refs.read(new File(['%PDF'], 'paper.pdf'));
 assert.equal(a.text,'vectors');assert.equal(b.mimeType,'application/pdf');
 assert.equal(refs.payload([a,b],'notes').references.length,1);
 await assert.rejects(refs.read(new File(['x'],'legacy.doc')),/unsupported/);
 assert.throws(()=>refs.payload(Array(7).fill(a)),/up to 6/);
});
test('export follows numeric MCQ labels in question and answer',()=>{
 const q={type:'MCQ',section:'A',sectionName:'MCQs',marks:1,question:'Find $x$.\n(A) $1$\n(B) $2$\n(C) $3$\n(D) $4$',answer:'(B)',solution:'Option B'};
 const blocks=P4FPaperExport.blocks({optionStyle:'numbers',board:'IIT Foundation'},[q],'solutions');
 assert.match(blocks.find(b=>b.kind==='question').text,/\(2\) \$2\$/);
 assert.equal(blocks.find(b=>b.kind==='answer').text,'Answer: (2)');
});
