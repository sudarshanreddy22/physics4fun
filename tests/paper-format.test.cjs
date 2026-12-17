const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const cx=vm.createContext({TextEncoder,Blob,File,Uint8Array,DataView});
for(const name of ['paper-math.js','paper-draft.js','paper-export.js'])vm.runInContext(read(name),cx);
const math=cx.P4FPaperMath,draft=cx.P4FPaperDraft,exporter=cx.P4FPaperExport;
test('section labels keep canonical alphabetic order and render Roman numerals',()=>{
 assert.equal(math.sectionLabel('A','roman'),'I');assert.equal(math.sectionLabel('D','roman'),'IV');assert.equal(math.sectionLabel('G','roman'),'VII');assert.equal(math.sectionLabel('B','letters'),'B');
});
test('subpart relabeling is bidirectional and never modifies LaTeX',()=>{
 const source='Question\n(a) Find $x^2$\n$$\n(b) \\sqrt{4}\n$$\n(b) Find $y_1$\n(c) Explain';
 const roman=math.subpartLabels(source,'roman');
 assert.match(roman,/\(i\) Find \$x\^2\$/);assert.match(roman,/\(ii\) Find \$y_1\$/);
 assert.match(roman,/\$\$\n\(b\) \\sqrt\{4\}\n\$\$/);
 assert.equal(math.subpartLabels(roman,'letters'),source);assert.equal(math.hasSubparts(source,3),true);assert.equal(math.hasSubparts(source,2),false);
});
test('generation validates subquestions and applies chosen numbering',()=>{
 const slot={type:'Long answer',marks:4,subparts:2,section:'B',sectionName:'Numerical'};
 const data={question:'(a) Find speed.\n(b) Find acceleration.',answer:'(a) $2$\n(b) $3$',solution:'(a) $2=2$\n(b) $3=3$',chapter:'Motion'};
 const rows=draft.prepare([slot],[data],{subpartStyle:'roman'});
 assert.match(rows[0].question,/^\(i\)/);assert.match(rows[0].answer,/\(ii\)/);
 assert.throws(()=>draft.prepare([slot],[{...data,question:'(a) Only one part'}],{}),/incomplete subquestions/);
});
test('exports preserve Roman section and subquestion labels with original math',()=>{
 const rows=[{type:'Long answer',marks:4,subparts:2,section:'B',sectionName:'Numerical',question:'(a) $x^2$\n(b) $y^2$',answer:'(a) $4$\n(b) $9$',solution:'(a) $x=2$\n(b) $y=3$'}];
 const blocks=exporter.blocks({board:'CBSE',exam:'Periodic Assessment-1',sectionStyle:'roman',subpartStyle:'roman'},rows,'both');
 assert.match(blocks.find(x=>x.kind==='section').text,/Section II/);assert.match(blocks.find(x=>x.kind==='question').text,/\(i\) \$x\^2\$\n\(ii\) \$y\^2\$/);
 assert.match(blocks.find(x=>x.kind==='answer').text,/\(ii\) \$9\$/);
});
test('30 question resumable plan uses six free-tier batches with 29 previous items for regeneration',async()=>{
 const plan=Array.from({length:30},()=>({type:'MCQ',marks:1,subparts:1}));
 let count=0,calls=0;
 const result=await draft.continueJob({plan,f:{topics:'Vectors'},offset:0},[],async(batch,exclude)=>{
  calls++;assert.equal(batch.length,5);assert.equal(exclude.length,count);
  return batch.map(()=>({question:'Unique '+(++count)+'\n(A) first\n(B) second\n(C) third\n(D) fourth',answer:'(A)',solution:'Explanation'}));
 },()=>{},()=>{});
 assert.equal(result.length,30);assert.equal(calls,6);
});
test('form exposes class, exam presets, radio choices, section stepper and 30-question selection',()=>{
 const src=read('paper-studio.js');
 assert.match(src,/<select name="grade" required>/);
 assert.match(src,/name="board" data-board="CBSE" value="CBSE" checked/);
 assert.match(src,/name="level" value="Mixed" checked/);
 assert.match(src,/const LIMIT=30/);
 assert.match(src,/iitObjective=\{count:20/);
 assert.match(src,/Summative Assessment-1/);assert.match(src,/Periodic Assessment-1/);
 assert.match(src,/Weekend Test/);assert.match(src,/JEE Mains/);assert.match(src,/Add own name/);
 assert.match(src,/id="ps-section-minus"/);assert.match(src,/id="ps-section-plus"/);
 assert.match(src,/name="sectionStyle" value="roman"/);assert.match(src,/name="subpartStyle" value="roman"/);
 assert.match(src,/Save to Drive/);assert.match(src,/Share to WhatsApp/);assert.match(src,/Download PDF/);assert.match(src,/Download Word DOCX/);
});

test('custom filename applies to all exports and keeps solutions separate',()=>{
 assert.equal(exporter.filename({fileName:'Vectors Test.pdf'},'paper','docx'),'Vectors-Test.docx');
 assert.equal(exporter.filename({fileName:'Vectors Test'},'solutions','pdf'),'Vectors-Test-Solutions.pdf');
 assert.equal(exporter.filename({fileName:'Vectors/Test'},'both','pdf'),'Vectors-Test-Paper-and-Solutions.pdf');
});
