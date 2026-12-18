/* Physics4Fun math formatting — offline, shared by previews and file exports.
   Keep the original TeX in the draft. Parse common school-math notation into
   a small expression tree used for MathML, Office Math and canvas drawing. */
(function(global){
  'use strict';
  const greek='alpha:α beta:β gamma:γ delta:δ epsilon:ε varepsilon:ϵ zeta:ζ eta:η theta:θ vartheta:ϑ iota:ι kappa:κ lambda:λ mu:μ nu:ν xi:ξ pi:π varpi:ϖ rho:ρ varrho:ϱ sigma:σ varsigma:ς tau:τ upsilon:υ phi:φ varphi:ϕ chi:χ psi:ψ omega:ω Gamma:Γ Delta:Δ Theta:Θ Lambda:Λ Xi:Ξ Pi:Π Sigma:Σ Upsilon:Υ Phi:Φ Psi:Ψ Omega:Ω';
  const symbols=Object.fromEntries((greek+' times:× cdot:· div:÷ pm:± mp:∓ le:≤ leq:≤ ge:≥ geq:≥ neq:≠ ne:≠ approx:≈ sim:∼ simeq:≃ equiv:≡ propto:∝ infty:∞ circ:° degree:° angle:∠ perp:⊥ parallel:∥ to:→ rightarrow:→ leftarrow:← leftrightarrow:↔ Rightarrow:⇒ Leftarrow:⇐ Leftrightarrow:⇔ implies:⇒ partial:∂ nabla:∇ sum:∑ prod:∏ int:∫ oint:∮ in:∈ notin:∉ subset:⊂ subseteq:⊆ cup:∪ cap:∩ therefore:∴ because:∵ ldots:… cdots:⋯ dots:… lvert:| rvert:| vert:| lVert:‖ rVert:‖ langle:⟨ rangle:⟩ lbrace:{ rbrace:} Re:ℜ Im:ℑ hbar:ℏ ell:ℓ ohm:Ω').split(' ').map(x=>x.split(':')));
  const text=(v,role='math')=>({k:'text',v,role});
  const seq=items=>({k:'seq',items});
  const accent={vec:'→',overrightarrow:'→',overleftarrow:'←',hat:'^',widehat:'^',bar:'¯',overline:'¯',tilde:'~',widetilde:'~',dot:'˙',ddot:'¨',underline:'_'};
  const functions=new Set('sin cos tan cot sec csc arcsin arccos arctan sinh cosh tanh log ln exp lim max min det gcd mod'.split(' '));
  function parse(source){
    const s=String(source).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/g,m=>'^{' + [...m].map(x=>'0123456789+-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'.indexOf(x)]).join('')+'}').replace(/([₀₁₂₃₄₅₆₇₈₉]+)/g,m=>'_{'+[...m].map(x=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(x)).join('')+'}').replace(/\\(?:begin|end)\{(?:aligned\*?|align\*?|gathered|gather\*?|split|equation\*?)\}/g,'').replace(/\r/g,'');
    let i=0,depth=0;
    function spaces(){while(/\s/.test(s[i]||'')&&i<s.length)i++}
    function group(close){
      if(++depth>45)throw Error('Math nesting too deep');
      const items=[];
      while(i<s.length&&s[i]!==close){
        if(/\s/.test(s[i])){spaces();continue}
        if(s[i]==='&'){i++;items.push({k:'align'});continue}
        if(s[i]==='^'||s[i]==='_'){
          const which=s[i++]==='^'?'sup':'sub',arg=atom();
          const base=items.pop()||text('');
          if(base.k==='script'&&!base[which]){base[which]=arg;items.push(base)}
          else items.push({k:'script',base,[which]:arg});
          continue;
        }
        items.push(atom());
      }
      if(close&&s[i]===close)i++;depth--;return seq(items);
    }
    function atom(){
      spaces();if(i>=s.length)return text('');
      const c=s[i++];
      if(c==='{')return group('}');
      if(c!=='\\'){
        if(c==='.'&&/^\d/.test(s[i]||'')){const tail=/^\d+/.exec(s.slice(i))?.[0]||'';i+=tail.length;return text(c+tail)}
        if(/\d/.test(c)){const tail=/^\d*(?:\.\d+)?/.exec(s.slice(i))?.[0]||'';i+=tail.length;return text(c+tail)}
        return text(c==='-'?'−':c);
      }
      const name=/^[A-Za-z]+/.exec(s.slice(i))?.[0]||s[i]||'';
      i+=name.length;
      if(Object.hasOwn(symbols,name))return text(symbols[name]);
      if(['frac','dfrac','tfrac','cfrac','binom','dbinom','tbinom'].includes(name))return {k:'frac',a:atom(),b:atom(),binom:name.endsWith('binom')};
      if(name==='sqrt'){spaces();let degree=null;if(s[i]==='['){i++;degree=group(']')}return {k:'root',a:atom(),degree}}
      if(Object.hasOwn(accent,name))return {k:'accent',a:atom(),mark:accent[name]};
      if(['overset','stackrel','underset'].includes(name)){const mark=atom(),a=atom();return {k:'over',a,mark,under:name==='underset'}}
      if(['left','right','middle','big','Big','bigg','Bigg','bigl','bigr','Bigl','Bigr'].includes(name)){spaces();if(s[i]==='.')i++;return text('')}
      if(['displaystyle','textstyle','scriptstyle','limits','nolimits'].includes(name))return text('');
      if(['text','textrm','mathrm','mathsf','mathtt','operatorname','textnormal','mbox','textbf','textit'].includes(name)){
        spaces();if(s[i]!=='{')return atom();
        i++;let start=i,level=1;while(i<s.length&&level){if(s[i]==='{')level++;if(s[i]==='}')level--;if(level)i++}
        const v=s.slice(start,i).replace(/\\([{}%$&#_])/g,'$1');if(s[i]==='}')i++;
        return text(v,'plain');
      }
      if(['mathbf','boldsymbol','bm','mathit','mathcal','mathbb','boxed','displaystyle'].includes(name))return atom();
      if(functions.has(name))return text(name,'plain');
      if([',',':',';','!',' ','quad','qquad','enspace','thinspace'].includes(name))return text(name==='!'?'':' ','plain');
      if(name==='\\')return {k:'break'};
      if(['{','}','%','$','&','#','_','|'].includes(name))return text(name==='|'?'‖':name);
      if(name==='begin'||name==='end'){const label=atom();return text(name==='begin'?'[':']')}
      // Unsupported macros remain legible rather than deleting the expression.
      return text('\\'+name,'plain');
    }
    try{return group(null)}catch{return text(source,'plain')}
  }
  // Inline and display TeX, including \(...\) and \[...\], while preserving
  // any ordinary dollar amounts and the original line breaks.
  function plainSegments(s,out,offset=0){
    // Recognize complete bare school equations, rather than rendering isolated scripts.
    const equation=/^(\s*)([^\n]+?)(\s*)$/;
    const match=equation.exec(s);
    if(match){
      const expr=match[2];
      if(/^[\p{L}\d\\{}()[\].,+\-*/^_=<>|×÷±−√°≤≥≠\s]+$/u.test(expr)&&/[=≤≥≠]/.test(expr)&&!/[A-Za-z]{4,}\s+[A-Za-z]{3,}/.test(expr)&&!/[.!?]$/.test(expr)){
        if(match[1])out.push({text:match[1]});
        out.push({math:parse(expr),tex:expr,display:false,start:offset+match[1].length,end:offset+match[1].length+expr.length});
        if(match[3])out.push({text:match[3]});return;
      }
    }
    const allowed=new Set([...Object.keys(symbols),...Object.keys(accent),...functions,'frac','dfrac','tfrac','cfrac','sqrt','mathrm','textrm','text','mathbf','boldsymbol','bm','mathit','operatorname','binom']);
    const starter=/\\[A-Za-z]+|(?<![\p{L}\d.])[\p{L}\d.]+(?=(?:[_^](?:\{|\\[A-Za-z]|[\p{L}\d+\-])|[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]))/gu;
    let last=0;
    const commandAt=i=>/^\\([A-Za-z]+)/.exec(s.slice(i));
    function balanced(i,open,close){
      if(s[i]!==open)return i;
      let count=1;for(let j=i+1;j<s.length;j++){if(s[j]===open)count++;if(s[j]===close&&!--count)return j+1}return i;
    }
    function arg(i,depth=0){
      if(depth>20)return i;
      while(s[i]===' ')i++;
      if(s[i]==='{')return balanced(i,'{','}');
      const command=commandAt(i);
      if(command&&allowed.has(command[1]))return atomEnd(i,command[1],depth+1);
      return i<s.length&&!/\s/.test(s[i])?i+1:i;
    }
    function atomEnd(i,name,depth=0){
      let j=i+name.length+1;
      if(name==='sqrt'&&s[j]==='[')j=balanced(j,'[',']');
      const cnt=['frac','dfrac','tfrac','cfrac','binom'].includes(name)?2:(!Object.hasOwn(symbols,name)&&!functions.has(name)?1:0);
      for(let k=0;k<cnt;k++){let next=arg(j,depth+1);if(next===j)return i;j=next}
      return j;
    }
    for(const m of s.matchAll(starter)){
      const i=m.index;if(i<last)continue;
      const cmd=commandAt(i);
      if(cmd&&!allowed.has(cmd[1]))continue;
      let j=cmd?atomEnd(i,cmd[1]):i+m[0].length;
      if(j<=i)continue;
      while(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉]/.test(s[j]||''))j++;
      while(s[j]==='^'||s[j]==='_'){const next=arg(j+1);if(next<=j+1)break;j=next}
      if(i>last)out.push({text:s.slice(last,i)});
      const tex=s.slice(i,j);out.push({math:parse(tex),tex,display:false,start:offset+i,end:offset+j});last=j;
    }
    if(last<s.length)out.push({text:s.slice(last)});
  }
  function segments(value){
    const s=String(value??''),out=[];
    const re=/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([^]*?)\\\)|(?<!\\)\$(?!\$)([^\n$]+?)(?<!\\)\$/g;
    let last=0;
    for(const m of s.matchAll(re)){
      if(m.index>last)plainSegments(s.slice(last,m.index),out,last);
      const tex=m[1]??m[2]??m[3]??m[4];
      out.push({math:parse(tex),tex,display:m[1]!=null||m[2]!=null,start:m.index,end:m.index+m[0].length});
      last=m.index+m[0].length;
    }
    if(last<s.length)plainSegments(s.slice(last),out,last);
    return out;
  }
  // Paper text must start with the question, not duplicated AI metadata.
  // Split four inline options only when the complete A–D sequence is outside math.
  function questionText(value,type){
    let s=String(value??'').replace(/\r\n?/g,'\n').trim().replace(/^(?:MCQ|Multiple[- ]choice(?: question)?)\s*(?:[·|–-]\s*)?(?:\[?\d+\s*marks?\]?)?\s*[:\n]\s*/i,'')
      .replace(/^(?:Q(?:uestion)?\s*\.?\s*)?\d+[.)]\s+/i,'');
    if(!['MCQ','Assertion–reason'].includes(type))return s;
    const ranges=segments(s).filter(p=>p.math);
    const found=[...s.matchAll(/(?:^|\s)(\([A-Da-d]\)|[A-Da-d][.)])(?=\s|\$|\\|\S)/g)].map(m=>({start:m.index+m[0].length-m[1].length,end:m.index+m[0].length,letter:m[1].match(/[A-Da-d]/)[0].toUpperCase()}))
      .filter(m=>!ranges.some(r=>m.start>=r.start&&m.start<r.end));
    let set;
    for(let i=0;i<=found.length-4;i++){const four=found.slice(i,i+4);if(four.map(x=>x.letter).join('')==='ABCD')set=four}
    if(!set)return s;
    return [s.slice(0,set[0].start).trim(),...set.map((m,i)=>'('+m.letter+') '+s.slice(m.end,set[i+1]?.start??s.length).trim())].join('\n').trim();
  }
  function optionParts(value,type){
    const s=String(value??'');
    if(!['MCQ','Assertion–reason'].includes(type))return {stem:s,options:[],columns:1};
    const ranges=segments(s).filter(p=>p.math);
    const matches=[...s.matchAll(/^\(([A-D])\)\s*/gm)].filter(m=>!ranges.some(r=>m.index>=r.start&&m.index<r.end));
    if(matches.length!==4||matches.map(m=>m[1]).join('')!=='ABCD')return {stem:s,options:[],columns:1};
    const options=matches.map((m,i)=>({letter:m[1],start:m.index,text:s.slice(m.index,matches[i+1]?.index??s.length).trimEnd()}));
    const max=Math.max(...options.map(o=>o.text.replace(/\\[a-zA-Z]+/g,'xx').length));
    const columns=options.some(o=>o.text.includes('\n'))?1:max<=18?4:max<=40?2:1;
    return {stem:s.slice(0,matches[0].index).trimEnd(),options,columns};
  }
  function optionLabels(value,style){
    if(style!=='numbers')return String(value??'');
    const s=String(value??''),ranges=segments(s).filter(p=>p.math);
    return s.replace(/\(([A-D])\)|\b(?:option|choice)\s+([A-D])\b|^([A-D])$/gi,(m,a,b,c,index)=>ranges.some(r=>index>=r.start&&index<r.end)?m:m.replace(/[A-D]$/i,x=>String(x.toUpperCase().charCodeAt(0)-64)).replace(/\(([A-D])\)/i,(_,x)=>'('+String(x.toUpperCase().charCodeAt(0)-64)+')'));
  }
  const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
  function sectionLabel(value,style){
    const key=String(value??'A');
    return style==='roman'&&/^[A-J]$/.test(key)?roman[key.charCodeAt(0)-65]:key;
  }
  // Only relabel genuine line-start subparts, never the contents of math spans.
  function subpartMarkers(value){
    const s=String(value??''),ranges=segments(s).filter(p=>p.math);
    return [...s.matchAll(/^([ \t]*)(?:\(([a-e]|iv|iii|ii|i|v)\)|([a-e]|iv|iii|ii|i|v)[.)])(?=[ \t]|$)/gm)]
      .filter(m=>!ranges.some(r=>m.index+m[1].length>=r.start&&m.index+m[1].length<r.end))
      .map(m=>({start:m.index+m[1].length,end:m.index+m[0].length,index:roman.map(x=>x.toLowerCase()).includes(m[2]??m[3])?roman.indexOf((m[2]??m[3]).toUpperCase()):(m[2]??m[3]).charCodeAt(0)-97}));
  }
  function subpartLabels(value,style){
    let s=String(value??'');const markers=subpartMarkers(s);
    for(const m of markers.reverse()){
      if(m.index<0||m.index>4)continue;
      const label=style==='roman'?roman[m.index].toLowerCase():String.fromCharCode(97+m.index);
      s=s.slice(0,m.start)+'('+label+')'+s.slice(m.end);
    }
    return s;
  }
  function hasSubparts(value,count){
    if(count<2)return true;
    const indices=subpartMarkers(value).map(x=>x.index);
    return indices.length===count&&indices.every((n,i)=>n===i);
  }
  function formattedQuestion(value,type,style){
    const q=questionText(value,type),p=optionParts(q,type);
    if(!p.options.length)return q;
    const rows=[];for(let i=0;i<4;i+=p.columns)rows.push(p.options.slice(i,i+p.columns).map(o=>optionLabels(o.text,style)).join('    '));
    return [p.stem,...rows].join('\n');
  }
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  function rowGroups(n){const rows=[[]];for(const x of n.items||[]){if(x.k==='break')rows.push([]);else rows.at(-1).push(x)}return rows}
  function mathml(n){
    const m=mathml;
    switch(n.k){
      case 'text':{const tag=n.role==='plain'?'mtext':/^[\p{L}]$/u.test(n.v)?'mi':/^\d*\.?\d+$/.test(n.v)?'mn':'mo';return '<'+tag+'>'+esc(n.v)+'</'+tag+'>'}
      case 'seq':{const rows=rowGroups(n),aligned=rows.some(r=>r.some(x=>x.k==='align'));return rows.length>1?'<mtable columnalign="'+(aligned?'right left':'left')+'" columnspacing="0em">'+rows.map(r=>{const i=r.findIndex(x=>x.k==='align');return '<mtr><mtd>'+m(seq(i<0?r:r.slice(0,i)))+'</mtd>'+(aligned?'<mtd>'+m(seq(i<0?[]:r.slice(i+1)))+'</mtd>':'')+'</mtr>'}).join('')+'</mtable>':'<mrow>'+n.items.map(m).join('')+'</mrow>'}
      case 'frac':return (n.binom?'<mrow><mo>(</mo>':'')+'<mfrac'+(n.binom?' linethickness="0"':'')+'>'+m(n.a)+m(n.b)+'</mfrac>'+(n.binom?'<mo>)</mo></mrow>':'');
      case 'root':return n.degree?'<mroot>'+m(n.a)+m(n.degree)+'</mroot>':'<msqrt>'+m(n.a)+'</msqrt>';
      case 'script':{const tag=n.sub&&n.sup?'msubsup':n.sub?'msub':'msup';return '<'+tag+'>'+m(n.base)+(n.sub?m(n.sub):'')+(n.sup?m(n.sup):'')+'</'+tag+'>'}
      case 'accent':return n.mark==='_'?'<munder accentunder="true">'+m(n.a)+'<mo>_</mo></munder>':'<mover accent="true">'+m(n.a)+'<mo>'+esc(n.mark)+'</mo></mover>';
      case 'over':return '<m'+(n.under?'under':'over')+'>'+m(n.a)+m(n.mark)+'</m'+(n.under?'under':'over')+'>';
      default:return '<mrow/>';
    }
  }
  function render(el,value,onEdit){
    const doc=el.ownerDocument||document;
    el.replaceChildren();
    for(const part of segments(value)){
      if(!part.math){el.append(doc.createTextNode(part.text));continue}
      const wrap=doc.createElement('span');wrap.className=part.display?'p4f-math p4f-math-display':'p4f-math';
      // Only generated tags with escaped text are inserted; model HTML is never interpreted.
      wrap.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML"'+(part.display?' display="block"':'')+' aria-label="'+esc(part.tex)+'">'+mathml(part.math)+'</math>';
      if(typeof onEdit==='function'){
        wrap.classList.add('p4f-math-editable');wrap.tabIndex=0;wrap.setAttribute('role','button');wrap.title='Edit equation';
        wrap.setAttribute('aria-label','Edit equation: '+part.tex);
        wrap.onclick=()=>onEdit(part);wrap.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onEdit(part)}};
      }
      el.append(wrap);
    }
    return el;
  }
  // Editable Office Math equations (OMML), rather than flattened LaTeX strings.
  function omml(n){
    const m=omml,tag=(t,v)=>'<m:'+t+'>'+v+'</m:'+t+'>';
    switch(n.k){
      case 'text':return tag('r',(n.role==='plain'?'<m:rPr><m:nor/></m:rPr>':'')+tag('t',esc(n.v)));
      case 'seq':{const rows=rowGroups(n);return rows.length>1?tag('eqArr',rows.map(r=>tag('e',m(seq(r)))).join('')):n.items.map(m).join('')}
      case 'align':return '<m:r><m:rPr><m:aln/></m:rPr><m:t></m:t></m:r>';
      case 'frac':{const f=tag('f',(n.binom?'<m:fPr><m:type m:val="noBar"/></m:fPr>':'')+tag('num',m(n.a))+tag('den',m(n.b)));return n.binom?m(text('('))+f+m(text(')')):f}
      case 'root':return tag('rad',n.degree?tag('deg',m(n.degree))+tag('e',m(n.a)):'<m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/>'+tag('e',m(n.a)));
      case 'script':return tag(n.sub&&n.sup?'sSubSup':n.sub?'sSub':'sSup',tag('e',m(n.base))+(n.sub?tag('sub',m(n.sub)):'')+(n.sup?tag('sup',m(n.sup)):''));
      case 'accent':if(n.mark==='¯'||n.mark==='_')return tag('bar','<m:barPr><m:pos m:val="'+(n.mark==='_'?'bot':'top')+'"/></m:barPr>'+tag('e',m(n.a)));return tag('acc','<m:accPr><m:chr m:val="'+esc(n.mark==='→'?'⃗':n.mark==='^'?'̂':n.mark==='˙'?'̇':n.mark==='¨'?'̈':n.mark)+'"/></m:accPr>'+tag('e',m(n.a)));
      case 'over':return tag(n.under?'limLow':'limUpp',tag('e',m(n.a))+tag('lim',m(n.mark)));
      default:return '';
    }
  }
  // Baseline-based canvas layout. Fractions, radicals, accents and scripts
  // retain their geometry even in PDFs generated without network access.
  function measure(ctx,n,size){
    const box=(w,up,down,draw)=>({w,up,down,draw});
    const stroke=(c,x,y,x2,y2)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=Math.max(1,size/18);c.strokeStyle=c.fillStyle;c.stroke()};
    const sub=(node,scale=1)=>measure(ctx,node,size*scale);
    if(n.k==='text'){
      const font=(n.role!=='plain'&&/^[\p{L}]$/u.test(n.v)?'italic ':'')+size+'px "Cambria Math", "STIX Two Math", "Times New Roman", "DejaVu Serif", serif';
      ctx.save();ctx.font=font;const w=ctx.measureText(n.v).width;ctx.restore();
      const pad=n.role!=='plain'&&/^[=+−×÷±∓≤≥≠≈∝↔⇒]$/.test(n.v)?size*.13:0;
      return box(w+2*pad,size*.8,size*.24,(c,x,y)=>{c.save();c.font=font;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(n.v,x+pad,y);c.restore()});
    }
    if(n.k==='seq'){
      const groups=rowGroups(n);
      if(groups.length>1){
        const aligned=groups.some(r=>r.some(v=>v.k==='align'));
        const lines=groups.map(r=>{const i=r.findIndex(v=>v.k==='align');const left=sub(seq(i<0?r:r.slice(0,i))),right=sub(seq(i<0?[]:r.slice(i+1)));return {left,right,up:Math.max(left.up,right.up),down:Math.max(left.down,right.down)}});
        const leftW=Math.max(...lines.map(b=>b.left.w)),rightW=Math.max(...lines.map(b=>b.right.w)),w=leftW+rightW,height=lines.reduce((h,b)=>h+b.up+b.down+size*.25,0);
        return box(w,height/2,height/2,(c,x,y)=>{let t=y-height/2;for(const b of lines){b.left.draw(c,x+(aligned?leftW-b.left.w:0),t+b.up);b.right.draw(c,x+leftW,t+b.up);t+=b.up+b.down+size*.25}})
      }
      const items=n.items.map(x=>sub(x));return box(items.reduce((w,b)=>w+b.w,0),Math.max(size*.8,...items.map(b=>b.up)),Math.max(size*.24,...items.map(b=>b.down)),(c,x,y)=>{for(const b of items){b.draw(c,x,y);x+=b.w}})
    }
    if(n.k==='frac'){
      const a=sub(n.a,.83),b=sub(n.b,.83),pad=size*.18,w=Math.max(a.w,b.w)+pad*2,mid=-size*.22,space=size*.13;
      const f=box(w,-mid+space+a.up+a.down,mid+space+b.up+b.down,(c,x,y)=>{a.draw(c,x+(w-a.w)/2,y+mid-space-a.down);b.draw(c,x+(w-b.w)/2,y+mid+space+b.up);if(!n.binom)stroke(c,x+pad/2,y+mid,x+w-pad/2,y+mid)});
      if(!n.binom)return f;
      const l=sub(text('(')),r=sub(text(')'));return box(l.w+w+r.w,f.up,f.down,(c,x,y)=>{l.draw(c,x,y);f.draw(c,x+l.w,y);r.draw(c,x+l.w+w,y)});
    }
    if(n.k==='root'){
      const a=sub(n.a),d=n.degree?sub(n.degree,.55):null,lead=Math.max(size*.64,d?.w||0),up=a.up+size*.16;
      return box(lead+a.w+size*.12,Math.max(up,d?d.up+size*.53:0),a.down,(c,x,y)=>{if(d)d.draw(c,x,y-size*.53);const x0=x+lead-size*.59,top=y-up+size*.06;stroke(c,x0,y-size*.18,x0+size*.18,y-size*.1);stroke(c,x0+size*.18,y-size*.1,x0+size*.31,y+a.down*.55);stroke(c,x0+size*.31,y+a.down*.55,x+lead,top);stroke(c,x+lead,top,x+lead+a.w+size*.08,top);a.draw(c,x+lead,y)});
    }
    if(n.k==='script'){
      const a=sub(n.base),b=n.sup?sub(n.sup,.67):null,d=n.sub?sub(n.sub,.67):null,sy=-Math.max(size*.45,a.up*.55),dy=Math.max(size*.26,a.down*.8);
      return box(a.w+Math.max(b?.w||0,d?.w||0),Math.max(a.up,b?b.up-sy:0),Math.max(a.down,d?d.down+dy:0),(c,x,y)=>{a.draw(c,x,y);if(b)b.draw(c,x+a.w,y+sy);if(d)d.draw(c,x+a.w,y+dy)});
    }
    if(n.k==='accent'||n.k==='over'){
      const a=sub(n.a),b=n.k==='over'?sub(n.mark,.65):sub(text(n.mark,'plain'),.75),under=n.under||n.mark==='_',w=Math.max(a.w,b.w),shift=under?a.down+b.up+size*.03:-a.up-b.down-size*.02;
      return box(w,Math.max(a.up,under?0:b.up-shift),Math.max(a.down,under?b.down+shift:0),(c,x,y)=>{a.draw(c,x+(w-a.w)/2,y);if(n.mark==='¯'||n.mark==='_'){const h=y+(under?a.down+size*.06:-a.up-size*.04);stroke(c,x,h,x+w,h)}else if(n.mark==='→'||n.mark==='←'){const yy=y-a.up-size*.1;stroke(c,x,yy,x+w,yy);const end=n.mark==='→'?x+w:x,sign=n.mark==='→'?-1:1;stroke(c,end,yy,end+sign*size*.18,yy-size*.11);stroke(c,end,yy,end+sign*size*.18,yy+size*.11)}else b.draw(c,x+(w-b.w)/2,y+shift)});
    }
    return box(0,0,0,()=>{});
  }
  global.P4FPaperMath={parse,segments,mathml,omml,render,measure,questionText,optionParts,optionLabels,formattedQuestion,sectionLabel,subpartLabels,hasSubparts};
})(globalThis);




