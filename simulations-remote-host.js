(()=>{'use strict';
let session=null,starting=null,adapter=null,dialogOpen=false;
const $=id=>document.getElementById(id);
let feedbackTimer;function status(t,error=false){clearTimeout(feedbackTimer);const box=$('remoteFeedback');box.textContent=t;box.hidden=!t;box.dataset.error=String(error);if(t)feedbackTimer=setTimeout(()=>box.hidden=true,7000)}
async function start(){
 if(session&&!session.closed)return session;if(starting)return starting;
 const context=window.P4FSimAuth.remoteContext();if(!context||!context.host)throw Error('Only an approved Admin or Teacher can host a classroom remote.');
 starting=(async()=>{await import('/remote-access.js?v=15');const created=await window.P4FRemoteAccess.createHost({...context,path:'/simulation-remote.html',state:()=>adapter.state(),apply:cmd=>adapter.apply(cmd),onPending:()=>open(),onEnded:message=>{session=null;$('simulationRemote').textContent='Remote';$('legacyRemote').textContent='Remote';status(message||'Session ended')}});if(!window.P4FSimAuth.remoteContext()?.host){await created.stop();throw Error('Account access ended.')}session=created;$('simulationRemote').textContent='Remote •';$('legacyRemote').textContent='Remote •';status('');return created})().finally(()=>starting=null);return starting;
}
async function end(){const s=session;if(s&&!s.closed)await s.stop();session=null;$('simulationRemote').textContent='Remote';$('legacyRemote').textContent='Remote'}
async function open(){if(!window.P4FSimAuth.remoteContext()?.host){status('Sign in with an approved Admin or Teacher account to host a remote.',true);return}if(dialogOpen)return;dialogOpen=true;try{await import('/remote-pairing.js?v=15');window.P4FRemotePairing.open({title:'Simulation remote',start,stop:end,qr:window.P4FSimulationQR})}catch(e){status(e.message||'Unable to open remote',true)}finally{dialogOpen=false}}
function install(value){adapter=value;$('simulationRemote').onclick=open;$('legacyRemote').onclick=open;window.P4FSimAuth.subscribe(s=>{if((s.status!=='allowed'||!window.P4FSimAuth.remoteContext()?.host)&&session)end().catch(()=>{})});window.addEventListener('pagehide',()=>{if(session)end().catch(()=>{})})}
window.P4FSimulationRemoteHost={install,open,publish:()=>session?.publish?.()};
})();
