/* Interactive, question-specific number models for Grade 6 Prime Time.
   No network requests or external services. Each instance owns its controls. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.P4FPrimeTimeLab=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const lcm=(a,b)=>a/gcd(a,b)*b;
  const commonFactor=nums=>nums.reduce(gcd);
  const commonMultiple=nums=>nums.reduce(lcm);
  const factors=n=>{const list=[];for(let i=1;i*i<=n;i++)if(n%i===0){list.push(i);if(i*i!==n)list.push(n/i);}return list.sort((a,b)=>a-b);};
  const primeFactors=n=>{const list=[];for(let i=2;i*i<=n;i++)while(n%i===0){list.push(i);n/=i;}if(n>1)list.push(n);return list;};
  const pairs=n=>factors(n).filter(d=>d*d<=n).map(d=>[d,n/d]);
  const isPrime=n=>n>1&&factors(n).length===2;
  const classification=n=>n===1?'Neither prime nor composite':isPrime(n)?'Prime':'Composite';
  const sumDigits=n=>String(n).split('').reduce((s,d)=>s+Number(d),0);
  const rem=(n,d)=>((n%d)+d)%d;
  const checkMultiple=(n,nums,offset=0)=>nums.map(d=>({divisor:d,adjusted:n-offset,quotient:Math.floor((n-offset)/d),remainder:rem(n-offset,d)}));
  const cycleEvents=(nums,end)=>Array.from(new Set([0,end,...nums.flatMap(n=>Array.from({length:Math.floor(end/n)},(_,i)=>(i+1)*n))])).sort((a,b)=>a-b);
  const combinations=(min,max)=>min.reduce((acc,lo,i)=>acc.flatMap(list=>Array.from({length:max[i]-lo+1},(_,j)=>[...list,lo+j])),[[]]);
  const unitText=u=>u?' '+u:'';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  const append=(parent,...children)=>{children.forEach(child=>parent.append(child));return parent;};
  const chip=(text,cls='')=>el('span','ptl-chip '+cls,text);
  const label=(text)=>el('div','ptl-label',text);
  const result=(message,status='info')=>el('div','ptl-result ptl-'+status,message);
  const equation=text=>el('div','ptl-equation',text);
  const button=(text,fn,cls='')=>{const b=el('button','ptl-button '+cls,text);b.type='button';b.addEventListener('click',fn);return b;};
  const selectButtons=(values,selected,fn)=>{
    const row=el('div','ptl-choices');
    values.forEach((value,i)=>{const b=button(String(value),()=>fn(i));b.setAttribute('aria-pressed',String(i===selected));row.append(b);});
    return row;
  };
  const strip=(values,cls='')=>append(el('div','ptl-strip'),...values.map(v=>chip(v,cls)));
  const visual=(title,...children)=>append(el('section','ptl-visual'),label(title),...children);
  const selectedIndex=(host,key,length)=>Math.min(host.state[key]||0,length-1);
  function candidates(host,values,render){
    const index=selectedIndex(host,'index',values.length);
    append(host.body,selectButtons(values,index,i=>{host.state.index=i;host.draw();}),render(values[index],index));
  }
  function factorPanel(n,mode,host){
    const fs=factors(n),ps=primeFactors(n),fp=pairs(n);
    const panel=el('div','ptl-panels');
    if(mode==='rectangle'){
      const index=selectedIndex(host,'pair',fp.length),pair=fp[index];
      const shape=el('div','ptl-tile-grid');shape.style.setProperty('--cols',pair[1]);shape.style.setProperty('--rows',pair[0]);shape.style.setProperty('--ratio',pair[1]+'/'+pair[0]);shape.style.maxWidth=Math.min(300,180*pair[1]/pair[0])+'px';
      append(panel,visual('Choose rows × columns',selectButtons(fp.map(p=>p.join(' × ')),index,i=>{host.state.pair=i;host.draw();}),shape,equation(pair[0]+' × '+pair[1]+' = '+n),result(fp.length+' different arrangements (rotations counted once).','pass')));
      return panel;
    }
    append(panel,visual('Positive factors ('+fs.length+')',strip(fs),equation(fp.map(pair=>pair.join(' × ')).join('   ·   '))),visual('Prime factorization',strip(ps.length?ps:['No prime factors'],'ptl-prime'),equation(ps.length?n+' = '+ps.join(' × '):'1 has no prime factors.'),result(classification(n)+(mode==='distinct'?' · '+new Set(ps).size+' distinct prime factors':''),
      isPrime(n)||mode==='distinct'?'pass':'info')));
    if(mode==='digits'){
      const ds=sumDigits(n);append(panel,visual('Digit sum',equation(String(n).split('').join(' + ')+' = '+ds),result(classification(ds)+' digit sum',isPrime(ds)?'pass':'info')));
    }
    if(mode==='perfect'){
      const proper=fs.filter(x=>x!==n),sum=proper.reduce((s,d)=>s+d,0);append(panel,visual('Proper factors',equation(proper.join(' + ')+' = '+sum),result(sum===n?n+' is a perfect number.':sum+' ≠ '+n+'; not a perfect number.',sum===n?'pass':'fail')));
    }
    return panel;
  }
  function renderFactor(host,lab){candidates(host,lab.nums,n=>factorPanel(n,lab.mode,host));}
  function renderCases(host,lab){
    candidates(host,lab.cases.map(c=>c.label),(_,i)=>{
      const c=lab.cases[i];return visual('Explore '+c.label,equation(c.equation),
        result(c.detail,c.status||'info'));
    });
  }
  function renderDivisibility(host,lab){
    candidates(host,lab.nums,n=>{
      const panel=el('div','ptl-panels');
      lab.divisors.forEach(d=>{
        const r=rem(n,d),q=Math.floor(n/d);
        let rule='';
        if(d===3||d===9)rule='Digit sum: '+String(n).split('').join(' + ')+' = '+sumDigits(n);
        if(d===4)rule='Last two digits: '+String(n).slice(-2);
        if(d===5||d===10)rule='Units digit: '+String(n).slice(-1);
        append(panel,visual('Test divisibility by '+d,rule?equation(rule):el('span'),
          equation(n+' = '+d+' × '+q+' + '+r),result(r===0?'Exact division (remainder 0)':'Remainder '+r,r===0?'pass':'fail')));
      });
      return panel;
    });
  }
  function renderMultiples(host,lab){
    const offset=lab.offset||0,nums=lab.nums;
    candidates(host,lab.candidates,n=>{
      const checks=checkMultiple(n,nums,offset),valid=checks.every(c=>c.remainder===0);
      const panel=el('div','ptl-panels');
      if(nums.length>1)append(panel,visual('Common-multiple spacing',equation('LCM('+nums.join(', ')+') = '+commonMultiple(nums))));
      if(offset)append(panel,visual('Adjusted total',equation(n+(offset>0?' − ':' + ')+Math.abs(offset)+' = '+(n-offset))));
      const rows=el('div','ptl-divs');
      checks.forEach(c=>append(rows,append(el('div','ptl-div-row'),
        chip('÷ '+c.divisor,'ptl-prime'),el('span','ptl-div-equation',c.adjusted+' = '+c.divisor+' × '+c.quotient+' + '+c.remainder),chip('R '+c.remainder,c.remainder===0?'ptl-pass':'ptl-fail'))));
      append(panel,rows,result(valid?(n+unitText(lab.unit)+' satisfies '+(offset?'all adjusted divisions.':'every division exactly.')):'At least one division leaves a remainder.',valid?'pass':'fail'));
      return panel;
    });
  }
  function groupBar(n,d,kind){
    const isBoxes=kind==='boxes',count=isBoxes?d:Math.floor(n/d),r=n%d;
    const bar=el('div','ptl-group-bar');
    if(count){
      const whole=el('div','ptl-whole');whole.style.flex=String(n-r);
      const segmentCount=Math.max(1,count);whole.style.setProperty('--segments',segmentCount);
      if(segmentCount<=18)for(let i=0;i<segmentCount;i++)whole.append(el('span','ptl-segment',isBoxes?String(Math.floor(n/d)):String(d)));
      else whole.classList.add('ptl-many-segments');
      bar.append(whole);
    }
    if(r){const tail=el('div','ptl-remainder',String(r));tail.style.flex=String(r);bar.append(tail);}
    return bar;
  }
  function tileModel(nums,d,unit){
    const [w,h]=nums,cols=Math.floor(w/d),rows=Math.floor(h/d);
    const rw=w%d,rh=h%d;
    const box=el('div','ptl-floor');box.style.aspectRatio=w+'/'+h;box.style.maxWidth=Math.min(280,180*w/h)+'px';
    const area=el('div','ptl-tile-grid');area.style.maxWidth='none';area.style.setProperty('--cols',Math.max(1,cols));area.style.setProperty('--rows',Math.max(1,rows));area.style.width=(cols*d/w*100)+'%';area.style.height=(rows*d/h*100)+'%';
    area.style.aspectRatio='auto';if(cols&&rows)box.append(area);
    if(rw){const s=el('span','ptl-cut ptl-cut-right');s.style.width=(rw/w*100)+'%';box.append(s);}
    if(rh){const s=el('span','ptl-cut ptl-cut-bottom');s.style.height=(rh/h*100)+'%';box.append(s);}
    const p=visual('Floor · '+w+' × '+h+unitText(unit),box,equation(cols+' columns × '+rows+' rows = '+(cols*rows)+' whole tiles'));
    if(rw||rh)p.append(result('Uncovered strips: '+rw+unitText(unit)+' along length, '+rh+unitText(unit)+' along width.','fail'));
    return p;
  }
  function renderGroups(host,lab){
    const {nums,kind,labels,unit}=lab;
    candidates(host,lab.candidates,d=>{
      const panel=el('div','ptl-panels'),valid=nums.every(n=>n%d===0),best=commonFactor(nums);
      if(kind==='tiles')panel.append(tileModel(nums,d,unit));
      else nums.forEach((n,i)=>{
        const q=Math.floor(n/d),r=n%d;
        const description=kind==='boxes'?d+' boxes × '+q+' per box':kind==='jumps'?q+' jumps × '+d+unitText(unit):q+' groups × '+d+unitText(unit);
        append(panel,visual(labels[i]+' · '+n+unitText(unit),groupBar(n,d,kind),equation(description+(r?' + '+r+' left over':'')),result(r?'Remainder '+r:'No remainder',r?'fail':'pass')));
      });
      let msg;
      if(!valid)msg='Not an exact fit for every quantity.';
      else if(nums.length===1)msg='All items fit with no remainder.';
      else if(d===best)msg='Exact fit for all — '+d+unitText(kind==='boxes'?'boxes':unit)+' is the greatest common factor.';
      else msg='Exact fit, but '+d+' is smaller than the greatest common factor ('+best+').';
      panel.append(result(msg,valid?'pass':'fail'));
      return panel;
    });
  }
  function renderCycles(host,lab){
    const {nums,end,labels,unit}=lab,events=cycleEvents(nums,end);
    const idx=selectedIndex(host,'tick',events.length),t=events[idx],period=commonMultiple(nums);
    const controls=el('div','ptl-actions');
    const advance=()=>{if(!host.body.isConnected){host.pause();return;}if(host.state.tick>=events.length-1){host.pause();host.draw();return;}host.state.tick=(host.state.tick||0)+1;host.draw();if(host.state.tick>=events.length-1){host.pause();host.draw();}};
    const previous=button('← Back',()=>{host.pause();host.state.tick=Math.max(0,idx-1);host.draw();});previous.disabled=idx===0;
    const next=button('Next event →',()=>{host.pause();advance();});next.disabled=idx===events.length-1;
    const play=button(host.timer?'Pause':'▶ Play',()=>{
      if(host.timer){host.pause();host.draw();return;}
      if(idx===events.length-1)host.state.tick=0;
      host.timer=setInterval(advance,420);host.draw();
    },'ptl-primary');
    const reset=button('↻ Reset',()=>{host.pause();host.state.tick=0;host.draw();});
    append(controls,previous,next,play,reset);
    const slider=el('input','ptl-slider');slider.type='range';slider.min='0';slider.max=String(events.length-1);slider.value=String(idx);slider.setAttribute('aria-label','Advance to an elapsed-time or landing event');slider.addEventListener('change',()=>{host.pause();host.state.tick=Number(slider.value);host.draw();});
    const timeline=el('div','ptl-timeline');
    labels.forEach((name,i)=>{
      const interval=nums[i],row=el('div','ptl-track-row'),track=el('div','ptl-track');const progress=el('span','ptl-track-progress');progress.style.width=(100*t/end)+'%';track.append(progress);
      if(lab.range){const band=el('span','ptl-target-range');band.style.left=(lab.range[0]/end*100)+'%';band.style.width=((lab.range[1]-lab.range[0])/end*100)+'%';track.append(band);}
      for(let event=0;event<=end;event+=interval){
        const dot=el('span','ptl-dot'+(event<=t?' ptl-seen':'')+(event===t?' ptl-now':'')+(event%period===0?' ptl-common':''));
        dot.style.left=(event/end*100)+'%';dot.title=String(event)+unitText(unit);if(event===lab.target)dot.classList.add('ptl-target');track.append(dot);
      }
      append(row,el('div','ptl-track-label',name+' · every '+interval+unitText(unit)),track,el('div','ptl-track-value',Math.floor(t/interval)+' '+({lap:'laps',jump:'jumps',ring:'rings',departure:'departures',light:'changes',check:'checks',clap:'calls'}[lab.kind]||'intervals')+' completed after start'+(t%interval===0?' · event now':'')));timeline.append(row);
    });
    const now=el('div','ptl-cycle-heading');
    let current='Position / elapsed: '+t+unitText(unit);
    if(lab.clockStart!==undefined){
      const seconds=unit==='s'?lab.clockStart+t:(lab.clockStart+t)*60;
      const hour=Math.floor(seconds/3600)%24,minute=Math.floor(seconds/60)%60,sec=seconds%60;
      current=(hour%12||12)+':'+String(minute).padStart(2,'0')+(unit==='s'?':'+String(sec).padStart(2,'0'):'')+' '+(hour>=12?'PM':'AM')+' · elapsed '+t+unitText(unit);
    }
    append(now,el('strong','',current),el('span','','0 → '+end+unitText(unit)));
    const commonList=Array.from({length:Math.floor(t/period)+1},(_,i)=>i*period);
    append(host.body,now,timeline,slider,controls,visual('Shared events reached',strip(commonList.map(v=>v+unitText(unit)),'ptl-prime'),equation('LCM = '+period+unitText(unit))),result(t===lab.target?(lab.countStart?'Target reached; '+commonList.length+' joint checks so far (including start).':'Target reached: all coincide at '+t+unitText(unit)+'.'):t===0?'All begin together.':t%period===0?'All schedules coincide at '+t+unitText(unit)+'.':'Not all schedules coincide at this position.',t%period===0?'pass':'info'));
  }
  function renderRange(host,lab){
    const {lo,hi,mode}=lab,values=Array.from({length:hi-lo+1},(_,i)=>lo+i);
    const stage=host.state.stage||0;
    const isMatching=n=>mode==='prime'?isPrime(n):mode==='square'?Number.isInteger(Math.sqrt(n)):n%5===0;
    const reveal=()=>{
      host.state.stage=mode==='prime'?Math.min(stage+1,4):1;host.draw();
    };
    const screen=el('div','ptl-number-grid');
    const excluded=n=>[2,3,5].slice(0,stage).some(p=>n!==p&&n%p===0);
    values.forEach(n=>{
      const b=button(String(n),()=>{host.state.number=n;host.draw();},'ptl-number');
      if((mode==='prime'?stage>=4:stage>=1)&&isMatching(n))b.classList.add('ptl-match');
      if(mode==='prime'&&excluded(n))b.classList.add('ptl-crossed');
      if(host.state.number===n)b.setAttribute('aria-pressed','true');else b.setAttribute('aria-pressed','false');
      screen.append(b);
    });
    const nextLabel=mode==='prime'?['Cross out multiples of 2','Cross out multiples of 3','Cross out multiples of 5','Highlight remaining primes','All primes shown'][stage]:mode==='square'?'Highlight squares':'Highlight multiples of 5';
    const next=button(nextLabel,reveal,'ptl-primary');next.disabled=mode==='prime'?stage>=4:stage>=1;
    append(host.body,screen,append(el('div','ptl-actions'),next,button('↻ Reset',()=>{host.state={};host.draw();})));
    const selected=host.state.number;
    if(selected!==undefined){
      if(mode==='five')host.body.append(visual('Factors of 5 in '+selected,strip(primeFactors(selected).filter(n=>n===5)),result(primeFactors(selected).filter(n=>n===5).length+' factor(s) of 5','info')));
      else host.body.append(visual('Factor pairs of '+selected,equation(pairs(selected).map(pair=>pair.join(' × ')).join('   ·   ')),result(factors(selected).length+' positive factors · '+(mode==='prime'?classification(selected):isMatching(selected)?'Perfect square':'Not a perfect square'),isMatching(selected)?'pass':'info')));
    }
    if((mode==='prime'?stage>=4:stage>=1)){
      const match=values.filter(isMatching);
      const total=mode==='five'?match.flatMap(primeFactors).filter(n=>n===5).length:match.length;
      host.body.append(result(mode==='five'?total+' factors of 5 in 25! (25 contributes 2).':total+' highlighted numbers: '+match.join(', '),'pass'));
    }
  }
  const treeDepth=node=>node.length===1?0:1+Math.max(...node.slice(1).map(treeDepth));
  const treeLeaves=node=>node.length===1?[node[0]]:node.slice(1).flatMap(treeLeaves);
  function renderTree(host,lab){
    const max=treeDepth(lab.tree),stage=host.state.stage||0;
    const shown=(node,depth)=>{
      const wrapper=el('div','ptl-tree-node');
      const visible=lab.bottomUp?node.length===1||depth>=max-stage:depth<=stage;
      const value=el('div','ptl-node'+(node.length===1&&visible?' ptl-leaf':''),visible?String(node[0]):'?');
      wrapper.append(value);
      if(node.length>1&&(lab.bottomUp||depth<=stage)){const children=el('div','ptl-tree-children');node.slice(1).forEach(n=>children.append(shown(n,depth+1)));wrapper.append(children);}
      return wrapper;
    };
    const canvas=el('div','ptl-tree');canvas.append(shown(lab.tree,0));
    const next=button('Reveal next branch',()=>{host.state.stage=Math.min(max,stage+1);host.draw();},'ptl-primary');next.disabled=stage>=max;
    append(host.body,canvas,append(el('div','ptl-actions'),next,button('Reveal all',()=>{host.state.stage=max;host.draw();}),button('↻ Reset',()=>{host.state.stage=0;host.draw();})));
    if(stage>=max){
      const leaves=treeLeaves(lab.tree);append(host.body,visual('Prime leaves',strip(leaves,'ptl-prime'),equation(leaves.join(' × ')+' = '+lab.tree[0]),result(lab.targetLabel||'Prime-factor sum = '+leaves.reduce((a,b)=>a+b,0)+' · '+leaves.length+' prime factors counting repeats.','pass')));
    }
  }
  function renderGrid(host,lab){
    const m=lab.matrix,cols=m[0].length,rows=m.length,cellCount=rows*cols;
    const revealed=host.state.revealed||[];
    const grid=el('div','ptl-product-grid');grid.style.setProperty('--grid-cols',cols+1);
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const i=r*cols+c,shown=revealed.includes(i);
        const b=button(shown?String(m[r][c]):'?',()=>{if(!shown){host.state.revealed=[...revealed,i];host.draw();}},'ptl-cell');
        b.setAttribute('aria-label','Row '+(r+1)+', column '+(c+1)+(shown?': '+m[r][c]:', reveal prime'));grid.append(b);
      }
      const complete=Array.from({length:cols},(_,c)=>r*cols+c).every(i=>revealed.includes(i));
      grid.append(chip('× = '+m[r].reduce((a,b)=>a*b,1),complete?'ptl-pass':'ptl-prime'));
    }
    for(let c=0;c<cols;c++){
      const complete=Array.from({length:rows},(_,r)=>r*cols+c).every(i=>revealed.includes(i));
      grid.append(chip('× = '+m.reduce((a,row)=>a*row[c],1),complete?'ptl-pass':'ptl-prime'));
    }
    grid.append(el('span'));
    append(host.body,grid,append(el('div','ptl-actions'),button('Reveal next',()=>{const next=Array.from({length:cellCount},(_,i)=>i).find(i=>!revealed.includes(i));if(next!==undefined){host.state.revealed=[...revealed,next];host.draw();}},'ptl-primary'),button('↻ Reset',()=>{host.state.revealed=[];host.draw();})),
      result(revealed.length===cellCount?(lab.targetLabel||'All row and column products match.'):'Tap an unknown cell to reveal its prime entry.',revealed.length===cellCount?'pass':'info'));
  }
  function renderVenn(host,lab){
    const fn=lab.mode==='prime'?n=>[...new Set(primeFactors(n))]:factors;
    const a=fn(lab.nums[0]),b=fn(lab.nums[1]),shared=a.filter(v=>b.includes(v)),onlyA=a.filter(v=>!b.includes(v)),onlyB=b.filter(v=>!a.includes(v));
    const regions=[onlyA,shared,onlyB],titles=[lab.nums[0]+' only','Shared',lab.nums[1]+' only'];
    const idx=host.state.index??1,diagram=el('div','ptl-venn');
    regions.forEach((group,i)=>{const r=el('button','ptl-venn-region ptl-region-'+i);r.type='button';r.setAttribute('aria-pressed',String(i===idx));const cap=el('strong','',titles[i]);append(r,cap,strip(group,i===1?'ptl-pass':''));r.addEventListener('click',()=>{host.state.index=i;host.draw();});diagram.append(r);});
    append(host.body,diagram,result(titles[idx]+': '+regions[idx].join(', '),idx===1?'pass':'info'));
  }
  function renderPowers(host,lab){
    const powers=host.state.powers||lab.min.slice();
    const row=el('div','ptl-powers');
    lab.primes.forEach((prime,i)=>{
      const values=Array.from({length:lab.max[i]-lab.min[i]+1},(_,j)=>lab.min[i]+j);
      append(row,visual('Exponent of '+prime,selectButtons(values,powers[i]-lab.min[i],j=>{host.state.powers=powers.slice();host.state.powers[i]=values[j];host.draw();})));
    });
    const product=powers.reduce((n,p,i)=>n*lab.primes[i]**p,1);
    const all=combinations(lab.min,lab.max).map(ps=>ps.reduce((n,p,i)=>n*lab.primes[i]**p,1)).sort((a,b)=>a-b);
    append(host.body,row,equation(powers.map((p,i)=>lab.primes[i]+'^'+p).join(' × ')+' = '+product),visual('Possible factors ('+all.length+')',append(el('div','ptl-strip'),...all.map(v=>chip(v,v===product?'ptl-pass':'')))),result('Total exponent combinations = '+lab.min.map((lo,i)=>lab.max[i]-lo+1).join(' × ')+' = '+all.length,'pass'));
  }
  function renderPalindrome(host,lab){
    const a=host.state.a??1,b=host.state.b??2;
    const controls=el('div','ptl-actions');
    ['A','B'].forEach((name,i)=>{
      const inp=el('input','ptl-digit');inp.type='number';inp.min=i===0?'1':'0';inp.max='9';inp.value=i===0?a:b;inp.setAttribute('aria-label','Digit '+name);inp.addEventListener('change',()=>{const val=Math.max(i===0?1:0,Math.min(9,Math.trunc(Number(inp.value)||0)));host.state[name.toLowerCase()]=val;host.draw();});const labEl=el('label','ptl-digit-label',name+' ');labEl.append(inp);controls.append(labEl);
    });
    const n=1000*a+110*b+a;
    append(host.body,controls,visual('ABBA',append(el('div','ptl-strip'),chip(a,'ptl-prime'),chip(b),chip(b,'ptl-prime'),chip(a)),equation('('+a+' + '+b+') − ('+b+' + '+a+') = 0'),result(n+' = 11 × '+n/11+'; divisible by 11.','pass')));
  }
  const renderers={factor:renderFactor,cases:renderCases,divisibility:renderDivisibility,multiples:renderMultiples,groups:renderGroups,cycles:renderCycles,range:renderRange,tree:renderTree,grid:renderGrid,venn:renderVenn,powers:renderPowers,palindrome:renderPalindrome};
  function markup(q){
    if(!q||!q.primeLab)return '';
    return '<div class="p4f-prime-lab" data-prime-lab="'+esc(JSON.stringify(q.primeLab))+'"></div>';
  }
  function mount(container){
    if(!container||container.primeLabInstance)return;
    const lab=JSON.parse(container.dataset.primeLab);
    if(!renderers[lab.type])return;
    const title=el('div','ptl-title','Interactive simulation');
    const prompt=el('p','ptl-prompt',lab.prompt);
    const body=el('div','ptl-body');
    const host={state:{},timer:null,body,pause(){if(this.timer!==null){clearInterval(this.timer);this.timer=null;}},
      draw(){
        const old=document.activeElement,hadFocus=body.contains(old);
        const controls=hadFocus?Array.from(body.querySelectorAll('button,input')):[];
        const index=controls.indexOf(old);
        body.replaceChildren();renderers[lab.type](this,lab);
        // Keep keyboard focus on the equivalent control after a model redraw.
        if(hadFocus&&index>=0){const next=body.querySelectorAll('button,input')[index];if(next&&!next.disabled)next.focus({preventScroll:true});}
      }};
    container.primeLabInstance=host;
    container.addEventListener('click',e=>e.stopPropagation());
    const reset=button('Reset',()=>{host.pause();host.state={};host.draw();},'ptl-reset');
    const header=el('div','ptl-header');append(header,title,reset);
    append(container,header,prompt,body);host.draw();
  }
  function unmount(container){
    // Host may be reopened on navigation. Stop any timer without losing the user's selected control.
    if(container?.primeLabInstance){const host=container.primeLabInstance;if(host.timer!==null){host.pause();host.draw();}}
  }
  return {markup,mount,unmount,gcd,lcm,commonFactor,commonMultiple,factors,primeFactors,pairs,isPrime,classification,sumDigits,checkMultiple,cycleEvents,combinations,treeLeaves,treeDepth,types:Object.keys(renderers)};
});
