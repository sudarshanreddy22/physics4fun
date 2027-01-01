/* Reuse the Physics4Fun Firebase account. Fail closed until account is verified. */
(()=>{'use strict';
let state={status:'checking',user:null},listeners=new Set(),auth,methods,db,firestore,seq=0,unwatch=null;
function publish(status,user=null,role=null){state={status,user,role};for(const fn of listeners)fn(state)}
const permitted=(role,p)=>role==='school'?p?.status==='active':p?.status==='active'&&['student','teacher'].includes(p.role)&&(p.role!=='student'||!!(p.grade&&p.board));
async function verify(user){const version=++seq;if(unwatch){unwatch();unwatch=null}if(!user){publish('visitor');return}if(state.user?.uid!==user.uid)publish('checking',user);
 try{const token=await user.getIdTokenResult();if(version!==seq)return;if(token.claims.admin===true){publish('allowed',user,'admin');return}
 let role='school',ref=firestore.doc(db,'schools',user.uid),snap=await firestore.getDocFromServer(ref);if(!snap.exists()){role='user';ref=firestore.doc(db,'users',user.uid);snap=await firestore.getDocFromServer(ref)}if(version!==seq)return;
 const check=s=>publish(s.exists()&&permitted(role,s.data())?'allowed':'denied',user,role==='school'?'school':s.data()?.role||null);check(snap);
 unwatch=firestore.onSnapshot(ref,{includeMetadataChanges:true},s=>{if(version===seq&&!s.metadata.fromCache)check(s)},()=>{if(version===seq)publish('error',user)});
 }catch{if(version===seq)publish('error',user)}
}
window.P4FSimAuth={getState:()=>state,remoteContext(){if(state.status!=='allowed'||!state.user||!auth||!firestore)return null;return {sdk:firestore,db,auth,authSDK:methods,user:state.user,host:['admin','teacher'].includes(state.role)}},subscribe(fn){listeners.add(fn);fn(state);return()=>listeners.delete(fn)},refresh(){if(!auth)return false;verify(auth.currentUser);return true},async signOut(){if(auth){await window.P4FAccountActivity?.flush(window.P4FAccountActivity.record('sign-out','Sign-out requested'));await methods.signOut(auth)}}};
(async()=>{try{const [app,a,fs]=await Promise.all([import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')]);methods=a;firestore=fs;const instance=app.getApps().length?app.getApp():app.initializeApp({apiKey:"AIzaSyA_aey0TuHl3aAOnt820wnp-Hzf4vardB4",authDomain:"physics4fun-eea28.firebaseapp.com",projectId:"physics4fun-eea28",appId:"1:614636504026:web:7d7ede9c97276a8fe336e3"});auth=a.getAuth(instance);db=fs.getFirestore(instance);a.onIdTokenChanged(auth,verify,()=>publish('error'));}catch{publish('error')}})();
})();
