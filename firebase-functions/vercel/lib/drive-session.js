import {createHash,createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';

const SCOPE='https://www.googleapis.com/auth/drive.file';
const tokenURL='https://oauth2.googleapis.com/token';
const pathFor=uid=>'drive-links/v1/'+createHash('sha256').update(uid).digest('hex')+'.json';
export const persistentDriveReady=env=>!!(env.P4F_DRIVE_CLIENT_ID&&env.P4F_DRIVE_CLIENT_SECRET&&env.BLOB_READ_WRITE_TOKEN&&/^[a-f0-9]{64}$/i.test(env.P4F_DRIVE_TOKEN_ENCRYPTION_KEY||''));
function seal(data,uid,env){
  const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',Buffer.from(env.P4F_DRIVE_TOKEN_ENCRYPTION_KEY,'hex'),iv);
  cipher.setAAD(Buffer.from(uid+':'+env.P4F_DRIVE_CLIENT_ID));
  const encrypted=Buffer.concat([cipher.update(JSON.stringify(data),'utf8'),cipher.final()]);
  return JSON.stringify({v:1,iv:iv.toString('base64url'),tag:cipher.getAuthTag().toString('base64url'),data:encrypted.toString('base64url')});
}
function unseal(raw,uid,env){
  const packet=JSON.parse(raw);if(packet.v!==1)throw Error('Unsupported Drive credential format');
  const decipher=createDecipheriv('aes-256-gcm',Buffer.from(env.P4F_DRIVE_TOKEN_ENCRYPTION_KEY,'hex'),Buffer.from(packet.iv,'base64url'));
  decipher.setAAD(Buffer.from(uid+':'+env.P4F_DRIVE_CLIENT_ID));decipher.setAuthTag(Buffer.from(packet.tag,'base64url'));
  const data=JSON.parse(Buffer.concat([decipher.update(Buffer.from(packet.data,'base64url')),decipher.final()]).toString('utf8'));
  if(typeof data.refreshToken!=='string'||!data.account?.email)throw Error('Invalid Drive credential record');
  return data;
}
const result=(status,data)=>({status,data});
const fail=(status,error)=>result(status,{error});
async function exchange(fetchImpl,env,params){
  const res=await fetchImpl(tokenURL,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({...params,client_id:env.P4F_DRIVE_CLIENT_ID,client_secret:env.P4F_DRIVE_CLIENT_SECRET}),signal:AbortSignal.timeout(15000)});
  const reply=await res.json().catch(()=>({}));
  return {ok:res.ok,reply};
}
async function identity(fetchImpl,token){
  const response=await fetchImpl('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)',{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error('Drive account lookup failed');
  const user=(await response.json()).user;
  if(!user?.emailAddress)throw Error('Drive account could not be identified');
  return {email:user.emailAddress,name:user.displayName||''};
}
const hasScope=reply=>typeof reply.scope==='string'&&reply.scope.split(/\s+/).includes(SCOPE);
const validToken=reply=>typeof reply.access_token==='string'&&reply.access_token&&Number.isFinite(Number(reply.expires_in))&&Number(reply.expires_in)>30;
function publicSession(reply,account){
  return {accessToken:reply.access_token,expiresAt:Date.now()+(Number(reply.expires_in)-30)*1000,account};
}
// This handler is invoked only AFTER the existing Firebase staff authorization,
// strict site-origin check and custom CSRF header check. No refresh token or
// encryption key is returned to the browser or written to logs.
export async function driveSession({mode,body,uid,origin,env,fetchImpl,blob}){
  if(!persistentDriveReady(env))return fail(503,'Persistent Google Drive setup is not complete.');
  const pathname=pathFor(uid);
  async function read(){
    const object=await blob.get(pathname,{access:'private',useCache:false});
    if(!object)return null;
    if(object.statusCode!==200||!object.stream)throw Error('Drive credential lookup failed');
    return {data:unseal(await new Response(object.stream).text(),uid,env),etag:object.blob.etag};
  }
  async function write(data,existing){
    await blob.put(pathname,seal(data,uid,env),{access:'private',addRandomSuffix:false,allowOverwrite:!!existing,contentType:'application/json',cacheControlMaxAge:60,...(existing?.etag?{ifMatch:existing.etag}:{})});
  }
  async function remove(existing){
    if(existing)await blob.del(pathname,existing.etag?{ifMatch:existing.etag}:undefined);
  }
  try{
    const old=await read();
    if(mode==='drive-unlink'){
      if(!old)return result(200,{disconnected:true});
      await remove(old);
      // Delete the encrypted grant first; revocation is best effort and
      // never prevents sign-out or leaves a refresh credential in our store.
      let revoked=false;
      try{const response=await fetchImpl('https://oauth2.googleapis.com/revoke',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({token:old.data.refreshToken}),signal:AbortSignal.timeout(10000)});revoked=response.ok}catch{}
      return result(200,{disconnected:true,revoked});
    }
    if(mode==='drive-restore'){
      if(!old)return result(200,{session:null});
      const {ok,reply}=await exchange(fetchImpl,env,{grant_type:'refresh_token',refresh_token:old.data.refreshToken});
      if(!ok){
        if(reply.error==='invalid_grant'){await remove(old);return result(200,{session:null,reconnect:true})}
        return fail(503,'Google Drive renewal is temporarily unavailable. Retry shortly.');
      }
      if(!validToken(reply)||(reply.scope&&!hasScope(reply)))return fail(403,'Google Drive permission has changed. Disconnect and reconnect.');
      const account=await identity(fetchImpl,reply.access_token);
      if(account.email!==old.data.account.email)return fail(403,'Google Drive account has changed. Disconnect and reconnect.');
      if(reply.refresh_token)await write({refreshToken:reply.refresh_token,account},old);
      return result(200,{session:publicSession(reply,account)});
    }
    if(mode!=='drive-authorize')return fail(400,'Invalid Drive request.');
    if(typeof body.code!=='string'||body.code.length<10||body.code.length>4000||/\s/.test(body.code))return fail(400,'Invalid Google authorization code.');
    const {ok,reply}=await exchange(fetchImpl,env,{grant_type:'authorization_code',code:body.code,redirect_uri:origin});
    if(!ok||!validToken(reply))return fail(400,'Google authorization code exchange failed. Check OAuth setup and reconnect.');
    if(!hasScope(reply))return fail(403,'Please grant permission to save selected files.');
    const account=await identity(fetchImpl,reply.access_token);
    const refreshToken=reply.refresh_token||(old?.data.account.email===account.email?old.data.refreshToken:null);
    if(typeof refreshToken!=='string'||!refreshToken)return fail(409,'Google did not issue offline access. Remove Physics4Fun from your Google account third-party connections, then connect again.');
    await write({refreshToken,account},old);
    return result(200,{session:publicSession(reply,account)});
  }catch{return fail(503,'Secure Google Drive connection storage is unavailable. Retry shortly.')}
}
