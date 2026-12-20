import { db } from "./_db.js";
const TYPES=["Product Issues","Products Issues","Payment Issues","Suggestions","Complaint","Complain","Error or Bugs","Stock Notify"];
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
