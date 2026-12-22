/* Device-local board lifecycle and classroom dictionary. No cloud credentials required. */
(() => {
  'use strict';
  const dlg=$('dlg'),list=$('library'),sort=$('sort'),heading=dlg.querySelector('h3');
  const head=document.createElement('div');head.className='sb-files-head';heading.before(head);head.append(heading);
  const controls=document.createElement('div');controls.className='sb-file-actions';head.append(controls);
  const button=(label,fn,parent,style='')=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.title=label;b.className=style;b.onclick=fn;parent.append(b);return b};
  const search=document.createElement('input');search.className='sb-file-query';search.type='search';search.placeholder='Find a board';search.setAttribute('aria-label','Find a board');list.before(search);
  let trash=false;
  // Store tombstones alongside active files in one atomic localStorage value.
  function persist(next){const previous=boards;try{localStorage.setItem(key,JSON.stringify(next));boards=next;window.P4FBoardWorkspace?.filesChanged(next,previous);return true}catch{status('Storage unavailable or full — no file change made');return false}}
  save=function(){board.name=$('name').value.trim()||'Untitled';board.updated=Date.now();delete board.deletedAt;const next={...boards,[board.id]:clone(board)};if(persist(next))status('Saved locally')};
  $('save').onclick=save;$('name').onchange=save;
  function recycleBoard(id,confirmed=false){
    const b=boards[id];if(!b||b.deletedAt)return false;
    if(!confirmed)return false;
    const current=board.id===id?clone(board):clone(b);
    current.name=board.id===id?$('name').value.trim()||'Untitled':b.name;current.deletedAt=Date.now();
    if(!persist({...boards,[id]:current}))return false;
    if(board.id===id)load(fresh());status('Moved to recycle bin');return true;
  }
  function restoreBoard(id){const b=boards[id];if(!b?.deletedAt)return false;const next={...boards,[id]:{...b,updated:Date.now()}};delete next[id].deletedAt;if(!persist(next))return false;status('Restored '+b.name);return true}
  function purgeBoard(id,confirmed=false){const b=boards[id];if(!b?.deletedAt)return false;if(!confirmed)return false;const next={...boards};delete next[id];if(!persist(next))return false;status('Permanently deleted');return true}
  window.P4FBoardFiles={recycle:recycleBoard,restore:restoreBoard,purge:purgeBoard};
  const count=()=>Object.values(boards).filter(b=>b.deletedAt).length;
  const toggle=button('Recycle bin',()=>{trash=!trash;search.value='';render()},controls);
  const empty=button('Empty bin',async()=>{const n=count();if(!n)return;if(!await P4FBoardPopups.confirm({title:'Empty recycle bin?',message:'Permanently delete '+n+' board'+(n===1?'':'s')+'? This cannot be undone.',action:'Delete forever'}))return;const next=Object.fromEntries(Object.entries(boards).filter(([,b])=>!b.deletedAt));if(persist(next)){status('Recycle bin emptied');render()}},controls);
  function render(){
    heading.textContent=trash?'Recycle bin':'My boards';toggle.textContent=trash?'My boards':'Recycle bin ('+count()+')';empty.hidden=!trash||!count();list.replaceChildren();
    const term=search.value.trim().toLowerCase(),order=sort.value;let all=Object.values(boards).filter(b=>!!b.deletedAt===trash&&String(b.name).toLowerCase().includes(term));
    all.sort((a,b)=>order==='az'?a.name.localeCompare(b.name):order==='za'?b.name.localeCompare(a.name):order==='pages'?b.pages.length-a.pages.length:trash?b.deletedAt-a.deletedAt:(b.updated||0)-(a.updated||0));
    if(!all.length){const msg=document.createElement('div');msg.className='sb-file-empty';msg.textContent=term?'No matching boards':trash?'Recycle bin is empty':'No saved boards yet';list.append(msg);return}
    for(const b of all){
      const row=document.createElement('div');row.className='boardRow';list.append(row);
      const open=document.createElement(trash?'div':'button');open.className='boardOpen';if(!trash){open.type='button';open.onclick=()=>{save();load(boards[b.id]||b);dlg.close()}}
      const ico=document.createElement('span');ico.className='boardFileIcon';ico.innerHTML=window.P4FBoardIcons.svg(trash?'restore':'file');
      const info=document.createElement('span'),name=document.createElement('strong'),sub=document.createElement('small');name.textContent=b.name;sub.textContent=b.pages.length+' '+(b.pages.length===1?'page':'pages')+' · '+(trash?'Deleted ':'Edited ')+new Date((trash?b.deletedAt:b.updated)||Date.now()).toLocaleString();info.append(name,sub);open.append(ico,info);row.append(open);
      if(trash){
        button('Restore',()=>{if(restoreBoard(b.id))render()},row);
        const del=button('Delete forever',async()=>{if(await P4FBoardPopups.confirm({title:'Permanently delete board?',message:'Delete '+b.name+' forever? This cannot be undone.',action:'Delete forever'})&&purgeBoard(b.id,true))render()},row,'iconButton');iconize(del,'trash')
      }else{
        const del=button('Move '+b.name+' to recycle bin',async()=>{if(await P4FBoardPopups.confirm({title:'Move to recycle bin?',message:'You can restore '+b.name+' later.',action:'Recycle'})&&recycleBoard(b.id,true))render()},row,'iconButton');iconize(del,'trash')
      }
    }
  }
  const openFiles=bin=>{trash=bin;search.value='';render();if(!dlg.open)dlg.showModal()};
  $('saved').onclick=()=>openFiles(false);sort.onchange=render;search.oninput=render;
  const bar=document.querySelector('.filebar');
  paths.trash=paths.clear;paths.dictionary='M3 4h8l1 3 1-3h8v17h-8l-1-3-1 3H3z M6 9h3m-3 4h3m6-4h3m-3 4h3';
  const trashBtn=button('Recycle bin',()=>openFiles(true),bar,'iconButton');iconize(trashBtn,'trash');$('saved').after(trashBtn);
  // Offline educational definitions are original and remain available without a network.
  const glossary={
    'acceleration':['Physics','Rate of change of velocity with time. SI unit: m/s².'],
    'velocity':['Physics','Displacement per unit time in a specified direction.'],
    'speed':['Physics','Distance travelled per unit time.'],
    'distance':['Physics','Total length of the path travelled.'],
    'displacement':['Physics','Change in position from the initial point to the final point, including direction.'],
    'force':['Physics','A push or pull that can change the motion or shape of an object.'],
    'inertia':['Physics','Tendency of an object to resist a change in its state of motion.'],
    'momentum':['Physics','Product of mass and velocity; a vector quantity.'],
    'friction':['Physics','Contact force that opposes relative sliding or the tendency to slide between surfaces.'],
    'tension':['Physics','Pulling force transmitted through a taut string, rope or cable.'],
    'mass':['Physics','Measure of an object’s inertia. SI unit: kilogram.'],
    'weight':['Physics','Gravitational force acting on an object. Near Earth, W = mg.'],
    'work':['Physics','Energy transferred by a force acting through a displacement: W = Fs cos θ.'],
    'energy':['Physics','Capacity to do work or transfer heat. SI unit: joule.'],
    'power':['Physics','Rate at which work is done or energy is transferred. SI unit: watt.'],
    'pressure':['Physics','Normal force per unit area. SI unit: pascal.'],
    'density':['Physics','Mass per unit volume.'],
    'gravity':['Physics','Attractive interaction between objects with mass.'],
    'buoyancy':['Physics','Upward force exerted by a fluid on an immersed object.'],
    'frequency':['Physics','Number of complete oscillations per second. SI unit: hertz.'],
    'amplitude':['Physics','Maximum displacement of an oscillating quantity from its equilibrium value.'],
    'wavelength':['Physics','Distance between successive points of a wave that are in the same phase.'],
    'oscillation':['Physics','Repeated motion or variation about an equilibrium value.'],
    'reflection':['Physics','Return of a wave into its original medium after meeting a boundary.'],
    'refraction':['Physics','Change of direction of a wave caused by a change in its speed between media.'],
    'dispersion':['Physics','Separation of components of a wave according to wavelength.'],
    'current':['Physics','Rate of flow of electric charge through a cross-section.'],
    'voltage':['Physics','Energy transferred per unit charge between two points.'],
    'resistance':['Physics','Ratio of potential difference to current across a conductor at a specified condition.'],
    'magnetism':['Physics','Physical phenomena associated with magnetic fields and magnetic forces.'],
    'conduction':['Physics','Transfer of thermal energy through matter without bulk motion of that matter.'],
    'convection':['Physics','Heat transfer associated with bulk motion of a fluid.'],
    'radiation':['Physics','Transfer of energy by electromagnetic waves, including through empty space.'],
    'vector':['Mathematics / Physics','A quantity with magnitude and direction, such as velocity.'],
    'scalar':['Mathematics / Physics','A quantity specified by magnitude alone, such as temperature.'],
    'fraction':['Mathematics','A representation of a number as a ratio of two integers, with a nonzero denominator.'],
    'ratio':['Mathematics','Comparison of two quantities of the same or compatible units by division.'],
    'percentage':['Mathematics','A proportion expressed per hundred.'],
    'exponent':['Mathematics','A number indicating a power, such as 3 in 2³.'],
    'prime number':['Mathematics','A whole number greater than 1 with exactly two positive divisors: 1 and itself.'],
    'equation':['Mathematics','A mathematical statement that two expressions are equal.'],
    'variable':['Mathematics','A symbol representing a value that may vary or be unknown.'],
    'perimeter':['Mathematics','Total length of the boundary of a plane figure.'],
    'area':['Mathematics','Measure of the size of a two-dimensional region.'],
    'volume':['Mathematics','Measure of the space occupied by a three-dimensional region.'],
    'hypotenuse':['Mathematics','Side opposite the right angle in a right triangle.'],
    'mean':['Mathematics','Arithmetic average: the sum of values divided by their number.'],
    'median':['Mathematics','Middle value of ordered data; for an even count, the mean of the two middle values.'],
    'mode':['Mathematics','Most frequently occurring value in a data set.'],
    'atom':['Chemistry','Smallest unit of an element retaining its chemical identity.'],
    'molecule':['Chemistry','A group of atoms joined by chemical bonds.'],
    'element':['Chemistry','Substance whose atoms all have the same number of protons.'],
    'compound':['Chemistry','Substance containing two or more elements chemically combined in fixed proportions.'],
    'mixture':['Chemistry','Combination of substances not chemically combined into a single substance.'],
    'solution':['Chemistry','Homogeneous mixture of two or more substances.'],
    'acid':['Chemistry','Substance that can donate protons or, in the Lewis sense, accept an electron pair.'],
    'base':['Chemistry','Substance that can accept protons or, in the Lewis sense, donate an electron pair.'],
    'catalyst':['Chemistry','Substance that changes reaction rate without being consumed overall.'],
    'cell':['Biology','Basic structural and functional unit of life.'],
    'photosynthesis':['Biology','Process by which photosynthetic organisms use light energy to make organic compounds.'],
    'respiration':['Biology','Cellular processes that release usable energy from nutrients.'],
    'tissue':['Biology','Group of cells organized to perform related functions.'],
    'organ':['Biology','Body structure made of tissues working together for particular functions.'],
    'ecosystem':['Biology / Geography','Living organisms and their physical environment interacting as a system.'],
    'biodiversity':['Biology / Geography','Variety of life at genetic, species and ecosystem levels.'],
    'habitat':['Biology','Natural environment in which an organism lives.'],
    'continent':['Geography','One of the major land regions of Earth.'],
    'latitude':['Geography','Angular distance north or south of the equator.'],
    'longitude':['Geography','Angular distance east or west of the prime meridian.'],
    'equator':['Geography','Imaginary line around Earth at zero degrees latitude.'],
    'climate':['Geography','Long-term patterns of weather in a region.'],
    'weather':['Geography','Atmospheric conditions at a place and time.'],
    'democracy':['Civics','Form of government in which political authority comes from the people.'],
    'constitution':['Civics','Fundamental rules and principles defining a government and its powers.'],
    'noun':['English','Word that names a person, place, thing or idea.'],
    'verb':['English','Word that expresses an action, occurrence or state.'],
    'adjective':['English','Word that describes or modifies a noun or pronoun.'],
    'adverb':['English','Word that modifies a verb, adjective, another adverb or a clause.'],
    'synonym':['English','Word with a similar meaning to another word.'],
    'antonym':['English','Word with a meaning opposite to another word.'],
    'algorithm':['Computer Science','Finite, well-defined series of steps for solving a problem.'],
    'program':['Computer Science','Instructions written for a computer to execute.'],
    'data':['Computer Science','Recorded facts or values that can be processed or interpreted.'],
    'software':['Computer Science','Programs and related instructions that enable a computer to perform tasks.'],
    'hardware':['Computer Science','Physical parts of a computer system.']
  };
  const dict=document.createElement('dialog');dict.className='sb-dictionary';dict.setAttribute('aria-label','Dictionary');dict.innerHTML='<div class="libHead"><strong>Dictionary</strong><button type="button" aria-label="Close dictionary">×</button></div><form><input type="search" required maxlength="80" list="sb-glossary-terms" placeholder="Enter an English word or academic term" aria-label="Dictionary word"><button class="sb-primary" type="submit">Search</button></form><datalist id="sb-glossary-terms"></datalist><article aria-live="polite">Search a word, or choose an offline academic term.</article><small>Offline academic glossary · General English lookup uses Free Dictionary API when online.</small>';
  document.body.append(dict);const input=dict.querySelector('input'),result=dict.querySelector('article');
  for(const term of Object.keys(glossary).sort()){const opt=document.createElement('option');opt.value=term;dict.querySelector('datalist').append(opt)}
  dict.querySelector('.libHead button').onclick=()=>dict.close();
  const db=button('Dictionary',()=>{dict.showModal();input.focus()},bar,'iconButton');iconize(db,'dictionary');$('insert').after(db);
  let generation=0;
  function wrapWords(text,limit){const out=[];for(const para of text.split('\n')){let line='';for(const word of para.split(/\s+/)){if(line.length+word.length+1>limit&&line){out.push(line);line=word}else line+=(line?' ':'')+word}if(line)out.push(line)}return out}
  function addDefinition(word,definition,source){
    snapshot();const width=Math.max(22,Math.floor((c.clientWidth-100)/9));const lines=wrapWords(word+': '+definition+(source?'\n'+source:''),Math.min(70,width));
    const ink=['Black','Green'].includes(p().bg)?'#ffffff':$('color').value;const screenX=16,screenY=Math.max(100,document.querySelector('header').getBoundingClientRect().bottom+28);
    lines.forEach((line,i)=>p().items.push({type:'text',points:[{x:(screenX-ox)/zoom,y:(screenY+i*23-oy)/zoom}],text:line,color:ink,width:Math.max(1,3.6/zoom)}));choose('select');change();dict.close()
  }
  function showResult(word,def,details=[],sourceLabel='',sourceUrls=[]){
    result.replaceChildren();let h=document.createElement('h4');h.textContent=word;result.append(h);const p0=document.createElement('p');p0.textContent=def;result.append(p0);
    for(const line of details){const p=document.createElement('p');p.textContent=line;result.append(p)}
    if(sourceLabel){let note=document.createElement('small');note.textContent=sourceLabel;result.append(note);for(const url of sourceUrls.slice(0,3)){if(!/^https:\/\//i.test(url))continue;let a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=' Source ';note.append(a)}}
    const actions=document.createElement('div');actions.className='dict-actions';result.append(actions);
    button('Insert on board',()=>addDefinition(word,def,sourceLabel.startsWith('Offline')?'':sourceLabel),actions,'sb-primary');
    if('speechSynthesis' in window)button('Pronounce',()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='en-IN';speechSynthesis.speak(u)},actions);
    button('Copy definition',async()=>{try{await navigator.clipboard.writeText(word+': '+def);status('Definition copied')}catch{status('Copy unavailable')}},actions)
  }
  dict.querySelector('form').onsubmit=async e=>{
    e.preventDefault();const word=input.value.trim().toLowerCase(),g=++generation;if(!word)return;
    if(Object.hasOwn(glossary,word)){const [subject,definition]=glossary[word];showResult(word,definition,[subject],'Offline academic glossary');return}
    if(!/^[a-z][a-z '\-]{0,79}$/.test(word)){result.textContent='Enter an English word or academic term.';return}
    result.textContent='Looking up '+word+'…';
    try{const res=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word),{signal:AbortSignal.timeout(10000)});if(g!==generation)return;if(!res.ok){result.textContent=res.status===404?'No dictionary entry found. Try another spelling.':'Online dictionary is unavailable. Try an offline term.';return}const data=await res.json();if(g!==generation)return;const first=data[0],meanings=first?.meanings||[],defs=meanings.flatMap(m=>(m.definitions||[]).slice(0,2).map(d=>({part:m.partOfSpeech,...d}))).filter(d=>d.definition);if(!defs.length){result.textContent='No definition found.';return}
      const d=defs[0],details=[first.phonetic?('Pronunciation: '+first.phonetic):'',...defs.slice(1,5).map(x=>x.part+': '+x.definition),d.example?'Example: '+d.example:'',d.synonyms?.length?'Synonyms: '+d.synonyms.slice(0,8).join(', '):'',d.antonyms?.length?'Antonyms: '+d.antonyms.slice(0,8).join(', '):''].filter(Boolean);
      showResult(first.word||word,d.part+': '+d.definition,details,'Free Dictionary API'+(first.license?.name?' · '+first.license.name:''),[...(first.sourceUrls||[]),first.license?.url||''])
    }catch{if(g===generation)result.textContent='Online lookup unavailable. Offline academic terms still work.'}
  };
})();

