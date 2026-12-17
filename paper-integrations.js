/* Google Drive: one tab-scoped session per signed-in Physics4Fun staff dashboard. */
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
  function createDriveSession(uid){
    const cacheKey=uid?'p4f-drive-session:'+uid:null;
    const preferenceKey=cacheKey?cacheKey+':account':null;
    const preference=()=>{try{return preferenceKey?JSON.parse(localStorage.getItem(preferenceKey)||'null'):null}catch{return null}};
    function rememberPreference(){try{if(preferenceKey&&account?.email&&config)localStorage.setItem(preferenceKey,JSON.stringify({clientId:config.clientId,email:account.email,folder}))}catch{}}
    const cached=()=>{try{return cacheKey?JSON.parse(sessionStorage.getItem(cacheKey)||'null'):null}catch{return null}};
    function remember(){rememberPreference();try{if(cacheKey&&accessToken&&config)sessionStorage.setItem(cacheKey,JSON.stringify({clientId:config.clientId,accessToken,expiresAt,account,folder}))}catch{}}
    function forget(){try{if(cacheKey)sessionStorage.removeItem(cacheKey)}catch{}}
    function scheduleExpiry(){clearTimeout(expiryTimer);expiryTimer=setTimeout(()=>clearToken('expired','Google Drive access expired. Connect again to continue.'),Math.max(0,Math.min(expiresAt-Date.now(),2147483647)))}

    let config=null,phase='checking',error='',accessToken=null,expiresAt=0,account=null,folder=null,expiryTimer=null,version=0,activePicker=null,connecting=null,picking=null;
    const listeners=new Set();
    const state=()=>({phase,error,connected:!!accessToken&&expiresAt>Date.now(),account:account?{...account}:null,folder:folder?{...folder}:null,expiresAt});
    function emit(){const snapshot=state();for(const fn of listeners)try{fn(snapshot)}catch{}}
    function clearToken(next='disconnected',message='',retain=false){
      if(!retain)forget();
      version++;clearTimeout(expiryTimer);expiryTimer=null;
      if(activePicker){try{activePicker.setVisible(false)}catch{}activePicker=null}
      // Invalidate pending OAuth/picker callbacks, including on Physics4Fun sign-out.
      connecting?.reject(Error('Google Drive connection was cancelled.'));connecting=null;
      picking?.resolve(null);picking=null;
      accessToken=null;expiresAt=0;account=null;folder=null;phase=next;error=message;emit();
    }
    function expired(){if(accessToken&&expiresAt<=Date.now())clearToken('expired','Google Drive access expired. Connect again to continue.')}
    function configError(message){if(accessToken&&expiresAt>Date.now()){error=message;emit()}else clearToken('unavailable',message||'Drive connection could not be checked. Retry shortly.',true)}
    function check(){if(!accessToken)clearToken('checking','',true)}
    async function configure(value){
      if(!validConfig(value)){clearToken('not-configured','Google Drive setup is not complete. Please ask the site administrator.');config=null;return}
      const changed=!config||config.clientId!==value.clientId||config.apiKey!==value.apiKey||String(config.projectNumber)!==String(value.projectNumber);
      const prior=cached();
      if(changed)clearToken('loading','',true);
      else if(['disconnected','connected','connecting','expired','choosing','saving'].includes(phase))return;
      config={clientId:value.clientId,apiKey:value.apiKey,projectNumber:String(value.projectNumber)};phase='loading';error='';const attempt=version;emit();
      try{
        await loadLibraries();if(attempt!==version)return;
        if(prior?.clientId===config.clientId&&typeof prior.accessToken==='string'&&prior.expiresAt>Date.now()){
          const response=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)',{headers:{Authorization:'Bearer '+prior.accessToken},signal:AbortSignal.timeout(15000)});
          if(attempt!==version)return;
          if(response.ok){
            const details=await response.json();if(attempt!==version)return;
            if(details.user?.emailAddress||details.user?.displayName){
              accessToken=prior.accessToken;expiresAt=prior.expiresAt;account={name:details.user.displayName||'',email:details.user.emailAddress||''};folder=prior.folder?.id?prior.folder:null;
              if(expiresAt>Date.now()){scheduleExpiry();phase='connected';remember();emit();return}
            }
          }
        }
        clearToken('disconnected');
      }
      catch(e){if(attempt!==version)return;phase='unavailable';error=e.message;emit()}
    }
    function connect(){
      expired();
      if(accessToken)return Promise.resolve(state());
      if(phase!=='disconnected'&&phase!=='expired')return Promise.reject(Error(error||'Google Drive is not ready. Retry the connection check.'));
      if(!config||!g.google?.accounts?.oauth2)return Promise.reject(Error('Google Drive is not ready. Retry the connection check.'));
      phase='connecting';error='';const attempt=++version;emit();
      return new Promise((resolve,reject)=>{
        connecting={resolve,reject};
        const fail=(message)=>{if(attempt!==version)return;connecting=null;clearToken('disconnected',message);reject(Error(message))};
        try{
          const client=g.google.accounts.oauth2.initTokenClient({
            client_id:config.clientId,scope:SCOPE,include_granted_scopes:false,
            callback:async reply=>{
              if(attempt!==version)return;
              if(reply.error||!reply.access_token){fail('Google Drive authorization was cancelled or unavailable.');return}
              if(!(reply.scope||'').split(/\s+/).includes(SCOPE)){fail('Please grant Physics4Fun permission to save selected files.');return}
              const lifetime=Number(reply.expires_in);
              if(!Number.isFinite(lifetime)||lifetime<=30){fail('Google returned an expired access token. Connect again.');return}
              const token=reply.access_token;
              try{
                const response=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)',{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000)});
                if(!response.ok)throw Error('Google Drive account could not be verified (HTTP '+response.status+'). Check Drive API setup and permissions.');
                const details=await response.json();if(attempt!==version)return;
                if(!details.user?.emailAddress&&!details.user?.displayName)throw Error('Google Drive did not identify the selected account.');
                const previous=preference();
                accessToken=token;account={name:details.user.displayName||'',email:details.user.emailAddress||''};folder=previous?.clientId===config.clientId&&previous.email===account.email&&previous.folder?.id?previous.folder:null;
                expiresAt=Date.now()+Math.max(1,lifetime-30)*1000;
                scheduleExpiry();
                connecting=null;phase='connected';error='';remember();emit();resolve(state());
              }catch(e){fail(e.message||'Google Drive account verification failed.')}
            },
            error_callback:()=>fail('Google account selection was closed or blocked. Try again.')
          });
          // Explicit account selection: never silently reuse a different staff member's Google account.
          const previous=preference();
          client.requestAccessToken(previous?.clientId===config.clientId&&previous.email?{prompt:'',login_hint:previous.email}:{prompt:'select_account'});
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
    async function save(file){
      expired();if(!accessToken)await connect();
      if(!folder){const chosen=await chooseFolder();if(!chosen)return null}
      expired();if(!accessToken||!folder)throw Error('Google Drive access expired. Connect again.');
      if(phase!=='connected')throw Error('Finish the current Google Drive action first.');
      const attempt=version,token=accessToken,destination={...folder};phase='saving';error='';emit();
      try{const data=await upload(file,token,destination);if(attempt!==version)throw Error('Drive session changed before the upload completed. Check the selected folder.');phase='connected';emit();return {...data,folderName:destination.name}}
      catch(e){if(attempt===version){if(e.code==='DRIVE_EXPIRED')clearToken('expired',e.message);else{phase='connected';error=e.message;emit()}}throw e}
    }
    function disconnect(){try{if(preferenceKey)localStorage.removeItem(preferenceKey)}catch{}clearToken(config?(g.google?.picker?'disconnected':'unavailable'):'not-configured')}
    return {state,subscribe(fn){listeners.add(fn);fn(state());return ()=>listeners.delete(fn)},check,configure,configError,connect,chooseFolder,save,disconnect};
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

