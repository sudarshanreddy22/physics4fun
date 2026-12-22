/* Google Drive: staff-scoped session with optional server-side offline authorization. */
(function(g){
  'use strict';
  const SCOPE='https://www.googleapis.com/auth/drive.file';
  let libraries=null;
  const load=src=>new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src=src;script.async=true;
    const timer=setTimeout(()=>failed(),15000);
    function failed(){clearTimeout(timer);script.remove();reject(Error('Google Drive libraries could not load. Check your connection and retry.'))}
    script.onload=()=>{clearTimeout(timer);resolve()};script.onerror=failed;document.head.append(script);
  });
  function loadLibraries(){
    if(g.google?.accounts?.oauth2&&g.google?.picker)return Promise.resolve();
    if(libraries)return libraries;
    libraries=Promise.all([
      g.google?.accounts?.oauth2?Promise.resolve():load('https://accounts.google.com/gsi/client'),
      g.gapi?Promise.resolve():load('https://apis.google.com/js/api.js')
    ]).then(()=>new Promise((resolve,reject)=>{
      if(g.google?.picker){resolve();return}
      g.gapi.load('picker',{callback:resolve,onerror:()=>reject(Error('Google folder picker failed to load.')),timeout:15000,ontimeout:()=>reject(Error('Google folder picker timed out.'))});
    })).then(()=>{if(!g.google?.accounts?.oauth2||!g.google?.picker)throw Error('Google Drive libraries are unavailable.')});
    libraries.catch(()=>{libraries=null});return libraries;
  }
  function validConfig(c){return !!(c&&typeof c.clientId==='string'&&c.clientId.endsWith('.apps.googleusercontent.com')&&typeof c.apiKey==='string'&&c.apiKey&&/^\d+$/.test(String(c.projectNumber)))}
  async function upload(file,token,folder){
    if(!folder?.id)throw Error('Choose a Google Drive folder first.');
    const boundary='p4f-'+crypto.randomUUID(),metadata={name:file.name,mimeType:file.type,parents:[folder.id]};
    const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(metadata)+'\r\n--'+boundary+'\r\nContent-Type: '+file.type+'\r\n\r\n',file,'\r\n--'+boundary+'--\r\n'],{type:'multipart/related; boundary='+boundary});
    const response=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,name,webViewLink',{method:'POST',headers:{Authorization:'Bearer '+token},body,signal:AbortSignal.timeout(60000)});
    if(response.status===401){const err=Error('Google Drive access expired. Reconnect your account and retry.');err.code='DRIVE_EXPIRED';throw err}
    if(!response.ok)throw Error('Google Drive could not save the file (HTTP '+response.status+'). Choose a writable folder and try again.');
    const data=await response.json();if(!data?.id)throw Error('Google Drive did not return a saved file.');
    return data;
  }
  function createDriveSession(uid,server){
    const cacheKey=uid?'p4f-drive-session:'+uid:null;
    const preferenceKey=cacheKey?cacheKey+':account':null;
    const stored=()=>{try{return preferenceKey?JSON.parse(localStorage.getItem(preferenceKey)||'null'):null}catch{return null}};
    const preference=()=>{const value=stored();return config&&value?.clientId===config.clientId&&typeof value.email==='string'&&value.email?value:null};
    function rememberPreference(){try{if(preferenceKey&&account?.email&&config)localStorage.setItem(preferenceKey,JSON.stringify({clientId:config.clientId,email:account.email,name:account.name,folder,persistent:linked}))}catch{}}
    const cached=()=>{try{return cacheKey?JSON.parse(sessionStorage.getItem(cacheKey)||'null'):null}catch{return null}};
    function remember(){rememberPreference();try{if(cacheKey&&accessToken&&config&&!linked)sessionStorage.setItem(cacheKey,JSON.stringify({clientId:config.clientId,accessToken,expiresAt,account,folder}));else if(cacheKey)sessionStorage.removeItem(cacheKey)}catch{}}
    function forget(){try{if(cacheKey)sessionStorage.removeItem(cacheKey)}catch{}}
    function forgetPreference(){try{if(preferenceKey)localStorage.removeItem(preferenceKey)}catch{}}
    function scheduleExpiry(){clearTimeout(expiryTimer);expiryTimer=setTimeout(()=>{if(linked&&config?.persistent&&phase==='connected'){const attempt=version;restorePersistent(attempt).catch(()=>{if(attempt===version)clearToken('expired','Automatic renewal temporarily unavailable. Retry shortly.')});}else clearToken('expired','Google access expired. Reconnect your saved account to continue.')},Math.max(1000,Math.min(expiresAt-Date.now()-(linked?60000:0),2147483647)))}
    let config=null,phase='checking',error='',accessToken=null,expiresAt=0,account=null,folder=null,linked=false,expiryTimer=null,version=0,activePicker=null,connecting=null,picking=null;
    const listeners=new Set();
    const state=()=>({phase,error,connected:!!accessToken&&expiresAt>Date.now(),linked,remembered:!!account,account:account?{...account}:null,folder:folder?{...folder}:null,expiresAt});
    function emit(){const snapshot=state();for(const fn of listeners)try{fn(snapshot)}catch{}}
    function clearToken(next='disconnected',message='',retainCache=false,retainPreference=true){
      if(!retainCache)forget();
      version++;clearTimeout(expiryTimer);expiryTimer=null;
      if(activePicker){try{activePicker.setVisible(false)}catch{}activePicker=null}
      connecting?.reject(Error('Google Drive connection was cancelled.'));connecting=null;
      picking?.resolve(null);picking=null;
      const previousAccount=account,previousFolder=folder,previousLinked=linked;
      accessToken=null;expiresAt=0;account=null;folder=null;linked=false;phase=next;error=message;
      if(retainPreference){
        const saved=preference();
        if(saved){account={name:saved.name||'',email:saved.email};folder=saved.folder?.id?saved.folder:null;linked=!!(config?.persistent&&saved.persistent)}
        else if(next==='expired'&&previousAccount){account=previousAccount;folder=previousFolder;linked=previousLinked}
        if(next==='disconnected'&&account)phase='remembered';
      }
      emit();
    }
    function expired(){if(accessToken&&expiresAt<=Date.now())clearToken('expired',linked?'Google Drive access will renew when needed.':'Google access expired. Reconnect your saved account to continue.')}
    function configError(message){if(accessToken&&expiresAt>Date.now()){error=message;emit()}else clearToken('unavailable',message||'Drive connection could not be checked. Retry shortly.',true)}
    function check(){if(!accessToken&&phase!=='connecting')clearToken('checking','',true)}
    function adopt(session,persistent,priorFolder=null){
      if(typeof session?.accessToken!=='string'||!session.accessToken||!Number.isFinite(session.expiresAt)||session.expiresAt<=Date.now()||!session.account?.email)throw Error('Google returned an invalid Drive session.');
      const previous=preference();
      accessToken=session.accessToken;expiresAt=session.expiresAt;account={name:session.account.name||'',email:session.account.email};
      folder=priorFolder?.id?priorFolder:previous?.email===account.email&&previous.folder?.id?previous.folder:null;
      linked=persistent;scheduleExpiry();phase='connected';error='';remember();emit();return state();
    }
    async function restorePersistent(attempt){
      const reply=await server({mode:'drive-restore'});
      if(attempt!==version)return null;
      if(reply.session)return adopt(reply.session,true);
      linked=false;forget();
      const saved=preference();
      if(saved?.persistent){try{localStorage.setItem(preferenceKey,JSON.stringify({...saved,persistent:false}))}catch{}}
      clearToken('disconnected',reply.reconnect?'Google revoked or expired your saved authorization. Reconnect to continue.':'');
      return null;
    }
    async function configure(value){
      if(!validConfig(value)){clearToken('not-configured','Google Drive setup is not complete. Please ask the site administrator.');config=null;return}
      const persistent=!!(value.persistent&&server);
      const changed=!config||config.clientId!==value.clientId||config.apiKey!==value.apiKey||String(config.projectNumber)!==String(value.projectNumber)||config.persistent!==persistent;
      const prior=cached();
      if(!changed&&['connected','connecting','choosing','saving'].includes(phase))return;
      config={clientId:value.clientId,apiKey:value.apiKey,projectNumber:String(value.projectNumber),persistent};
      if(changed)clearToken('loading','',true);
      phase='loading';error='';const attempt=version;emit();
      try{
        if(persistent){await restorePersistent(attempt);await loadLibraries();return}
        await loadLibraries();if(attempt!==version)return;
        if(prior?.clientId===config.clientId&&typeof prior.accessToken==='string'&&prior.expiresAt>Date.now()){
          const response=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)',{headers:{Authorization:'Bearer '+prior.accessToken},signal:AbortSignal.timeout(15000)});
          if(attempt!==version)return;
          if(response.ok){
            const details=await response.json();if(attempt!==version)return;
            if(details.user?.emailAddress&&prior.account?.email===details.user.emailAddress&&prior.expiresAt>Date.now()){
              adopt({accessToken:prior.accessToken,expiresAt:prior.expiresAt,account:{name:details.user.displayName||'',email:details.user.emailAddress}},false,prior.folder);return
            }
          }else if(response.status!==401&&response.status!==403)throw Error('Google Drive verification is temporarily unavailable. Check setup to retry.');
        }
        clearToken('disconnected');
      }catch(e){if(attempt!==version)return;phase='unavailable';error=e.message;emit()}
    }
    function connect(){
      expired();
      if(accessToken)return Promise.resolve(state());
      if(!['disconnected','remembered','expired'].includes(phase))return Promise.reject(Error(error||'Google Drive is not ready. Retry the connection check.'));
      if(!config||!g.google?.accounts?.oauth2)return Promise.reject(Error('Google Drive is not ready. Retry the connection check.'));
      if(config.persistent&&linked){
        phase='connecting';error='';const attempt=++version;emit();
        return restorePersistent(attempt).then(value=>{if(!value)throw Error('Saved Google authorization is no longer valid. Tap Reconnect to authorize again.');return value}).catch(e=>{if(attempt===version){phase='expired';error=e.message;emit()}throw e})
      }
      phase='connecting';error='';const attempt=++version;emit();
      return new Promise((resolve,reject)=>{
        connecting={resolve,reject};let received=false;
        const fail=message=>{if(attempt!==version||!connecting)return;connecting=null;clearToken('disconnected',message);reject(Error(message))};
        const finish=session=>{if(attempt!==version||!connecting)return;const state=adopt(session,config.persistent);connecting=null;resolve(state)};
        const popupError=e=>{if(received)return;fail(e?.type==='popup_failed_to_open'?'Google account popup was blocked. Allow popups for Physics4Fun and retry.':'Google account selection was closed. Try again.')};
        const previous=preference();
        try{
          if(config.persistent){
            const client=g.google.accounts.oauth2.initCodeClient({
              client_id:config.clientId,scope:SCOPE,include_granted_scopes:false,ux_mode:'popup',select_account:!previous?.email,...(previous?.email?{login_hint:previous.email}:{}),
              callback:async reply=>{
                if(attempt!==version||!connecting||received)return;received=true;
                if(reply.error||!reply.code){fail('Google Drive authorization was cancelled or denied.');return}
                try{const response=await server({mode:'drive-authorize',code:reply.code});finish(response.session)}catch(e){fail(e.message)}
              },error_callback:popupError
            });
            client.requestCode();
          }else{
            const client=g.google.accounts.oauth2.initTokenClient({
              client_id:config.clientId,scope:SCOPE,include_granted_scopes:false,
              callback:async reply=>{
                if(attempt!==version||!connecting||received)return;received=true;
                if(reply.error||!reply.access_token){fail('Google Drive authorization was cancelled or unavailable.');return}
                if(!(reply.scope||'').split(/\s+/).includes(SCOPE)){fail('Please grant Physics4Fun permission to save selected files.');return}
                const lifetime=Number(reply.expires_in);
                if(!Number.isFinite(lifetime)||lifetime<=30){fail('Google returned an expired access token. Connect again.');return}
                try{
                  const response=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)',{headers:{Authorization:'Bearer '+reply.access_token},signal:AbortSignal.timeout(15000)});
                  if(!response.ok)throw Error('Google Drive account could not be verified (HTTP '+response.status+'). Check Drive API setup and permissions.');
                  const details=await response.json();
                  finish({accessToken:reply.access_token,expiresAt:Date.now()+(lifetime-30)*1000,account:{name:details.user?.displayName||'',email:details.user?.emailAddress||''}});
                }catch(e){fail(e.message||'Google Drive account verification failed.')}
              },error_callback:popupError
            });
            client.requestAccessToken(previous?.email?{prompt:'',login_hint:previous.email}:{prompt:'select_account'});
          }
        }catch(e){fail(e.message||'Google Drive connection failed.')}
      });
    }
    function chooseFolder(){
      expired();if(!accessToken)return Promise.reject(Error('Connect your Google Drive account first.'));
      if(phase!=='connected')return Promise.reject(Error('Finish the current Google Drive action first.'));
      const attempt=version,token=accessToken,p=g.google.picker;phase='choosing';error='';emit();
      return new Promise((resolve,reject)=>{
        picking={resolve,reject};
        const finish=(value,message)=>{if(attempt!==version||!picking)return;picking=null;activePicker=null;phase='connected';error=message||'';emit();message?reject(Error(message)):resolve(value)};
        try{
          const view=new p.DocsView(p.ViewId.FOLDERS).setIncludeFolders(true).setSelectFolderEnabled(true).setMimeTypes('application/vnd.google-apps.folder');
          activePicker=new p.PickerBuilder().setOAuthToken(token).setDeveloperKey(config.apiKey).setAppId(config.projectNumber).setOrigin(location.origin).addView(view).setTitle('Choose your Google Drive folder').setCallback(data=>{
            if(attempt!==version||!picking)return;
            if(data.action===p.Action.CANCEL){finish(null);return}
            if(data.action!==p.Action.PICKED)return;
            const item=data.docs?.[0];if(!item?.id){finish(null,'No folder selected. Try again.');return}
            folder={id:String(item.id),name:String(item.name||'Selected folder')};remember();finish({...folder});
          }).build();activePicker.setVisible(true);
        }catch(e){finish(null,e.message||'Folder picker could not open.')}
      });
    }
    function chooseFile({mimeTypes='image/png,image/jpeg,image/webp,application/json,application/octet-stream',maxBytes=5000000}={}){
      expired();if(!accessToken)return Promise.reject(Error('Connect your Google Drive account first.'));
      if(phase!=='connected')return Promise.reject(Error('Finish the current Google Drive action first.'));
      const attempt=version,token=accessToken,p=g.google.picker;phase='choosing';error='';emit();
      return new Promise((resolve,reject)=>{
        picking={resolve,reject};let selected=false;
        const finish=(value,message)=>{if(attempt!==version||!picking)return;picking=null;activePicker=null;phase='connected';error=message||'';emit();message?reject(Error(message)):resolve(value)};
        try{
          const view=new p.DocsView(p.ViewId.DOCS).setIncludeFolders(false).setMimeTypes(mimeTypes);
          activePicker=new p.PickerBuilder().setOAuthToken(token).setDeveloperKey(config.apiKey).setAppId(config.projectNumber).setOrigin(location.origin).addView(view).setTitle('Choose a Smart Board file or image').setCallback(async data=>{
            if(attempt!==version||!picking||selected)return;
            if(data.action===p.Action.CANCEL){finish(null);return}
            if(data.action!==p.Action.PICKED)return;
            const item=data.docs?.[0];if(!item?.id){finish(null,'No file selected.');return}selected=true;
            try{
              const response=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(item.id)+'?alt=media&supportsAllDrives=true',{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(60000)});
              if(attempt!==version)return;
              if(response.status===401){const message='Google access expired. Reconnect your account.';finish(null,message);clearToken('expired',message);return}
              if(!response.ok)throw Error('Drive could not open the selected file (HTTP '+response.status+').');
              if(Number(response.headers.get('content-length'))>maxBytes)throw Error('Selected file is too large.');
              const chunks=[];let size=0;
              if(response.body){const reader=response.body.getReader();try{while(true){const {done,value}=await reader.read();if(done)break;if(attempt!==version){await reader.cancel();return}size+=value.byteLength;if(size>maxBytes){await reader.cancel();throw Error('Selected file is too large.')}chunks.push(value)}}finally{reader.releaseLock()}}
              else{const blob=await response.blob();if(blob.size>maxBytes)throw Error('Selected file is too large.');chunks.push(blob)}
              const type=String(item.mimeType||response.headers.get('content-type')||'application/octet-stream').split(';')[0];
              finish(new File(chunks,String(item.name||'Drive file'),{type}));
            }catch(e){finish(null,e.message||'Drive file could not be read.')}
          }).build();activePicker.setVisible(true);
        }catch(e){finish(null,e.message||'File picker could not open.')}
      })
    }
    async function save(file){
      expired();if(!accessToken)await connect();
      if(!folder){const chosen=await chooseFolder();if(!chosen)return null}
      expired();if(!accessToken||!folder)throw Error('Google Drive access expired. Reconnect.');
      if(phase!=='connected')throw Error('Finish the current Google Drive action first.');
      const attempt=version,token=accessToken,destination={...folder};phase='saving';error='';emit();
      try{const data=await upload(file,token,destination);if(attempt!==version)throw Error('Drive session changed before the upload completed. Check the selected folder.');phase='connected';emit();return {...data,folderName:destination.name}}
      catch(e){if(attempt===version){if(e.code==='DRIVE_EXPIRED')clearToken('expired',e.message);else{phase='connected';error=e.message;emit()}}throw e}
    }
    function disconnect(){
      const clear=()=>{forgetPreference();clearToken(config?(g.google?.picker?'disconnected':'unavailable'):'not-configured','',false,false)};
      if(config?.persistent&&(linked||phase==='unavailable')){
        const attempt=version;return server({mode:'drive-unlink'}).then(result=>{if(attempt===version)clear();return result});
      }
      clear();
    }
    function dispose(){clearToken('disconnected','',false,false);listeners.clear()}
    return {state,subscribe(fn){listeners.add(fn);fn(state());return ()=>listeners.delete(fn)},check,configure,configError,connect,chooseFolder,chooseFile,save,disconnect,dispose};
  }
  async function whatsapp(file,download){
    // A URL cannot preattach a local PDF. The native mobile share sheet can.
    let native=false;try{native=!!(g.navigator?.share&&g.navigator?.canShare?.({files:[file]}))}catch{}
    if(native){
      try{await g.navigator.share({files:[file],title:file.name});return 'Share completed via your device.'}
      catch(e){if(e.name==='AbortError')return 'Sharing cancelled.';download(file);return 'File downloaded. Open WhatsApp and attach it as a document.'}
    }
    download(file);
    const link=document.createElement('a');link.href='https://wa.me/?text='+encodeURIComponent('Physics4Fun • '+file.name+' — attach the downloaded file as a document.');link.target='_blank';link.rel='noopener noreferrer';link.click();
    return 'File downloaded and WhatsApp opened. Attach the document to your chat.';
  }
  g.P4FIntegrations={createDriveSession,whatsapp};
})(globalThis);
