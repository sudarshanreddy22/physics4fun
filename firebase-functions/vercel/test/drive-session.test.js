import test from 'node:test';
import assert from 'node:assert/strict';
import {driveSession,persistentDriveReady} from '../lib/drive-session.js';
const env={P4F_DRIVE_CLIENT_ID:'123-test.apps.googleusercontent.com',P4F_DRIVE_CLIENT_SECRET:'test-secret',P4F_DRIVE_TOKEN_ENCRYPTION_KEY:'ab'.repeat(32),BLOB_READ_WRITE_TOKEN:'private'};
const scope='https://www.googleapis.com/auth/drive.file';
function fixture(){
 const blobs=new Map(),calls=[];let revoke=false,expired=false;
 const blob={get:async(path,opts)=>{assert.equal(opts.access,'private');assert.equal(opts.useCache,false);return blobs.has(path)?{statusCode:200,stream:new Response(blobs.get(path)).body,blob:{etag:'etag'}}:null},put:async(path,data,opts)=>{assert.equal(opts.access,'private');blobs.set(path,data)},del:async path=>{blobs.delete(path)}};
 const fetchImpl=async(url,options)=>{
   calls.push({url,options});
   if(url.includes('/token')){
     if(expired)return Response.json({error:'invalid_grant'},{status:400});
     const body=options.body;
     assert.equal(body.get('client_secret'),'test-secret');
     if(body.get('grant_type')==='authorization_code')assert.equal(body.get('redirect_uri'),'https://physics4fun.in');
     else assert.equal(body.get('refresh_token'),'private-refresh-token');
     return Response.json({access_token:'short-token',refresh_token:body.get('grant_type')==='authorization_code'?'private-refresh-token':undefined,expires_in:3600,scope});
   }
   if(url.includes('/about?'))return Response.json({user:{emailAddress:'staff@example.test',displayName:'Staff'}});
   if(url.includes('/revoke')){revoke=true;return new Response('')}
   throw Error('Unexpected provider');
 };
 const action=(mode,uid='staff1',body={code:'test-authorization-code'})=>driveSession({mode,uid,body,origin:'https://physics4fun.in',env,blob,fetchImpl});
 return {action,blobs,calls,revoke:()=>revoke,expire:()=>{expired=true}};
}
test('offline Drive links are encrypted, UID-scoped and refresh after reopening; unlink revokes grant',async()=>{
 const f=fixture();assert.ok(persistentDriveReady(env));assert.ok(!persistentDriveReady({...env,P4F_DRIVE_CLIENT_SECRET:''}));
 assert.deepEqual(await f.action('drive-restore'),{status:200,data:{session:null}});
 const created=await f.action('drive-authorize');assert.equal(created.status,200);assert.equal(created.data.session.accessToken,'short-token');
 assert.doesNotMatch(JSON.stringify(created),/private-refresh-token|test-secret/);
 assert.equal(f.blobs.size,1);assert.doesNotMatch([...f.blobs.values()][0],/private-refresh-token|staff@example/);
 assert.deepEqual(await f.action('drive-restore','staff2'),{status:200,data:{session:null}});
 const restored=await f.action('drive-restore');assert.equal(restored.data.session.account.email,'staff@example.test');
 assert.equal((await f.action('drive-unlink')).status,200);assert.equal(f.blobs.size,0);assert.equal(f.revoke(),true);
});
test('Google invalid_grant clears revoked persistent authorization',async()=>{
 const f=fixture();await f.action('drive-authorize');f.expire();
 assert.deepEqual(await f.action('drive-restore'),{status:200,data:{session:null,reconnect:true}});assert.equal(f.blobs.size,0);
});
