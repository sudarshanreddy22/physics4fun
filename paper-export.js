/* Self-contained, browser-only Physics4Fun paper exports. No external services. */
(function(global){
  'use strict';
  const enc=new TextEncoder();
  const utf8=s=>enc.encode(s);
  const clean=s=>String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,'');
  const xml=s=>clean(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const marks=n=>n+' '+(Number(n)===1?'mark':'marks');
  const count=list=>list.length+' questions  •  '+marks(list.reduce((n,q)=>n+Number(q.marks||0),0));

  function blocks(fields,rows,mode='paper'){
    const result=[],groups=new Map();
    rows.forEach(q=>{
      const id=String(q.section??'A')+'|'+String(q.sectionName??q.type);
      if(!groups.has(id))groups.set(id,{section:q.section??'A',name:q.sectionName??q.type,rows:[]});
      groups.get(id).rows.push(q);
    });
    const ordered=[...groups.values()].sort((a,b)=>String(a.section).localeCompare(String(b.section)));
    const add=(kind,text)=>result.push({kind,text:clean(text)});
    function part(answers){
      add('title',answers?'Answer key & worked solutions':(fields.exam||fields.kind||'Question paper'));
      if(answers&&fields.exam)add('subtitle',fields.exam);
      add('meta',[fields.board,fields.grade?'Grade '+fields.grade:'',fields.subject,fields.level].filter(Boolean).join('  •  '));
      if(fields.topics)add('meta',fields.topics);
      add('meta',count(rows));
      let i=0;
      ordered.forEach(g=>{
        const prefix=fields.board==='IIT Foundation'?'':'Section '+g.section+' — ';
        add('section',prefix+g.name+'  ('+count(g.rows)+')');
        g.rows.forEach(q=>{
          add('question',(++i)+'.  '+q.type+'  ['+marks(q.marks)+']');
          add('body',q.question);
          if(answers){add('answer','Answer: '+q.answer);add('body',q.solution);}
        });
      });
    }
    if(mode==='solutions')part(true);
    else {part(false);if(mode==='both'){add('pagebreak','');part(true)}}
    return result;
  }
  function filename(fields,mode,extension){
    const name=[fields.board,fields.grade?'Grade-'+fields.grade:'',fields.subject,fields.topics||fields.exam,mode==='solutions'?'Solutions':mode==='both'?'Paper-and-Solutions':fields.kind||'Question-Paper'].filter(Boolean).join('-');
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
    title:{size:36,bold:true,align:'center',color:'33205C',before:0,after:140},
    subtitle:{size:26,bold:true,align:'center',color:'33205C',before:0,after:120},
    meta:{size:22,align:'center',color:'474151',before:0,after:70},
    section:{size:25,bold:true,color:'33205C',before:220,after:90,keep:true},
    question:{size:23,bold:true,color:'202020',before:150,after:50,keep:true},
    body:{size:23,color:'202020',before:0,after:90},
    answer:{size:23,bold:true,color:'33205C',before:65,after:65,keep:true}
  };
  function docx(fields,rows,mode){
    const paras=blocks(fields,rows,mode).map(b=>{
      if(b.kind==='pagebreak')return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
      const s=styles[b.kind]||styles.body;
      const text=b.text.split(/\r?\n/).map(x=>'<w:t xml:space="preserve">'+xml(x)+'</w:t>').join('<w:br/>');
      return '<w:p><w:pPr>'+ (s.keep?'<w:keepNext/>':'')+(b.kind==='body'&&b.text.length<850?'<w:keepLines/>':'') +'<w:spacing w:before="'+s.before+'" w:after="'+s.after+'" w:line="276" w:lineRule="auto"/>'+(s.align?'<w:jc w:val="'+s.align+'"/>':'')+'</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri"/>'+(s.bold?'<w:b/>':'')+'<w:color w:val="'+s.color+'"/><w:sz w:val="'+s.size+'"/><w:szCs w:val="'+s.size+'"/></w:rPr>'+text+'</w:r></w:p>';
    }).join('');
    return zip({
      '[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
      '_rels/.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
      'word/document.xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+paras+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="1000" w:bottom="900" w:left="1000" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr></w:body></w:document>'
    });
  }

  // Wrap paragraph text using the browser font so Unicode physics symbols survive.
  function wrap(ctx,text,max){
    const lines=[];
    for(const paragraph of clean(text).split(/\r?\n/)){
      if(!paragraph.trim()){lines.push('');continue}
      let line='';
      for(const word of paragraph.trim().split(/\s+/)){
        const next=line?line+' '+word:word;
        if(ctx.measureText(next).width<=max){line=next;continue}
        if(line){lines.push(line);line=''}
        if(ctx.measureText(word).width<=max){line=word;continue}
        let chunk='';
        for(const c of Array.from(word)){
          if(chunk&&ctx.measureText(chunk+c).width>max){lines.push(chunk);chunk=c}else chunk+=c;
        }
        line=chunk;
      }
      lines.push(line);
    }
    return lines;
  }
  // Raster PDF: print-ready 150 dpi A4 pages, with Unicode and long text wrapping.
  // The DOCX alternative remains fully editable and searchable.
  function pdf(fields,rows,mode){
    const W=1240,H=1754,M=88,BOTTOM=H-100;
    const pages=[];let canvas,ctx,y,pageNumber=0;
    function newPage(){
      canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
      ctx=canvas.getContext('2d');if(!ctx)throw Error('PDF rendering is unavailable on this device.');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.textBaseline='top';y=76;pageNumber++;
    }
    function finish(){
      if(!canvas)return;
      ctx.fillStyle='#7b718a';ctx.font='18px Arial, sans-serif';ctx.textAlign='center';ctx.fillText('Physics4Fun  •  '+pageNumber,W/2,H-55);
      const encoded=canvas.toDataURL('image/jpeg',.93).split(',')[1];
      if(!encoded)throw Error('PDF page could not be rendered.');
      const raw=atob(encoded);pages.push(Uint8Array.from(raw,c=>c.charCodeAt(0)));canvas.width=canvas.height=1;
    }
    const fontFor=s=>(s.bold?'700 ':'400 ')+Math.round(s.size*1.04)+'px Arial, "Noto Sans", sans-serif';
    const all=blocks(fields,rows,mode);
    newPage();
    function heightOf(block){
      const style=styles[block.kind]||styles.body;
      ctx.font=fontFor(style);
      return Math.round(style.before/8)+wrap(ctx,block.text,W-2*M).length*Math.ceil(style.size*1.4)+Math.round(style.after/8);
    }
    function questionHeight(index){
      let h=0;
      for(let j=index;j<all.length;j++){
        if(j>index&&['question','section','pagebreak','title'].includes(all[j].kind))break;
        h+=heightOf(all[j]);
      }
      return h;
    }
    for(let i=0;i<all.length;i++){
      const b=all[i];
      if(b.kind==='pagebreak'){finish();newPage();continue}
      const s=styles[b.kind]||styles.body,lh=Math.ceil(s.size*1.4),before=Math.round(s.before/8),after=Math.round(s.after/8);
      ctx.font=fontFor(s);
      const lines=wrap(ctx,b.text,W-2*M);
      // Keep ordinary questions and their options together where they fit on one page.
      const full=b.kind==='question'?questionHeight(i):b.kind==='section'&&all[i+1]?.kind==='question'?heightOf(b)+questionHeight(i+1):0;
      const reserve=full&&full<=BOTTOM-76?full-before:s.keep?Math.min(lines.length*lh+60,BOTTOM-100):lh;
      if(y+before+reserve>BOTTOM){finish();newPage()}
      y+=before;
      for(const line of lines){
        if(y+lh>BOTTOM){finish();newPage()}
        ctx.font=fontFor(s);ctx.fillStyle='#'+s.color;ctx.textAlign=s.align==='center'?'center':'left';
        ctx.fillText(line,s.align==='center'?W/2:M,y);
        y+=lh;
      }
      y+=after;
    }
    finish();
    return pdfFromJpegs(pages,W,H);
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
  global.P4FPaperExport={blocks,docx,pdf,pdfFromJpegs,file,download,filename};
})(globalThis);
