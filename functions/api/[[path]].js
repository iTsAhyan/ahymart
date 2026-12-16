const BASE="https://www.dropbazarbd.com/api/v1";
export async function onRequest({request,env,params}){
  const path=(params.path||[]).join("/");
  const url=new URL(request.url);
  const headers={Authorization:`Bearer ${env.DROPBAZAR_TOKEN}`,Accept:"application/json","Content-Type":"application/json"};
  let target,init={method:request.method,headers};
  if(path==="catalog"){
    const terms=["Hoodie","Jacket","Sweater","Winter","Shawl","Comforter","Blanket","Poncho","Cardigan","Kids","Fleece","Blazer","Muffler","Socks","Trouser","Panjabi","Saree","Hijab","Bedsheet","Curtain"];
    const seen=new Set(), out=[];
    for(const t of terms){
      const r=await fetch(`${BASE}/products?search=${encodeURIComponent(t)}&per_page=100`,{headers});
      const d=await r.json().catch(()=>({}));
      let items=d.data?.data||d.data||[]; if(!Array.isArray(items)) items=[];
      for(const x of items){
        const key=(x.title||"").toLowerCase();
        if(!x.stock||seen.has(key)||[529,2994,582,1618,3617,3620,4893,4600,4965,447].includes(x.id)) continue;
        const sell=Math.round((x.suggested_price*0.85)/10)*10;
        if(sell-x.price<170||sell<290) continue;
        seen.add(key);
        out.push({pid:x.id,title:x.title,price:sell,old:x.suggested_price,img:x.thumbnail,variant:(x.variants&&x.variants[0])?{[x.variants[0].unit]:x.variants[0].attribute}:{size:"F"}});
        if(out.length>=40) break;
      }
      if(out.length>=40) break;
    }
    return Response.json({success:true,data:out});
  }
  if(path==="log-order"&&request.method==="POST"){
    const body=await request.json().catch(()=>({}));
    const SB="https://fungoqxjvmcpfqokqgaa.supabase.co", KEY="sb_publishable_US9-otWBC2mc6ws6xF7LNw_t9XbVruk";
    if(body.type!=="chat"){try{const br=await fetch(SB+"/rest/v1/rpc/is_banned",{method:"POST",headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY||KEY,Authorization:"Bearer "+(env.SUPABASE_SERVICE_ROLE_KEY||KEY),"Content-Type":"application/json"},body:JSON.stringify({p_mobile:String(body.shipping_phone||"").replace(/\D/g,""),p_email:body.user_email||""})});
      if(br.ok&&await br.json()===true)return Response.json({success:false,error:"banned"},{status:403});}catch(e){}}
    const row=body.type==="chat"?{message:body.message,reply:body.reply,via:body.via}:{order_number:String(body.order_number||""),customer:body.shipping_name,mobile:body.shipping_phone,address:body.shipping_address,district_id:body.district_id,thana_id:body.thana_id,items:body.items,total:body.total,status:body.status||'pending',payment_method:body.payment_method||null,payment_reference:body.payment_reference||null,note:(body.reseller_note||"")+(body.user_email?" | account: "+body.user_email:"")};
    await fetch(SB+"/rest/v1/"+(body.type==="chat"?"chat":"orders"),{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row)}).catch(()=>{});
    if(env.ORDERS){await env.ORDERS.put((body.type||"order")+":"+Date.now()+":"+(body.order_number||""),JSON.stringify(body));}
    return Response.json({success:true,stored:!!env.ORDERS});
  }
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
