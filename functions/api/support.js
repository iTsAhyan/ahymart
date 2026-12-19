const SB="https://fungoqxjvmcpfqokqgaa.supabase.co";
async function db(env,path,init={}){const k=env.SUPABASE_SERVICE_ROLE_KEY;if(!k)throw new Error("SUPABASE_SERVICE_ROLE_KEY secret nai");
 const r=await fetch(SB+"/rest/v1"+path,{...init,headers:{apikey:k,Authorization:"Bearer "+k,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});
 const d=await r.json().catch(()=>null);if(!r.ok)throw new Error((d&&d.message)||("DB "+r.status));return d}
const TYPES=["Product Issues","Products Issues","Payment Issues","Suggestions","Complaint","Complain","Error or Bugs"];
export async function onRequest({request,env}){
 try{
  const t0=(request.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");
  let uid=null;if(t0){const s=await db(env,"/ahymart_sessions?token=eq."+encodeURIComponent(t0)+"&limit=1");if(s&&s[0])uid=s[0].user_id}
  if(request.method==="GET"){if(!uid)return Response.json({success:false},{status:401});const rows=await db(env,"/support_messages?user_id=eq."+uid+"&order=created_at.desc");return Response.json({success:true,messages:rows})}
  if(request.method!=="POST")return Response.json({success:false},{status:405});
  const b=await request.json().catch(()=>({}));
  if(!b.name||!b.number||!TYPES.includes(b.type)||!b.message||String(b.message).trim().length<3)
   return Response.json({success:false,message:"সব ঘর ঠিকমতো পূরণ করুন"},{status:400});
  let user_id=null;
  const t=(request.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");
  if(t){try{const s=await db(env,"/ahymart_sessions?token=eq."+encodeURIComponent(t)+"&limit=1");if(s&&s[0])user_id=s[0].user_id}catch(e){}}
  await db(env,"/support_messages",{method:"POST",body:JSON.stringify({user_id,name:String(b.name).trim(),number:String(b.number).trim(),whatsapp:String(b.whatsapp||b.number).trim(),type:b.type,message:String(b.message).trim().slice(0,2000)})});
  return Response.json({success:true,message:"Your Message Is Successfully Submitted For Admin Team Reviews, Admin will Contact You Soon, Check Your Profile Message Section or Whatsapp Number...."});
 }catch(e){return Response.json({success:false,message:e.message},{status:500})}
}
