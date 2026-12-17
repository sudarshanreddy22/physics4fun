/* References stay in memory, and are sent only on an AI request. */
(function(g){
  'use strict';
  const MAX_FILES=6,MAX_BYTES=2500000,MAX_TEXT=48000;
  const mime={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'};
  const office={docx:/^word\/(document|header\d+|footer\d+)\.xml$/,pptx:/^ppt\/slides\/slide\d+\.xml$/,xlsx:/^xl\/(sharedStrings|worksheets\/sheet\d+)\.xml$/};
  const dec=new TextDecoder();
  async function unzipText(buffer,pattern){
    const bytes=new Uint8Array(buffer),v=new DataView(buffer);let end=-1;
    for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(v.getUint32(i,true)===0x06054b50){end=i;break}
    if(end<0)throw Error('Invalid Office document.');
    const count=v.getUint16(end+10,true);let offset=v.getUint32(end+16,true),total=0;const parts=[];
    if(count>2000)throw Error('Document contains too many entries.');
    for(let i=0;i<count;i++){
      if(v.getUint32(offset,true)!==0x02014b50)throw Error('Invalid Office document.');
      const flags=v.getUint16(offset+8,true),method=v.getUint16(offset+10,true),size=v.getUint32(offset+20,true),raw=v.getUint32(offset+24,true),n=v.getUint16(offset+28,true),extra=v.getUint16(offset+30,true),comment=v.getUint16(offset+32,true),local=v.getUint32(offset+42,true);
      const name=dec.decode(bytes.subarray(offset+46,offset+46+n));offset+=46+n+extra+comment;
      if(!pattern.test(name))continue;
      if((flags&1)||![0,8].includes(method)||raw>2000000||total+raw>4000000)throw Error('Office file is encrypted or contains too much content.');
      if(v.getUint32(local,true)!==0x04034b50)throw Error('Invalid document entry.');
      const start=local+30+v.getUint16(local+26,true)+v.getUint16(local+28,true);
      if(start+size>bytes.length)throw Error('Invalid document entry size.');
      let data=bytes.subarray(start,start+size);
      if(method===8){
        const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),chunks=[];let length=0;
        for(;;){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>raw||length>2000000){await reader.cancel();throw Error('Office document is too large.')}chunks.push(value)}
        data=new Uint8Array(length);let at=0;for(const c of chunks){data.set(c,at);at+=c.length}
      }
      total+=data.length;
      const doc=new DOMParser().parseFromString(dec.decode(data),'application/xml');
      if(doc.querySelector('parsererror'))throw Error('Invalid Office XML.');
      const texts=[...doc.getElementsByTagName('*')].filter(e=>e.localName==='t'||e.localName==='v').map(e=>e.textContent);
      parts.push({name,text:texts.join(' ')});
    }
    return parts.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})).map(p=>p.text).join('\n');
  }
  async function read(file){
    if(file.size>MAX_BYTES)throw Error(file.name+': maximum 2.5 MB.');
    const ext=file.name.split('.').pop().toLowerCase(),buffer=await file.arrayBuffer();
    if(mime[ext]){
      const bytes=new Uint8Array(buffer);let binary='';
      for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
      return {name:file.name,bytes:file.size,mimeType:mime[ext],data:btoa(binary)};
    }
    let text;
    if(office[ext])text=await unzipText(buffer,office[ext]);
    else if(['txt','md','csv','tsv','json','html','htm','xml'].includes(ext)){
      text=dec.decode(buffer);
      if(['html','htm'].includes(ext)){const doc=new DOMParser().parseFromString(text,'text/html');doc.querySelectorAll('script,style').forEach(e=>e.remove());text=doc.body.textContent;}
    }else throw Error(file.name+': unsupported format. Convert to PDF, DOCX or text.');
    if(!text.trim())throw Error(file.name+': no readable text. Export scanned content as PDF.');
    if(text.length>MAX_TEXT)throw Error(file.name+': too much extracted text. Attach a shorter excerpt.');
    return {name:file.name,bytes:file.size,text};
  }
  function payload(files,notes='',analysis=''){
    if(files.length>MAX_FILES||files.reduce((n,f)=>n+f.bytes,0)>MAX_BYTES)throw Error('Attach up to 6 files, 2.5 MB combined.');
    const source=[notes,...files.filter(f=>f.text).map(f=>'Reference: '+f.name+'\n'+f.text),analysis?'Reference analysis: '+analysis:''].filter(Boolean).join('\n\n');
    if(source.length>MAX_TEXT)throw Error('References and notes exceed 48,000 characters. Remove some content.');
    return {source,references:files.filter(f=>f.data).map(({mimeType,data})=>({mimeType,data}))};
  }
  g.P4FReferences={read,payload,MAX_FILES,MAX_BYTES,MAX_TEXT};
})(globalThis);
