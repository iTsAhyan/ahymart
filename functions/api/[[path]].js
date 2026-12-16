const BASE="https://www.dropbazarbd.com/api/v1";
export async function onRequest({request,env,params}){
  const path=(params.path||[]).join("/");
  const url=new URL(request.url);
  const headers={Authorization:`Bearer ${env.DROPBAZAR_TOKEN}`,Accept:"application/json","Content-Type":"application/json"};
  let target,init={method:request.method,headers};
  if(path==="track"){
    const order=(url.searchParams.get("order")||"").trim();
    const phone=(url.searchParams.get("phone")||"").replace(/\D/g,"");
    if(!order||phone.length<11) return Response.json({success:false,message:"Order number ar mobile din"},{status:400});
    const r=await fetch(`${BASE}/orders?search=${encodeURIComponent(order)}`,{headers});
    const d=await r.json().catch(()=>({}));
    let items=d.data?.data||d.data||[];
    if(!Array.isArray(items)) items=[items];
    const found=items.find(o=>String(o.order_number)===order||String(o.id)===order||String(o.external_order_id)===order);
    if(!found) return Response.json({success:false,message:"Order pawa jayni"},{status:404});
    const det=await (await fetch(`${BASE}/orders/${found.id}`,{headers})).json().catch(()=>({}));
    const o=det.data||found;
    const ophone=String(o.shipping_phone||o.phone||o.customer_phone||"").replace(/\D/g,"");
    if(ophone && !ophone.endsWith(phone.slice(-11))) return Response.json({success:false,message:"Mobile number milche na"},{status:403});
    return Response.json({success:true,data:{order_number:o.order_number||o.id,status:o.status,order_process:o.order_process,payment_status:o.payment_status,cod_amount:o.cod_amount,created_at:o.created_at,items:o.items||o.cart_items||[],courier:o.courier||null}});
  }

  if(path==="districts") target=`${BASE}/districts`;
  else if(path.startsWith("thanas/")) target=`${BASE}/districts/${path.split("/")[1]}/thanas`;
  else if(path==="order"&&request.method==="POST"){target=`${BASE}/orders`;init.body=await request.text();}
  else if(path==="preview"&&request.method==="POST"){target=`${BASE}/orders/preview`;init.body=await request.text();}
  else return Response.json({success:false,error:"not found"},{status:404});
  const r=await fetch(target,init);
  return new Response(await r.text(),{status:r.status,headers:{"Content-Type":"application/json"}});
}
