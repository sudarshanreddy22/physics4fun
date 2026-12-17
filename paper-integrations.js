/* Drive access is per-user, short-lived and scoped to selected/created files. */
(function(g){
  'use strict';
  let config=null,ready=null;
  const load=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('Google Drive libraries could not load.'));document.head.append(script)});
  function configure(value){
    if(!value?.clientId||!value.apiKey||!value.projectNumber||ready)return;config=value;
    ready=Promise.all([load('https://accounts.google.com/gsi/client'),load('https://apis.google.com/js/api.js')]).then(()=>new Promise((resolve,reject)=>g.gapi.load('picker',{callback:resolve,onerror:reject})));
    ready.catch(()=>{ready=null;config=null});
  }
  async function upload(file,token,folder){
    const boundary='p4f-'+crypto.randomUUID(),metadata={name:file.name,mimeType:file.type,...(folder?{parents:[folder]}:{})};
    const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(metadata)+'\r\n--'+boundary+'\r\nContent-Type: '+file.type+'\r\n\r\n',file,'\r\n--'+boundary+'--\r\n'],{type:'multipart/related; boundary='+boundary});
    const response=await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,name,webViewLink',{method:'POST',headers:{Authorization:'Bearer '+token},body});
    if(!response.ok)throw Error('Google Drive could not save the file (HTTP '+response.status+'). Check folder access and try again.');
    return response.json();
  }
  function save(file){
    if(!config||!g.google?.accounts?.oauth2||!g.google?.picker)return Promise.reject(Error('Drive folder picker is not configured or is still loading. Use Share file → Drive, or download the file.'));
    return new Promise((resolve,reject)=>{
      const client=g.google.accounts.oauth2.initTokenClient({client_id:config.clientId,scope:'https://www.googleapis.com/auth/drive.file',callback:reply=>{
        if(reply.error||!reply.access_token){reject(Error('Google Drive authorization was cancelled or unavailable.'));return}
        const token=reply.access_token,p=g.google.picker;
        try{
          const view=new p.DocsView(p.ViewId.FOLDERS).setIncludeFolders(true).setSelectFolderEnabled(true).setMimeTypes('application/vnd.google-apps.folder');
          new p.PickerBuilder().setOAuthToken(token).setDeveloperKey(config.apiKey).setAppId(config.projectNumber).setOrigin(location.origin).addView(view).setTitle('Choose a folder for '+file.name).setCallback(data=>{
            if(data.action===p.Action.CANCEL){resolve(null);return}
            if(data.action!==p.Action.PICKED)return;
            upload(file,token,data.docs?.[0]?.id).then(resolve,reject);
          }).build().setVisible(true);
        }catch(e){reject(e)}
      },error_callback:()=>reject(Error('Google sign-in window was closed or blocked.'))});
      client.requestAccessToken({prompt:'consent'});
    });
  }
  function whatsapp(file,download){
    download(file);
    const link=document.createElement('a');link.href='https://wa.me/?text='+encodeURIComponent('Physics4Fun • '+file.name+' — attach the downloaded file as a document.');link.target='_blank';link.rel='noopener noreferrer';link.click();
  }
  g.P4FIntegrations={configure,save,whatsapp,isConfigured:()=>!!config};
})(globalThis);
