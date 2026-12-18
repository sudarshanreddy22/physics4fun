/* Self-contained, browser-only Physics4Fun paper exports. No external services. */
(function(global){
  'use strict';
  const enc=new TextEncoder();
  const utf8=s=>enc.encode(s);
  const clean=s=>String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'');
  const xml=s=>clean(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const marks=n=>n+' '+(Number(n)===1?'mark':'marks');
  const count=list=>list.length+' question'+(list.length===1?'':'s')+'  •  '+marks(list.reduce((n,q)=>n+Number(q.marks||0),0));

  function blocks(fields,rows,mode='paper'){
    const result=[],groups=new Map();
    rows.forEach(q=>{
      const id=String(q.section??'A')+'|'+String(q.sectionName??q.type);
      if(!groups.has(id))groups.set(id,{section:q.section??'A',name:q.sectionName??q.type,rows:[]});
      groups.get(id).rows.push(q);
    });
    const ordered=[...groups.values()].sort((a,b)=>String(a.section).localeCompare(String(b.section)));
    const add=(kind,text,extra={})=>result.push({kind,text:clean(text),...extra});
    function part(answers){
      add('title',answers?'Answer key & worked solutions':(fields.exam||fields.kind||'Question paper'));
      if(answers&&fields.exam)add('subtitle',fields.exam);
      add('meta',[fields.board,fields.grade?'Grade '+fields.grade:'',fields.subject,fields.level].filter(Boolean).join('  •  '));
      if(fields.topics)add('meta',fields.topics);
      if(fields.subtopic)add('meta','Subtopic: '+fields.subtopic);
      add('meta',count(rows));
      let i=0;
      ordered.forEach(g=>{
        const prefix=fields.board==='IIT Foundation'?'':'Section '+(global.P4FPaperMath?.sectionLabel(g.section,fields.sectionStyle)??g.section)+' — ';
        const uniform=g.rows.every(q=>q.marks===g.rows[0].marks);
        add('section',prefix+g.name+'  ('+count(g.rows)+(uniform?'  •  '+marks(g.rows[0].marks)+' each':'')+')');
        g.rows.forEach(q=>{
          const math=global.P4FPaperMath,objective=['MCQ','Assertion–reason'].includes(q.type);
          const label=value=>objective?(math?.optionLabels(value,fields.optionStyle)??value):Number(q.subparts)>1?(math?.subpartLabels(value,fields.subpartStyle)??value):value;
          const question=objective?(math?.questionText(q.question,q.type)??q.question):label(q.question);
          const parts=objective?math?.optionParts(question,q.type):null;
          const n=++i;
          add('question',parts?.options.length?parts.stem:question,{number:n,marks:q.marks,follow:!!parts?.options.length||answers});
          if(parts?.options.length){
            const options=parts.options.map(o=>label(o.text));
            add('options',options.join('\n'),{options,columns:parts.columns});
          }
          if(answers){add('answer','Answer: '+label(q.answer));add('body',label(q.solution));}
        });
      });
    }
    if(mode==='solutions')part(true);
    else {part(false);if(mode==='both'){add('pagebreak','');part(true)}}
    return result;
  }
  function filename(fields,mode,extension){
    const custom=String(fields.fileName||'').trim().replace(/\.(?:pdf|docx)$/i,'');
    const name=custom?[custom,mode==='solutions'?'Solutions':mode==='both'?'Paper-and-Solutions':''].filter(Boolean).join('-'):[fields.board,fields.grade?'Grade-'+fields.grade:'',fields.subject,fields.topics||fields.exam,fields.subtopic,mode==='solutions'?'Solutions':mode==='both'?'Paper-and-Solutions':fields.kind||'Question-Paper'].filter(Boolean).join('-');
    return (name.normalize('NFKC').replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/-+/g,'-').replace(/^[.-]+|[.-]+$/g,'').slice(0,115)||'Physics4Fun')+'.'+extension;
  }

  // Stored ZIP entries with CRC-32: enough for standards-compliant OOXML.
  const table=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0});
  function crc32(a){let c=0xffffffff;for(const b of a)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0}
  function header(size,items){const b=new Uint8Array(size),v=new DataView(b.buffer);items.forEach(([offset,value,width])=>width===2?v.setUint16(offset,value,true):v.setUint32(offset,value,true));return b}
  function zip(files){
    const parts=[],central=[];let offset=0,centralLength=0;
    Object.entries(files).forEach(([name,content])=>{
      const n=utf8(name),d=utf8(content),crc=crc32(d);
      const l=header(30,[[0,0x04034b50,4],[4,20,2],[6,0x800,2],[12,0x21,2],[14,crc,4],[18,d.length,4],[22,d.length,4],[26,n.length,2]]);
      parts.push(l,n,d);
      const c=header(46,[[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x800,2],[14,0x21,2],[16,crc,4],[20,d.length,4],[24,d.length,4],[28,n.length,2],[42,offset,4]]);
      central.push(c,n);centralLength+=c.length+n.length;offset+=l.length+n.length+d.length;
    });
    const entries=Object.keys(files).length;
    const end=header(22,[[0,0x06054b50,4],[8,entries,2],[10,entries,2],[12,centralLength,4],[16,offset,4]]);
    return new Blob([...parts,...central,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  }
  const styles={
    title:{size:38,bold:true,align:'center',color:'292044',before:0,after:125},
    subtitle:{size:27,bold:true,align:'center',color:'292044',before:0,after:90},
    meta:{size:22,align:'center',color:'45404C',before:0,after:55},
    section:{size:25,bold:true,color:'452578',before:235,after:115,keep:true},
    question:{size:24,color:'202020',before:145,after:55,keep:true},
    options:{size:24,color:'202020',before:0,after:110},
    body:{size:24,color:'202020',before:0,after:100},
    answer:{size:24,bold:true,color:'452578',before:65,after:65,keep:true}
  };
  const allowedFonts=['Times New Roman','Arial','Cambria','Calibri','Comic Sans MS','Georgia','Verdana'];
  const paperFont=f=>allowedFonts.includes(f.fontStyle)?f.fontStyle:'Times New Roman';
  const canvasFont=f=>'"'+paperFont(f)+'", '+(['Arial','Calibri','Comic Sans MS','Verdana'].includes(paperFont(f))?'sans-serif':'serif');
  const HEADER_FONT='Arial, sans-serif';
  const isBody=k=>['question','options','body','answer'].includes(k);
  function docx(fields,rows,mode){
    function paragraph(b,text=b.text,cell=false){
      const s=styles[b.kind]||styles.body,face=paperFont(fields);
      const props='<w:rPr><w:rFonts w:ascii="'+face+'" w:hAnsi="'+face+'" w:eastAsia="'+face+'"/>'+(s.bold?'<w:b/>':'')+'<w:color w:val="'+s.color+'"/><w:sz w:val="'+s.size+'"/><w:szCs w:val="'+s.size+'"/></w:rPr>';
      const run=t=>'<w:r>'+props+t.split(/\r?\n/).map(x=>'<w:t xml:space="preserve">'+xml(x)+'</w:t>').join('<w:br/>')+'</w:r>';
      const math=global.P4FPaperMath;
      const content=math?math.segments(text).map(part=>part.math?
        (part.display?'<w:r><w:br/></w:r>':'')+'<m:oMath>'+math.omml(part.math)+'</m:oMath>'+(part.display?'<w:r><w:br/></w:r>':''):run(part.text)).join(''):run(text);
      const numbered=b.number!=null,tabs=numbered?'<w:tabs><w:tab w:val="left" w:pos="440"/></w:tabs>':'',indent=numbered?'<w:ind w:left="440" w:hanging="440"/>':!cell&&isBody(b.kind)?'<w:ind w:left="440"/>':'';
      const number=numbered?'<w:r>'+props.replace('</w:rPr>','<w:b/></w:rPr>')+'<w:t>'+b.number+'.</w:t><w:tab/></w:r>':'';
      const border=b.kind==='section'?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="5" w:color="B8A7D4"/></w:pBdr>':'';
      return '<w:p><w:pPr>'+((b.kind==='section'||b.kind==='answer'||b.kind==='question'&&b.follow)?'<w:keepNext/>':'')+'<w:keepLines/>'+border+tabs+'<w:spacing w:before="'+(cell?0:s.before)+'" w:after="'+(cell?65:s.after)+'" w:line="276" w:lineRule="auto"/>'+indent+(s.align?'<w:jc w:val="'+s.align+'"/>':'')+'</w:pPr>'+number+content+'</w:p>';
    }
    function optionTable(b){
      const columns=b.columns, width=Math.floor(9466/columns);
      const trs=[];
      for(let i=0;i<b.options.length;i+=columns){
        trs.push('<w:tr><w:trPr><w:cantSplit/></w:trPr>'+b.options.slice(i,i+columns).map(text=>'<w:tc><w:tcPr><w:tcW w:w="'+width+'" w:type="dxa"/></w:tcPr>'+paragraph(b,text,true)+'</w:tc>').join('')+'</w:tr>');
      }
      return '<w:tbl><w:tblPr><w:tblW w:w="9466" w:type="dxa"/><w:tblInd w:w="440" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+Array(columns).fill('<w:gridCol w:w="'+width+'"/>').join('')+'</w:tblGrid>'+trs.join('')+'</w:tbl>';
    }
    const paras=blocks(fields,rows,mode).map(b=>b.kind==='pagebreak'?'<w:p><w:r><w:br w:type="page"/></w:r></w:p>':b.kind==='options'?optionTable(b):paragraph(b)).join('');
    return zip({
      '[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
      '_rels/.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
      'word/document.xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math"><w:body>'+paras+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="1000" w:bottom="900" w:left="1000" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr></w:body></w:document>'
    });
  }

  // Wrap runs of text and equations together. Each line's baseline and height
  // reflect its tallest fraction, root or superscript, avoiding clipped math.
  function layout(ctx,value,max,style,font){
    const size=Math.round(style.size*1.04),math=global.P4FPaperMath,lines=[];
    let line=[],width=0;
    function flush(force=false){
      while(line.at(-1)?.space){width-=line.pop().w}
      if(line.length||force)lines.push({items:line,w:width,up:Math.max(size*.85,...line.map(b=>b.up)),down:Math.max(size*.27,...line.map(b=>b.down))});
      line=[];width=0;
    }
    function push(b){
      if(b.space&&!line.length)return;
      if(line.length&&width+b.w>max){flush();if(b.space)return}
      if(b.w>max){
        const orig=b,f=max/b.w;b={w:max,up:orig.up*f,down:orig.down*f,draw(c,x,y){c.save();c.translate(x,y);c.scale(f,f);orig.draw(c,0,0);c.restore()}};
      }
      line.push(b);width+=b.w;
    }
    function plain(t){
      ctx.font=font;
      const w=ctx.measureText(t).width;
      if(w>max&&t.length>1){
        let chunk='';
        for(const c of t){if(chunk&&ctx.measureText(chunk+c).width>max){plain(chunk);chunk=c}else chunk+=c}
        if(chunk)plain(chunk);return;
      }
      push({w,up:size*.85,down:size*.27,space:/^\s+$/.test(t),draw(c,x,y){c.font=font;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(t,x,y)}});
    }
    for(const part of math?math.segments(value):[{text:value}]){
      if(part.math){if(part.display)flush();push(math.measure(ctx,part.math,size));if(part.display)flush()}
      else for(const t of clean(part.text).split(/(\r?\n|[^\S\r\n]+|[^\s]+)/).filter(Boolean)){if(/^\r?\n$/.test(t))flush(true);else plain(t)}
    }
    flush(!lines.length);
    return lines;
  }
  // A4 at 300 dpi. Layout uses logical 150-dpi units for predictable typography.
  // Print preview is the selectable-text/MathML alternative.
  function pdf(fields,rows,mode){
    const W=1240,H=1754,M=88,INDENT=48,BOTTOM=H-94,SCALE=2;
    const pages=[];let canvas,ctx,y,pageNumber=0;
    function newPage(){
      canvas=document.createElement('canvas');canvas.width=W*SCALE;canvas.height=H*SCALE;
      ctx=canvas.getContext('2d');if(!ctx)throw Error('PDF rendering is unavailable on this device.');
      ctx.scale(SCALE,SCALE);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.textBaseline='alphabetic';y=76;pageNumber++;
      if(pageNumber>1){ctx.font='17px Arial';ctx.fillStyle='#625B70';ctx.textAlign='left';ctx.fillText(fields.exam||'Physics4Fun',M,46);ctx.fillRect(M,56,W-2*M,1)}
    }
    function finish(){
      if(!canvas)return;
      ctx.fillStyle='#D5CBDD';ctx.fillRect(M,H-78,W-2*M,1);
      ctx.fillStyle='#625B70';ctx.font='18px Arial, sans-serif';ctx.textAlign='left';ctx.fillText('Physics4Fun',M,H-47);
      ctx.textAlign='right';ctx.fillText(String(pageNumber),W-M,H-47);
      const encoded=canvas.toDataURL('image/jpeg',.98).split(',')[1];
      if(!encoded)throw Error('PDF page could not be rendered.');
      pages.push(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)));canvas.width=canvas.height=1;
    }
    const fontFor=(s,k)=>(s.bold?'700 ':'400 ')+Math.round(s.size*1.04)+'px '+canvasFont(fields);
    const all=blocks(fields,rows,mode);
    newPage();
    const lh=(l,s)=>Math.ceil(l.up+l.down+s.size*.18);
    function measureBlock(b){
      const s=styles[b.kind]||styles.body, font=fontFor(s,b.kind);
      const left=isBody(b.kind)?M+INDENT:M,width=W-M-left;
      ctx.font=font;
      if(b.kind==='options'){
        let cols=b.columns;
        const gap=20;
        const make=n=>b.options.map(t=>layout(ctx,t,(width-gap*(n-1))/n,s,font));
        let options=make(cols);
        while(cols>1&&options.some(ls=>ls.length>2)){cols=cols===4?2:1;options=make(cols)}
        const rows=[];for(let i=0;i<options.length;i+=cols){const cells=options.slice(i,i+cols),baselines=Array.from({length:Math.max(...cells.map(c=>c.length))},(_,j)=>({up:Math.max(...cells.map(c=>c[j]?.up||0)),down:Math.max(...cells.map(c=>c[j]?.down||0))}));rows.push({cells,baselines,height:baselines.reduce((n,l)=>n+lh(l,s),0)+5})}
        return {s,left,width,rows,cols,gap,before:0,after:12,height:rows.reduce((n,r)=>n+r.height,0)+12};
      }
      const lines=layout(ctx,b.text,width,s,font),before=Math.round(s.before/8),after=Math.round(s.after/8)+(b.kind==='section'?8:0);
      return {s,left,width,lines,before,after,height:before+after+lines.reduce((h,l)=>h+lh(l,s),0)};
    }
    const measured=all.map(b=>b.kind==='pagebreak'?null:measureBlock(b));
    function questionHeight(index){let h=0;for(let j=index;j<all.length;j++){if(j>index&&['question','section','pagebreak','title'].includes(all[j].kind))break;h+=measured[j]?.height||0}return h}
    function drawLine(line,x,top,s){ctx.fillStyle='#'+s.color;for(const item of line.items){item.draw(ctx,x,top+line.up);x+=item.w}}
    for(let i=0;i<all.length;i++){
      const b=all[i];if(b.kind==='pagebreak'){finish();newPage();continue}
      const m=measured[i],{s,left,before,after}=m;
      const full=b.kind==='question'?questionHeight(i):b.kind==='section'&&all[i+1]?.kind==='question'?m.height+questionHeight(i+1):m.height;
      const first=m.rows?m.rows[0].height:lh(m.lines[0],s);
      if(y+(full<=BOTTOM-76?full:before+first)>BOTTOM){finish();newPage()}
      y+=before;
      if(m.rows){
        const step=(m.width+m.gap)/m.cols;
        for(const row of m.rows){
          if(y+row.height>BOTTOM){finish();newPage()}
          // Unusually long options can span pages, without scaling the text.
          const maxLines=Math.max(...row.cells.map(c=>c.length));
          for(let j=0;j<maxLines;j++){
            const base=row.baselines[j],size=lh(base,s);
            if(y+size>BOTTOM){finish();newPage()}
            row.cells.forEach((cell,k)=>{if(cell[j])drawLine(cell[j],left+k*step,y+base.up-cell[j].up,s)});y+=size;
          }
          y+=5;
        }
      }else{
        for(let j=0;j<m.lines.length;j++){
          const line=m.lines[j],height=lh(line,s);
          if(y+height>BOTTOM){finish();newPage()}
          if(j===0&&b.number!=null){ctx.fillStyle='#292044';ctx.font='700 25px '+canvasFont(fields);ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText(b.number+'.',M,y+line.up)}
          drawLine(line,s.align==='center'?(W-line.w)/2:left,y,s);y+=height;
        }
        if(b.kind==='section'){ctx.fillStyle='#B8A7D4';ctx.fillRect(M,y+3,W-2*M,2)}
      }
      y+=after;
    }
    finish();return pdfFromJpegs(pages,W*SCALE,H*SCALE);
  }
  function printLayout(doc,fields,rows,mode){
    const body=doc.body;body.className='p4f-print-paper';
    const style=doc.createElement('style');
    style.textContent='@page{size:A4;margin:15mm 17mm}body.p4f-print-paper{font:12pt/1.45 '+canvasFont(fields)+';color:#202020;margin:0} .p4f-print-paper h1,.p4f-print-paper h2,.p4f-print-paper .meta,.p4f-print-paper .subtitle{font-family:'+canvasFont(fields)+'}h1{font-size:20pt;text-align:center;margin:0 0 8pt;color:#292044}.meta,.subtitle{text-align:center;font-size:11pt;margin:2pt 0;color:#45404c}h2{font-size:13pt;color:#452578;border-bottom:1px solid #b8a7d4;padding-bottom:5pt;margin:16pt 0 9pt;break-after:avoid}.question-block{break-inside:avoid;margin:8pt 0 10pt}.question{display:grid;grid-template-columns:24pt 1fr;gap:2pt}.question p,.answer,.body{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.options{display:grid;margin:3pt 0 0 26pt;gap:3pt 10pt}.answer,.body{margin:4pt 0 0 26pt}.answer{font-weight:bold;color:#452578}.p4f-math{display:inline-block;vertical-align:middle;white-space:normal}.p4f-math-display{display:block;margin:4pt 0}.pagebreak{break-after:page}';
    body.append(style);
    let group=null;
    const make=(tag,cls,parent=body)=>{const el=doc.createElement(tag);el.className=cls;parent.append(el);return el};
    const math=(el,t)=>global.P4FPaperMath?global.P4FPaperMath.render(el,t):el.textContent=t;
    for(const b of blocks(fields,rows,mode)){
      if(b.kind==='question'){group=make('div','question-block');const line=make('div','question',group);make('strong','number',line).textContent=b.number+'.';math(make('p','stem',line),b.text)}
      else if(b.kind==='options'){const grid=make('div','options',group);grid.style.gridTemplateColumns='repeat('+b.columns+', minmax(0,1fr))';b.options.forEach(t=>math(make('div','option',grid),t))}
      else if(['answer','body'].includes(b.kind))math(make('p',b.kind,group||body),b.text);
      else {group=null;math(make(b.kind==='title'?'h1':b.kind==='section'?'h2':'div',b.kind),b.text)}
    }
  }
  function pdfFromJpegs(pages,W,H){
    if(!pages.length)throw Error('No pages to export.');
    const parts=[],offsets=[0];let length=0;
    const push=b=>{if(typeof b==='string')b=utf8(b);parts.push(b);length+=b.length};
    push('%PDF-1.4\n%Physics4Fun\n');
    const obj=(id,segments)=>{offsets[id]=length;push(id+' 0 obj\n');segments.forEach(push);push('\nendobj\n')};
    const ids=pages.map((_,i)=>3+i*3);
    obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] >>']);
    pages.forEach((jpeg,i)=>{
      const id=ids[i],pW=595.28,pH=841.89;
      obj(id,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pW+' '+pH+'] /Resources << /XObject << /Im '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>']);
      obj(id+1,['<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream']);
      const commands='q\n'+pW+' 0 0 '+pH+' 0 0 cm\n/Im Do\nQ\n';
      obj(id+2,['<< /Length '+utf8(commands).length+' >>\nstream\n'+commands+'endstream']);
    });
    const xref=length;push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
    for(let i=1;i<offsets.length;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
    push('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    return new Blob(parts,{type:'application/pdf'});
  }
  function file(fields,rows,mode,format){
    const blob=format==='docx'?docx(fields,rows,mode):pdf(fields,rows,mode);
    return new File([blob],filename(fields,mode,format),{type:blob.type});
  }
  function download(file){
    const href=URL.createObjectURL(file),a=document.createElement('a');
    a.href=href;a.download=file.name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(href),30000);
  }
  global.P4FPaperExport={blocks,docx,pdf,printLayout,pdfFromJpegs,file,download,filename};
})(globalThis);






