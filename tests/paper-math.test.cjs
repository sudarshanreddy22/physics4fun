const test=require('node:test'),assert=require('node:assert/strict');
require('../paper-math.js');require('../paper-export.js');
const M=globalThis.P4FPaperMath,E=globalThis.P4FPaperExport;
const markup=s=>M.segments(s).filter(p=>p.math).map(p=>M.mathml(p.math)).join('');
test('common physics notation and delimiter styles',()=>{
  const q=String.raw`$\sqrt{10}$, $60^\circ$, $\vec{A}=\hat{i}$, \(R_x=\frac{3}{2}\), \[\theta=\pi\] and $$v^2=u^2+2as$$`;
  const m=markup(q);
  for(const tag of ['msqrt','msup','mover','msub','mfrac'])assert.match(m,new RegExp('<'+tag+'[ >]'));
  assert.match(m,/θ/);assert.match(m,/π/);assert.match(m,/°/);assert.doesNotMatch(m,/\\(?:sqrt|frac|vec|hat|circ)/);
  assert.equal(M.segments(q).filter(p=>p.display).length,2);
});
test('recover older bare TeX and preserve ordinary prose',()=>{
  const q=String.raw`The angle is 60^\circ and force is \sqrt{10} N, with F_1 and \vec{B}.`;
  assert.match(markup(q),/<msup>/);assert.match(markup(q),/<msqrt>/);assert.match(markup(q),/<msub>/);assert.match(markup(q),/<mover/);
  assert.equal(M.segments('Choose the right option.')[0].text,'Choose the right option.');
});
test('aligned display equations and nesting',()=>{
  const tex=String.raw`\begin{aligned}v&=\sqrt{\frac{x^2}{y_1}}\\a&=\frac{F}{m}\end{aligned}`;
  const tree=M.parse(tex),ml=M.mathml(tree),om=M.omml(tree);
  assert.equal((ml.match(/<mtr>/g)||[]).length,2);
  assert.match(ml,/<msqrt><mrow><mfrac>/);
  assert.match(om,/<m:eqArr>/);assert.match(om,/<m:sSup>/);assert.match(om,/<m:sSub>/);
});
test('math markup safely escapes model-supplied text',()=>{
  const m=markup(String.raw`$\text{<img src=x onerror=alert(1)>}$`);
  assert.doesNotMatch(m,/<img/);assert.match(m,/&lt;img/);
});
test('preview renders math and keeps prose as text nodes',()=>{
  const doc={createTextNode:text=>({text}),createElement:()=>({})};
  const el={ownerDocument:doc,children:[],replaceChildren(){this.children=[]},append(x){this.children.push(x)}};
  M.render(el,String.raw`Answer: $\frac{1}{2}$ <b>not HTML</b>`);
  assert.equal(el.children[0].text,'Answer: ');
  assert.match(el.children[1].innerHTML,/<mfrac>/);
  assert.equal(el.children[2].text,' <b>not HTML</b>');
  M.render(el,String.raw`$x^2$`);assert.equal(el.children.length,1);
});
test('DOCX carries editable native math and subtopic in paper/solutions',async()=>{
  const f={board:'IIT Foundation',grade:9,topics:'Motion in a Plane',subtopic:'Vectors'};
  const rows=[{type:'MCQ',marks:1,question:String.raw`$\vec{A}$`,answer:String.raw`$\frac{1}{2}$`,solution:String.raw`$\sqrt{3}$`}];
  const b=E.docx(f,rows,'both'),xml=new TextDecoder().decode(await b.arrayBuffer());
  for(const token of ['Subtopic: Vectors','<m:oMath>','<m:acc>','<m:f>','<m:rad>'])assert.ok(xml.includes(token),token);
  assert.equal(E.blocks(f,rows,'paper').filter(x=>x.text==='Subtopic: Vectors').length,1);
  assert.match(E.filename(f,'paper','docx'),/Vectors/);
});

test('option columns are structured and Word math remains editable inside table cells',async()=>{
  const f={exam:'Vectors',board:'IIT Foundation',optionStyle:'numbers'};
  const rows=[{type:'MCQ',marks:1,question:String.raw`Find $\vec{R}$. (A) $\frac{1}{2}$ (B) $\sqrt{3}$ (C) $R_x$ (D) $60^\circ$`,answer:'(B)',solution:'Result.'}];
  const blocks=E.blocks(f,rows,'paper'),opts=blocks.find(x=>x.kind==='options');
  assert.equal(blocks.find(x=>x.kind==='question').number,1);assert.equal(opts.options.length,4);
  assert.match(opts.options[1],/^\(2\)/);
  const doc=new TextDecoder().decode(await E.docx(f,rows,'paper').arrayBuffer());
  assert.match(doc,/<w:tbl>/);assert.match(doc,/<w:tc>[\s\S]*?<m:oMath>/);assert.match(doc,/<m:f>/);assert.match(doc,/<m:rad>/);
});
