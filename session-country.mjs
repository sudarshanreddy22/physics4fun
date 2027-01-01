// Cloudflare exposes a coarse country at the edge. Never return or retain an IP.
export function countryCode(value){
  return typeof value==='string'&&/^[A-Z]{2}$/.test(value)&&!['XX','ZZ','T1'].includes(value)?value:null;
}
export default {
  async fetch(request,env){
    if(new URL(request.url).pathname!=='/api/session-country')return env.ASSETS.fetch(request);
    if(request.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET','Cache-Control':'no-store'}});
    return Response.json({country:countryCode(request.cf?.country)},{headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
  }
};
