const BASE="https://www.dropbazarbd.com/api/v1";
export async function onRequest({request,env,params}){
  const path=(params.path||[]).join("/");
  const url=new URL(request.url);
  const headers={Authorization:`Bearer ${env.DROPBAZAR_TOKEN}`,Accept:"application/json","Content-Type":"application/json"};
  let target,init={method:request.method,headers};
  if(path==="districts") target=`${BASE}/districts`;
  else if(path.startsWith("thanas/")) target=`${BASE}/districts/${path.split("/")[1]}/thanas`;
  else if(path.startsWith("product/")) target=`${BASE}/products/${path.split("/")[1]}`;
  else if(path==="order"&&request.method==="POST"){target=`${BASE}/orders`;init.body=await request.text();}
  else if(path==="preview"&&request.method==="POST"){target=`${BASE}/orders/preview`;init.body=await request.text();}
  else return Response.json({success:false,error:"not found"},{status:404});
  const r=await fetch(target,init);
  return new Response(await r.text(),{status:r.status,headers:{"Content-Type":"application/json"}});
}
