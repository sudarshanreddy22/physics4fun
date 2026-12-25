(()=>{'use strict';
const $=id=>document.getElementById(id),auth=window.P4FSimAuth;
let connection=null,state=null,signature='',started=false,closed=false;
function status(message,error=false){$('status').textContent=message;$('status').classList.toggle('remote-error',error)}
function clear(){state=null;signature='';for(const id of ['experiment','controls','rotation','results'])$(id).hidden=true}
function fail(message){clear();status(message,true);$('signIn').hidden=false;connection?.disconnect();connection=null;closed=true}
function send(command){if(!connection?.ready||!state?.experiment)return;connection.send({...command,experiment:state.experiment}).catch(e=>status(e.message,true))}
function make(tag,txt){const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;return node}
function render(s){if(closed)return;state=s;status('Connected');$('signIn').hidden=true;$('experiment').hidden=false;$('name').textContent=s.title||'Choose an experiment on the classroom screen';
 const sig=JSON.stringify([s.experiment,(s.parameters||[]).map(({label,type,min,max,step,values})=>({label,type,min,max,step,values})),(s.actions||[]).map(a=>a.key)]);
 if(sig!==signature){signature=sig;$('parameters').replaceChildren();$('actions').replaceChildren();
 for(const a of s.actions||[]){const b=make('button',a.label);b.className='button secondary';b.dataset.key=a.key;b.onclick=()=>send({kind:'mode',action:a.key});$('actions').append(b)}
 for(const [i,p] of (s.parameters||[]).entries()){if(p.type==='action'){const b=make('button',p.label);b.className='button secondary';b.dataset.index=i;b.onclick=()=>send({kind:'angle',index:i,value:1});$('parameters').append(b);continue}
 const l=make('label'),head=make('span',p.label),out=make('output');head.append(out);let inp;
 if(p.values){inp=make('select');p.values.forEach((v,k)=>inp.append(new Option(String(v),k)))}else{inp=make('input');inp.type='range';inp.min=p.min;inp.max=p.max;inp.step=p.step}
 inp.dataset.index=i;inp.setAttribute('aria-label',p.label);inp.oninput=()=>{out.textContent=p.values?p.values[+inp.value]:inp.value};inp.onchange=()=>send({kind:'angle',index:i,value:+inp.value});l.append(head,inp);$('parameters').append(l)}
 }
 for(const a of s.actions||[]){const b=[...$('actions').children].find(b=>b.dataset.key===a.key);if(b){b.textContent=a.label;if(a.active!==undefined)b.setAttribute('aria-pressed',String(a.active));else b.removeAttribute('aria-pressed')}}
 for(const [i,p] of (s.parameters||[]).entries()){const e=$('parameters').querySelector('[data-index="'+i+'"]');if(!e)continue;if(p.type==='action'){e.textContent=p.label;continue}if(document.activeElement!==e){e.value=p.value;e.oninput()}}
 $('controls').hidden=!(s.parameters||[]).length;$('rotation').hidden=!s.rotation;
 if(s.rotation){for(const [id,v] of [['yaw',s.rotation.yaw],['pitch',s.rotation.pitch]]){const el=$(id);if(document.activeElement!==el)el.value=v;$(id+'Out').textContent=el.value+'°'}}
 $('results').hidden=!(s.results||[]).length;$('readouts').replaceChildren(...(s.results||[]).map(row=>{const [k,v]=Array.isArray(row)?row:[row.label,row.value];const d=make('div',k);d.append(make('strong',v));return d}));
}
for(const [id,i] of [['yaw',0],['pitch',1]]){$(id).oninput=()=>$(id+'Out').textContent=$(id).value+'°';$(id).onchange=()=>send({kind:'rotation',index:i,value:+$(id).value})}
$('disconnect').onclick=()=>{closed=true;connection?.disconnect();connection=null;clear();status('Disconnected')};
$('signIn').href='/?mode=signin&next='+encodeURIComponent(location.pathname+location.search+location.hash);
auth.subscribe(async s=>{if(closed)return;if(s.status==='checking')return;if(s.status!=='allowed'){fail(s.status==='visitor'?'Sign in and reopen the pairing link.':'Unable to verify your account.');return}if(started)return;started=true;try{const ctx=auth.remoteContext();if(!ctx)throw Error('Account verification unavailable');await import('/remote-access.js?v=15');if(closed)return;connection=await window.P4FRemoteAccess.connect({...ctx,id:location.hash.slice(1),deck:d=>d==='physics4fun-simulation',onState:render,onError:fail,onStatus:status});if(closed)connection.disconnect()}catch(e){fail(e.message)}});
})();
