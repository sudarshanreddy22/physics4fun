/* Shared CSV import validation. No spreadsheet formulas, passwords or role overrides. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P4FBulkCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const boards=['CBSE','AP State','CBSE with IIT Foundation','CISCE Cambridge','CISCE Cambridge with IIT Foundation','AP State with IIT Foundation','ICSE with IIT Foundation','Cambridge with IIT Foundation','ICSE','State Board'];
const genders=['Male','Female','Other','Prefer not to say'];
const headers={student:['name','email','board','grade','gender','mobile'],teacher:['name','email','gender','mobile']};
const maxRows=200;
function roles(actor){return actor==='admin'||actor==='school'?['student','teacher']:actor==='teacher'?['student']:[]}
function csvLine(values){return values.map(v=>{let s=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(',')}
function csv(rows){return '\ufeff'+rows.map(csvLine).join('\r\n')}
function parseCSV(text){
 if(typeof text!=='string'||text.length>256000)throw Error('Choose a CSV file smaller than 256 KB.');
 text=text.replace(/^\ufeff/,'');const records=[];let row=[],value='',quoted=false,closed=false;
 const push=()=>{row.push(value);value='';closed=false;};
 const end=()=>{push();if(row.some(v=>v.trim()))records.push(row);row=[];if(records.length>maxRows+1)throw Error('Maximum '+maxRows+' non-empty rows per upload.');};
 for(let i=0;i<text.length;i++){const c=text[i];
  if(quoted){if(c==='"'){if(text[i+1]==='"'){value+='"';i++;}else{quoted=false;closed=true;}}else value+=c;continue;}
  if(c===','||c==='\t'){push();continue;}
  if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;end();continue;}
  if(closed)throw Error('Unexpected text after a quoted field.');
  if(c==='"'){if(value)throw Error('Unexpected quote in a field.');quoted=true;}else value+=c;
 }
 if(quoted)throw Error('Unclosed quoted field.');if(value||row.length||closed)end();
 return records;
}
function validate(raw,kind){
 const out={},errors=[];
 if(!headers[kind]||!raw||typeof raw!=='object'||Array.isArray(raw))return {data:{},errors:['Invalid row or role.']};
 const value=k=>typeof raw[k]==='string'?raw[k].trim():'';
 out.name=value('name');out.email=value('email').toLowerCase();
 if(!out.name||out.name.length>100||/[\u0000-\u001f]/.test(out.name))errors.push('Enter a valid name (1–100 characters).');
 if(/@example\.(com|org|net)$/.test(out.email))errors.push('Replace the sample email with a real address.');
 if(out.email.length>254||!/^([^\s@]+)@([^\s@.]+\.)+[^\s@.]+$/.test(out.email))errors.push('Valid individual email required.');
 if(kind==='student'){out.board=value('board');out.grade=value('grade');if(!boards.includes(out.board))errors.push('Choose a supported board.');if(!/^(?:[1-9]|1[0-2])$/.test(out.grade))errors.push('Class must be 1–12.');}
 const gender=value('gender'),mobile=value('mobile');if(gender){if(!genders.includes(gender))errors.push('Invalid gender.');else out.gender=gender;}
 if(mobile){if(!/^\d{10}$/.test(mobile))errors.push('Mobile must be 10 digits.');else out.mobile=mobile;}
 return {data:out,errors};
}
function read(text,kind){
 const [head,...records]=parseCSV(text);if(!head||!records.length)throw Error('Include a header and at least one record.');
 const cols=head.map(s=>s.trim().toLowerCase());const required=kind==='student'?['name','email','board','grade']:['name','email'];
 if(!headers[kind]||new Set(cols).size!==cols.length||cols.some(c=>!headers[kind].includes(c))||required.some(c=>!cols.includes(c)))throw Error('Column names must match the selected sample template.');
 const seen=new Set();
 return records.map((cells,index)=>{const raw=Object.fromEntries(cols.map((c,i)=>[c,cells[i]||''])),row=validate(raw,kind);if(cells.length!==cols.length)row.errors.push('Column count does not match header.');if(row.data.email&&seen.has(row.data.email))row.errors.push('Duplicate email in this upload.');seen.add(row.data.email);return {number:index+2,...row};});
}
function sample(kind){return csv([headers[kind],kind==='student'?['Sample Student','student@example.com','CBSE','6','','']:['Sample Teacher','teacher@example.com','','']])}
return {boards,genders,headers,maxRows,roles,csv,parseCSV,validate,read,sample};
});
