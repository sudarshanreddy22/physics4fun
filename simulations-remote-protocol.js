/* Simulation commands are constrained to the published experiment and its controls. */
((g)=>{'use strict';
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function parameterValue(p,v){
 if(!p||!finite(v))return undefined;
 if(p.values)return Number.isInteger(v)&&v>=0&&v<p.values.length?p.values[v]:undefined;
 if(!finite(p.min)||!finite(p.max)||p.min>p.max||!finite(p.step)||p.step<=0)return undefined;
 return Number(clamp(p.min+Math.round((v-p.min)/p.step)*p.step,p.min,p.max).toFixed(8));
}
function command(state,cmd){
 if(!state||!cmd||cmd.experiment!==state.experiment||!state.experiment)return null;
 if(cmd.kind==='angle'){
  const i=cmd.index;if(!Number.isInteger(i)||i<0||i>=state.parameters.length)return null;
  const p=state.parameters[i];
  if(p.type==='action')return cmd.value===1?{type:'action',index:i}:null;
  const v=parameterValue(p,cmd.value);return v===undefined?null:{type:'parameter',index:i,value:v};
 }
 if(cmd.kind==='rotation'&&state.rotation&&[0,1].includes(cmd.index)&&finite(cmd.value))return {type:'rotation',index:cmd.index,value:clamp(cmd.value,cmd.index===0?-180:-85,cmd.index===0?180:85)};
 if(cmd.kind==='mode'&&state.actions.some(a=>a.key===cmd.action))return {type:'mode',action:cmd.action};
 return null;
}
const api={parameterValue,command,clamp};if(typeof module!=='undefined')module.exports=api;else g.P4FSimulationRemoteProtocol=api;
})(typeof window!=='undefined'?window:globalThis);
