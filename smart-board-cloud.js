/* Reuses Physics4Fun's shared consent-based remote transport. */
(()=>{
'use strict';let servicePromise,session=null;
async function service(){if(servicePromise)return servicePromise;servicePromise=(async()=>{let modules;for(const [base,files] of [['https://www.gstatic.com/firebasejs/11.10.0/',['firebase-app.js','firebase-auth.js','firebase-firestore.js']],['https://cdn.jsdelivr.net/npm/firebase@11.10.0/',['app/+esm','auth/+esm','firestore/+esm']]]){try{modules=await Promise.race([Promise.all(files.map(f=>import(base+f))),new Promise((_,reject)=>setTimeout(()=>reject(Error('Firebase SDK timeout')),8500))]);break}catch{}}if(!modules)throw Error('Firebase SDK unavailable. Check internet access and reopen in your signed-in browser.');const [appSDK,authSDK,dbSDK]=modules,app=appSDK.getApps().length?appSDK.getApp():appSDK.initializeApp({apiKey:"AIzaSyA_aey0TuHl3aAOnt820wnp-Hzf4vardB4",authDomain:"physics4fun-eea28.firebaseapp.com",projectId:"physics4fun-eea28",appId:"1:614636504026:web:7d7ede9c97276a8fe336e3"}),auth=authSDK.getAuth(app);await Promise.race([auth.authStateReady(),new Promise((_,reject)=>setTimeout(()=>reject(Error('Sign-in restoration timed out')),12000))]);return {auth,db:dbSDK.getFirestore(app),sdk:dbSDK,authSDK}})().catch(e=>{servicePromise=null;throw e});return servicePromise}
async function account(){return (await service()).auth.currentUser}
async function access(){if(!window.P4FRemoteAccess)await import('/remote-access.js?v=15');return window.P4FRemoteAccess}
async function stop(){const previous=session;if(previous){await previous.stop();if(session===previous)session=null}}
async function host(board){
 if(session&&!session.closed)return session;
 const {auth,db,sdk,authSDK}=await service(),user=auth.currentUser;
 if(!user)throw Error('Sign in to Physics4Fun as a teacher or administrator first.');
 session=await (await access()).createHost({sdk,db,auth,authSDK,user,state:board.state,apply:cmd=>board.apply(cmd),path:'smart-board-remote.html',onPending:()=>window.P4FNext?.openRemote(),onEnded:()=>{session=null}});
 return session;
}
async function connect(sessionId,onState,onError,onStatus=()=>{}){
 const {auth,db,sdk,authSDK}=await service(),user=auth.currentUser;
 return (await access()).connect({sdk,db,auth,authSDK,user,id:sessionId,onState,onError,onStatus,deck:value=>value==='smart-board'});
}
window.P4FBoardCloud={service,account,host,stop,connect,qr:url=>window.P4FBoardQR(url)};
})();
