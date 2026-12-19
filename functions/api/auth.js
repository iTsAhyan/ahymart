const SB="https://fungoqxjvmcpfqokqgaa.supabase.co";
const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function sha(s){return hex(await crypto.subtle.digest("SHA-256",enc.encode(s)))}
async function hashPw(pw,salt){salt=salt||hex(crypto.getRandomValues(new Uint8Array(16)));let h=salt+":"+pw;for(let i=0;i<10000;i++)h=await sha(h);return salt+"$"+h}
async function checkPw(pw,stored){if(!stored||!stored.includes("$"))return false;return (await hashPw(pw,stored.split("$")[0]))===stored}
function code(n){const c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";const a=crypto.getRandomValues(new Uint8Array(n));return [...a].map(x=>c[x%c.length]).join("")}
function normId(v,channel){v=String(v||"").trim();if(channel==="whatsapp"){v=v.replace(/\D/g,"").replace(/^880/,"0");if(!/^01[3-9]\d{8}$/.test(v))return null;return v}v=v.toLowerCase();return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?v:null}
async function db(env,path,init={}){const k=env.SUPABASE_SERVICE_ROLE_KEY;if(!k)throw new Error("SUPABASE_SERVICE_ROLE_KEY secret nai");
 const r=await fetch(SB+"/rest/v1"+path,{...init,headers:{apikey:k,Authorization:"Bearer "+k,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});
 const d=await r.json().catch(()=>null);if(!r.ok)throw new Error((d&&d.message)||("DB "+r.status));return d}
const J=(o,s=200)=>Response.json(o,{status:s});
async function sendEmail(env,to,cd){
 const subject="AhyMart verification code: "+cd;
 const html=`<p>আপনার AhyMart verification code:</p><h2>${cd}</h2><p>মেয়াদ ১০ মিনিট। কাউকে দেবেন না।</p><p>— AhyMart (ahymart.com)</p>`;
 if(env.BREVO_API_KEY){try{const r=await fetch("https://api.brevo.com/v3/smtp/email",{method:"POST",headers:{"api-key":env.BREVO_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({sender:{name:"AhyMart",email:"noreply@ahymart.com"},to:[{email:to}],subject,htmlContent:html})});if(r.ok)return "brevo"}catch(e){}}
 if(env.RESEND_API_KEY){try{const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:"AhyMart <noreply@ahymart.com>",to:[to],subject,html})});if(r.ok)return "resend"}catch(e){}}
 return null}
async function issueCode(env,id,channel,purpose,captcha){
 const prev=await db(env,`/verification_codes?identifier=eq.${encodeURIComponent(id)}&channel=eq.${channel}&purpose=eq.${purpose}&order=created_at.desc&limit=1`);
 const last=prev&&prev[0];const now=Date.now();
 let resends=0;
 if(last&&now-new Date(last.created_at).getTime()<10*60e3){resends=last.resend_count+1;
   if(now-new Date(last.created_at).getTime()<60e3)return{error:"৬০ সেকেন্ড পর আবার পাঠান",wait:60-Math.floor((now-new Date(last.created_at).getTime())/1000)};
   if(resends>=2&&!captcha)return{captcha:true,error:"Captcha পূরণ করুন"};}
 const cd=channel==="email"?code(5):code(18);
 await db(env,"/verification_codes",{method:"POST",body:JSON.stringify({identifier:id,channel,purpose,code:cd,resend_count:resends,expires_at:new Date(now+10*60e3).toISOString()})});
 let sent=null;if(channel==="email")sent=await sendEmail(env,id,cd);
 return{code:channel==="whatsapp"?cd:undefined,sent,adminVisible:channel==="email"&&!sent,resend_count:resends,expires_in:600}}
async function verifyCode(env,id,channel,purpose,cd){
 const rows=await db(env,`/verification_codes?identifier=eq.${encodeURIComponent(id)}&channel=eq.${channel}&purpose=eq.${purpose}&code=eq.${encodeURIComponent(String(cd||"").trim().toUpperCase())}&used=eq.false&order=created_at.desc&limit=1`);
 const r=rows&&rows[0];if(!r||new Date(r.expires_at)<new Date())return false;
 await db(env,"/verification_codes?id=eq."+r.id,{method:"PATCH",body:JSON.stringify({used:true})});return true}
async function userBy(env,id,channel){const col=channel==="email"?"email":"whatsapp";const r=await db(env,`/ahymart_users?${col}=eq.${encodeURIComponent(id)}&limit=1`);return r&&r[0]}
async function sessionUser(env,req){const t=(req.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");if(!t)return null;
 const s=await db(env,`/ahymart_sessions?token=eq.${encodeURIComponent(t)}&limit=1`);if(!s||!s[0]||new Date(s[0].expires_at)<new Date())return null;
 const u=await db(env,"/ahymart_users?id=eq."+s[0].user_id+"&limit=1");return u&&u[0]}
const pub=u=>u?{id:u.id,name:u.name,email:u.email,whatsapp:u.whatsapp,phone:u.phone,district:u.district,thana:u.thana||"",address:u.address,verified:u.verified}:null;
async function makeSession(env,u){const token=hex(crypto.getRandomValues(new Uint8Array(32)));
 await db(env,"/ahymart_sessions",{method:"POST",body:JSON.stringify({token,user_id:u.id,expires_at:new Date(Date.now()+30*864e5).toISOString()})});
 return{token,user:pub(u)}}
export async function onRequest({request,env}){
 const url=new URL(request.url),action=url.searchParams.get("action")||"";
 try{
  if(action==="wa-verify"&&request.method==="POST"){
    if(!env.VERIFY_BOT_SECRET||request.headers.get("x-verify-secret")!==env.VERIFY_BOT_SECRET)return J({success:false},403);
    const b=await request.json().catch(()=>({}));const from=normId(b.from,"whatsapp");
    const rows=await db(env,`/verification_codes?channel=eq.whatsapp&code=eq.${encodeURIComponent(String(b.code||"").trim().toUpperCase())}&used=eq.false&order=created_at.desc&limit=1`);
    const r=rows&&rows[0];if(!r||new Date(r.expires_at)<new Date())return J({success:false,message:"code match hoyni"});
    await db(env,"/verification_codes?id=eq."+r.id,{method:"PATCH",body:JSON.stringify({used:true})});
    if(r.purpose==="register")await db(env,"/ahymart_users?whatsapp=eq."+encodeURIComponent(r.identifier),{method:"PATCH",body:JSON.stringify({verified:true})});
    return J({success:true,identifier:r.identifier,purpose:r.purpose})}
  if(request.method==="GET"&&action==="me"){const u=await sessionUser(env,request);return u?J({success:true,user:pub(u)}):J({success:false},401)}
  if(request.method!=="POST")return J({success:false},405);
  const b=await request.json().catch(()=>({}));
  if(action==="register"){
    const channel=b.channel==="whatsapp"?"whatsapp":"email";const id=normId(b.identifier,channel);
    if(!id)return J({success:false,message:channel==="email"?"সঠিক ইমেইল দিন":"সঠিক WhatsApp নম্বর দিন"},400);
    if(!b.name||String(b.name).trim().length<3)return J({success:false,message:"নাম দিন"},400);
    if(!b.password||String(b.password).length<6)return J({success:false,message:"পাসওয়ার্ড কমপক্ষে ৬ অক্ষর"},400);
    let u=await userBy(env,id,channel);
    if(u&&u.verified)return J({success:false,message:"এই অ্যাকাউন্ট আগে থেকেই আছে, লগইন করুন"},409);
    const row={name:String(b.name).trim(),password_hash:await hashPw(String(b.password)),verified:false,phone:channel==="whatsapp"?id:"",updated_at:new Date().toISOString()};
    row[channel==="email"?"email":"whatsapp"]=id;
    if(u)await db(env,"/ahymart_users?id=eq."+u.id,{method:"PATCH",body:JSON.stringify(row)});
    else await db(env,"/ahymart_users",{method:"POST",body:JSON.stringify(row)});
    const c=await issueCode(env,id,channel,"register",b.captcha_ok);
    return J({success:!c.error,...c,channel,identifier:id,message:c.captcha?"Captcha পূরণ করে আবার চেষ্টা করুন":c.error||(channel==="email"?(c.sent?"কোড ইমেইলে পাঠানো হয়েছে। Spam/Junk folder-ও চেক করুন।":"কোড তৈরি হয়েছে (email key নেই, admin panel-এ দেখা যাবে)। Spam folder চেক করুন।"):"WhatsApp-এ মেসেজটি ১০ মিনিটের মধ্যে পাঠান।")},c.error?429:200)}
  if(action==="resend"){
    const channel=b.channel==="whatsapp"?"whatsapp":"email";const id=normId(b.identifier,channel);if(!id)return J({success:false},400);
    const c=await issueCode(env,id,channel,b.purpose==="reset"?"reset":"register",b.captcha_ok);
    return J({success:!c.error,...c,message:c.error||"নতুন কোড পাঠানো হয়েছে"},c.error?429:200)}
  if(action==="verify-email"){
    const id=normId(b.identifier,"email");if(!id)return J({success:false},400);
    if(!await verifyCode(env,id,"email","register",b.code))return J({success:false,message:"কোড ভুল বা মেয়াদ শেষ"},400);
    const u=await db(env,"/ahymart_users?email=eq."+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({verified:true})});
    return J({success:true,message:"অ্যাকাউন্ট verified! এখন লগইন করুন।",user:pub(u&&u[0])})}
  if(action==="wa-status"){
    const id=normId(b.identifier,"whatsapp");const u=id&&await userBy(env,id,"whatsapp");
    return J({success:true,verified:!!(u&&u.verified)})}
  if(action==="login"){
    const channel=b.channel==="whatsapp"?"whatsapp":"email";const id=normId(b.identifier,channel);if(!id)return J({success:false,message:"সঠিক তথ্য দিন"},400);
    const u=await userBy(env,id,channel);
    if(!u||!await checkPw(String(b.password||""),u.password_hash))return J({success:false,message:"ইমেইল/নম্বর বা পাসওয়ার্ড ভুল"},401);
    if(!u.verified)return J({success:false,message:"অ্যাকাউন্ট verified নয়। আগে verification সম্পন্ন করুন।",unverified:true,channel,identifier:id},403);
    return J({success:true,...await makeSession(env,u)})}
  if(action==="forgot"){
    const channel=b.channel==="whatsapp"?"whatsapp":"email";const id=normId(b.identifier,channel);if(!id)return J({success:false},400);
    const u=await userBy(env,id,channel);if(!u)return J({success:false,message:"এই অ্যাকাউন্ট পাওয়া যায়নি"},404);
    const c=await issueCode(env,id,channel,"reset",b.captcha_ok);
    return J({success:!c.error,...c,message:c.error||(channel==="email"?"Reset কোড ইমেইলে পাঠানো হয়েছে। Spam folder চেক করুন।":"WhatsApp মেসেজটি পাঠান, তারপর নতুন পাসওয়ার্ড দিন।")},c.error?429:200)}
  if(action==="reset"){
    const channel=b.channel==="whatsapp"?"whatsapp":"email";const id=normId(b.identifier,channel);
    if(!id||!b.password||String(b.password).length<6)return J({success:false,message:"নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষর"},400);
    if(channel==="whatsapp"){
      const rows=await db(env,`/verification_codes?identifier=eq.${encodeURIComponent(id)}&channel=eq.whatsapp&purpose=eq.reset&used=eq.true&order=created_at.desc&limit=1`);
      const r=rows&&rows[0];if(!r||Date.now()-new Date(r.created_at).getTime()>10*60e3)return J({success:false,message:"আগে WhatsApp মেসেজটি পাঠান (১০ মিনিটের মধ্যে)"},400);
    }else if(!await verifyCode(env,id,"email","reset",b.code))return J({success:false,message:"কোড ভুল বা মেয়াদ শেষ"},400);
    await db(env,`/ahymart_users?${channel==="email"?"email":"whatsapp"}=eq.${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify({password_hash:await hashPw(String(b.password)),verified:true})});
    return J({success:true,message:"পাসওয়ার্ড বদল হয়েছে, লগইন করুন।"})}
  if(action==="logout"){const t=(request.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");
    if(t)await db(env,"/ahymart_sessions?token=eq."+encodeURIComponent(t),{method:"DELETE"}).catch(()=>{});return J({success:true})}
  if(action==="profile"){
    const u=await sessionUser(env,request);if(!u)return J({success:false},401);
    const row={name:String(b.name||u.name).trim(),phone:String(b.phone||"").trim(),district:String(b.district||"").trim(),thana:String(b.thana||"").trim(),address:String(b.address||"").trim(),updated_at:new Date().toISOString()};
    let r,thanaSaved=true;
    try{r=await db(env,"/ahymart_users?id=eq."+u.id,{method:"PATCH",body:JSON.stringify(row)})}
    catch(e){if(!/thana/i.test(e.message||""))throw e;thanaSaved=false;const row2={...row};delete row2.thana;r=await db(env,"/ahymart_users?id=eq."+u.id,{method:"PATCH",body:JSON.stringify(row2)})}
    const saved=pub(r&&r[0]);if(saved&&!thanaSaved)saved.thana=row.thana;
    return J({success:true,user:saved,thana_saved:thanaSaved})}
  if(action==="dashboard"||action==="cancel-order"){
    const u=await sessionUser(env,request);if(!u)return J({success:false},401);
    const ident=[u.email,u.whatsapp,u.phone].filter(Boolean);
    let allOrders=[];try{allOrders=await db(env,"/orders?select=*&order=created_at.desc&limit=500")}catch(e){}
    const orders=(allOrders||[]).filter(o=>{const n=(o.note||"");return ident.some(x=>x&&(o.mobile===x||n.includes("account: "+x)))});
    if(action==="cancel-order"){
      /* Only own, still-pending orders. Cancelling also cancels the pending
         payment claim so the verification block clears and a late SMS can
         no longer match it. A matched/approved claim is never touched. */
      const wantNum=String(b.order_number||""),wantId=b.id!=null?String(b.id):"";
      const o=orders.find(x=>(wantNum&&String(x.order_number)===wantNum)||(wantId&&String(x.id)===wantId));
      if(!o)return J({success:false,message:"অর্ডারটি পাওয়া যায়নি"},404);
      if(!["pending","pending_payment"].includes(o.status))
        return J({success:false,message:"এই অর্ডারটি আর বাতিল করা যাবে না (অবস্থা: "+o.status+")"},409);
      if(o.payment_reference){
        const cs=await db(env,"/payment_claims?reference=eq."+encodeURIComponent(o.payment_reference)+"&select=status&limit=1").catch(()=>[]);
        if(cs&&cs[0]&&(cs[0].status==="matched"||cs[0].status==="approved"))
          return J({success:false,message:"পেমেন্ট ইতিমধ্যে verified হয়েছে, এই অর্ডার বাতিল করা যাবে না। সমস্যা হলে Support-এ যোগাযোগ করুন।"},409);
      }
      await db(env,"/orders?id=eq."+o.id,{method:"PATCH",body:JSON.stringify({status:"cancelled"})});
      if(o.payment_reference)
        await db(env,"/payment_claims?reference=eq."+encodeURIComponent(o.payment_reference)+"&status=eq.pending",
          {method:"PATCH",body:JSON.stringify({status:"cancelled"})}).catch(()=>{});
      return J({success:true,message:"অর্ডারটি বাতিল হয়েছে। এখন নতুন অর্ডার করতে পারবেন।",order_number:o.order_number})}
    let claims=[];try{claims=await db(env,"/payment_claims?select=*&order=created_at.desc&limit=200")}catch(e){}
    const refs=new Set(orders.map(o=>o.payment_reference).filter(Boolean));
    /* trxid filter: verification starts only after Confirm Payment, so a
       pending claim without TrxID is "payment বাকি", not verification. */
    claims=(claims||[]).filter(c=>(refs.has(c.reference)||ident.includes(c.mobile)||ident.includes(c.whatsapp))&&c.trxid);
    /* Server-side pending verification: survives logout/login and blocks a
       new order until matched/approved or the order is cancelled. */
    const byRef={};orders.forEach(o=>{if(o.payment_reference)byRef[o.payment_reference]=o});
    const pendClaim=claims.find(c=>c.status==="pending"&&!(byRef[c.reference]&&byRef[c.reference].status==="cancelled"));
    let pendingVerification=null;
    if(pendClaim){const o=byRef[pendClaim.reference]||{};
      const items=Array.isArray(o.items)?o.items:[];
      const first=items[0]&&items[0].name?String(items[0].name):"";
      pendingVerification={reference:pendClaim.reference,order_number:o.order_number||pendClaim.order_number||"",
        product_name:first?(items.length>1?first+" সহ আরও "+(items.length-1)+"টি পণ্য":first):"পূর্বের অর্ডার",
        amount:pendClaim.amount,since:pendClaim.created_at}}
    let notifs=[];try{notifs=await db(env,`/notifications?or=(user_id.eq.${u.id},user_id.is.null)&order=created_at.desc&limit=50`)}catch(e){}
    let msgs=[];try{msgs=await db(env,"/support_messages?user_id=eq."+u.id+"&order=created_at.desc&limit=50")}catch(e){}
    return J({success:true,user:pub(u),orders,claims,pending_verification:pendingVerification,notifications:notifs||[],messages:msgs||[],
      stats:{total:orders.length,cancelled:orders.filter(o=>o.status==="cancelled").length,received:orders.filter(o=>o.status==="delivered").length}})}
  if(action==="notify-read"){const u=await sessionUser(env,request);if(!u)return J({success:false},401);
    await db(env,"/notifications?user_id=eq."+u.id,{method:"PATCH",body:JSON.stringify({is_read:true})}).catch(()=>{});return J({success:true})}
  return J({success:false,message:"unknown action"},400);
 }catch(e){return J({success:false,message:e.message},500)}
}
