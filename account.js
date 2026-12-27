/* AhyMart custom account (own system, hashed passwords server-side).
   Custom login is the source of truth for the header/account gate.
   A stale cached user/token must never paint a logged-in header:
   mismatched stores are cleared immediately, and a token the server
   rejects (401/403 on /me) clears the cache + resets the UI.
   Network errors keep the optimistic state (offline != logged out). */
(function(){
const KEY="ahymart_custom_token",UKEY="ahymart_custom_user";
window.__ahymartToken=function(){try{return localStorage.getItem(KEY)||""}catch(e){return""}};
window.__ahymartCustomUser=function(){try{return JSON.parse(localStorage.getItem(UKEY)||"null")}catch(e){return null}};
function resetLoggedOutUI(){
 window.__ahymartUser=null;window.__ahymartProfile=null;window.__ahymartDashboard=null;
 const l=document.getElementById("accountLabel");if(l)l.textContent="লগইন";
 ["notifCount","msgCount"].forEach(function(id){const b=document.getElementById(id);if(b){b.textContent="0";b.hidden=true}});
 const g=document.getElementById("authGuest"),ub=document.getElementById("authUser");
 if(g)g.hidden=false;if(ub)ub.hidden=true;
 const form=document.getElementById("reviewForm"),gate=document.getElementById("reviewLoginGate"),rn=document.getElementById("reviewName");
 if(form)form.hidden=true;if(gate)gate.hidden=false;if(rn)rn.value="";
 if(window.renderReviewGate)try{renderReviewGate()}catch(e){}
}
window.__ahymartResetLoggedOutUI=resetLoggedOutUI;
window.__ahymartSetCustom=function(token,user,opts){
 /* Thana may exist only in this device's cache (server column pending):
    a /me response with thana:"" must not wipe the locally saved thana,
    or checkout autofills the district but leaves thana unselected.
    opts.thanaAuthoritative (explicit profile save) skips the rescue. */
 if(user&&!user.thana&&!(opts&&opts.thanaAuthoritative)){
  var savedThana="";
  var prev=window.__ahymartCustomUser();
  if(prev&&prev.id===user.id&&prev.thana&&(!user.district||!prev.district||prev.district===user.district))savedThana=prev.thana;
  if(!savedThana){try{var raw=JSON.parse(localStorage.getItem("ahymart_profile_cache")||"null"),lp=raw&&raw.profile;
   if(lp&&lp.thana&&user.district&&lp.district===user.district&&((lp.phone&&(lp.phone===user.phone||lp.phone===user.whatsapp))||(lp.name&&lp.name===user.name)))savedThana=lp.thana;}catch(e){}}
  if(savedThana)user=Object.assign({},user,{thana:savedThana});
 }
 try{if(token)localStorage.setItem(KEY,token);if(user)localStorage.setItem(UKEY,JSON.stringify(user))}catch(e){}
 if(user){window.__ahymartUser={id:user.id,email:user.email||user.whatsapp||"",name:user.name};window.__ahymartProfile={id:user.id,name:user.name,phone:user.phone||user.whatsapp||"",district:user.district||"",thana:user.thana||"",address:user.address||"",email:user.email||"",whatsapp:user.whatsapp||""};
  const l=document.getElementById("accountLabel");if(l)l.textContent=(user.name||"প্রোফাইল").split(" ")[0];
  const g=document.getElementById("authGuest"),ub=document.getElementById("authUser");
  if(g)g.hidden=true;if(ub)ub.hidden=false;
  if(window.renderReviewGate)try{renderReviewGate()}catch(e){}if(window.applyProfileToForm)try{applyProfileToForm()}catch(e){}if(window.applyProfileToCheckout)try{applyProfileToCheckout()}catch(e){}}
 return user;};
window.__ahymartClearCustom=function(){try{localStorage.removeItem(KEY);localStorage.removeItem(UKEY)}catch(e){}resetLoggedOutUI()};
window.__ahymartApi=async function(path,body){const r=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+window.__ahymartToken()},body:JSON.stringify(body||{})});
 const d=await r.json().catch(()=>({}));return{ok:r.ok,status:r.status,data:d}};
function loadDashboard(){
 window.__ahymartApi("/api/auth?action=dashboard").then(function(res){
  if(res.status===401||res.status===403){window.__ahymartClearCustom();return}
  const data=res.data;if(data.success){window.__ahymartDashboard=data;
   const n=(data.notifications||[]).filter(x=>!x.is_read).length;const b=document.getElementById("notifCount");if(b){b.textContent=n;b.hidden=!n}
   const m=(data.messages||[]).filter(x=>x.reply).length;const mb=document.getElementById("msgCount");if(mb){mb.textContent=m;mb.hidden=!m}}}).catch(()=>{});
}
const u=window.__ahymartCustomUser(),tok=window.__ahymartToken();
if(!!u!==!!tok){
 /* Half a session (user without token, or token without user) is stale. */
 window.__ahymartClearCustom();
}else if(u&&tok){
 window.__ahymartSetCustom(null,u);
 /* Verify session; only then load notification/message badges. */
 fetch("/api/auth?action=me",{headers:{Authorization:"Bearer "+tok}})
  .then(function(r){return r.json().catch(()=>({})).then(function(d){return{status:r.status,data:d}})})
  .then(function(res){
   if(res.data&&res.data.success){window.__ahymartSetCustom(null,res.data.user);loadDashboard()}
   else if(res.status===401||res.status===403){window.__ahymartClearCustom()}
   /* 5xx/other: keep optimistic state, server may be briefly down. */
  }).catch(()=>{/* offline: keep optimistic state */});
}
/* Cross-tab login/logout: header follows the other tab immediately. */
window.addEventListener("storage",function(e){
 if(e.key!==KEY&&e.key!==UKEY)return;
 const u2=window.__ahymartCustomUser(),t2=window.__ahymartToken();
 if(u2&&t2)window.__ahymartSetCustom(null,u2);else resetLoggedOutUI();
});
window.requireLogin=function(){if(window.__ahymartCustomUser()&&window.__ahymartToken())return true;
 location.href="login.html?next=order&msg="+encodeURIComponent("AhyMart-এর এই প্রোডাক্টটি অর্ডার করতে দয়া করে আপনার অ্যাকাউন্টে লগইন করুন অথবা অ্যাকাউন্ট না থাকলে অ্যাকাউন্ট তৈরি করুন। অ্যাকাউন্ট তৈরি করলে পাবেন ২০ থেকে ৫০ টাকা পর্যন্ত প্রতিটি অর্ডারে বিশেষ ছাড়।");return false};
})();

/* ===== Pending payment verification (server-side via dashboard) =====
   A claim pending WITH TrxID means Confirm Payment was clicked and auto
   verification is running. It persists across logout/login (payment_claims
   row) and blocks a new order until matched/approved or cancelled from
   orders.html. */
(function(){
window.__ahymartPendingText="পেমেন্ট ভেরিফাই হতে সময় লাগবে। দয়া করে অপেক্ষা করুন সর্বোচ্চ 5 ঘন্টার মধ্যে আপনার পেমেন্ট ভেরিফাই সম্পন্ন হবে। যদি না হয় তাহলে এডমিন সাপোর্ট এ যোগাযোগ করুন অথবা পেমেন্ট এখনো না করে থাকলে Order List থেকে পূর্বের order টি cancel করে, নতুন order সাবমিট করুন।";
function esc(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
window.__ahymartPendingFromDashboard=function(d){
 if(!d||!d.success)return null;
 if(d.pending_verification)return d.pending_verification;
 /* Fallback for an older dashboard response without pending_verification. */
 var byRef={};(d.orders||[]).forEach(function(o){if(o.payment_reference)byRef[o.payment_reference]=o});
 var c=(d.claims||[]).find(function(x){return x.status==="pending"&&x.trxid&&!(byRef[x.reference]&&byRef[x.reference].status==="cancelled")});
 if(!c)return null;
 var o=byRef[c.reference]||{},items=Array.isArray(o.items)?o.items:[];
 var first=items[0]&&items[0].name?String(items[0].name):"";
 return{reference:c.reference,order_number:o.order_number||c.order_number||"",
  product_name:first?(items.length>1?first+" সহ আরও "+(items.length-1)+"টি পণ্য":first):"পূর্বের অর্ডার",
  amount:c.amount,since:c.created_at};
};
/* Fresh check (verification may have completed / order cancelled elsewhere).
   Network/API failure fails open: the order flow itself will surface errors. */
window.__ahymartCheckPendingVerification=async function(){
 if(!window.__ahymartToken()||!window.__ahymartCustomUser())return null;
 try{var r=await window.__ahymartApi("/api/auth?action=dashboard");
  if(r.data&&r.data.success){window.__ahymartDashboard=r.data;
   return window.__ahymartPendingFromDashboard(r.data);}
 }catch(e){}
 return null;
};
window.__ahymartPendingBoxHTML=function(pv){
 return '<div style="text-align:center;line-height:1.8">'
  +'<div class="ahymart-pend-ring" aria-hidden="true"></div>'
  +'<h3 style="margin:8px 0;color:#0a1f44">⏳ পেমেন্ট ভেরিফিকেশন চলছে</h3>'
  +(pv&&pv.product_name?'<p style="margin:4px 0"><strong>'+esc(pv.product_name)+'</strong>'
    +(pv.reference?' • রেফারেন্স: '+esc(pv.reference):'')+'</p>':'')
  +'<p style="margin:6px 0">'+esc(window.__ahymartPendingText)+'</p></div>';
};
function ensureStyle(){
 if(document.getElementById("ahymartPendStyle"))return;
 var st=document.createElement("style");st.id="ahymartPendStyle";
 st.textContent=".ahymart-pend-ring{width:72px;height:72px;margin:8px auto;border-radius:50%;border:8px solid #ffe3c7;border-top-color:#ff7a00;animation:ahymartPendSpin 1s linear infinite}"
  +"@keyframes ahymartPendSpin{to{transform:rotate(360deg)}}";
 document.head.appendChild(st);
}
window.__ahymartEnsurePendingStyle=ensureStyle;
/* Blocking overlay shown when a new order is attempted while the previous
   payment verification is still pending. */
window.__ahymartShowPendingBlock=function(pv){
 ensureStyle();
 var old=document.getElementById("ahymartPendOverlay");if(old)old.remove();
 var ov=document.createElement("div");ov.id="ahymartPendOverlay";
 ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 ov.style.cssText="position:fixed;inset:0;background:rgba(10,31,68,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto";
 var product=(pv&&pv.product_name)||"পূর্বের অর্ডার";
 ov.innerHTML='<div style="background:#fff;border-radius:18px;padding:24px 20px;max-width:480px;width:100%;box-shadow:0 18px 50px rgba(0,0,0,.35);color:#14213d;font-family:system-ui,sans-serif">'
  +window.__ahymartPendingBoxHTML(pv)
  +'<p style="text-align:center;line-height:1.8;margin:10px 0">আগে আপনার পূর্বের <strong>'+esc(product)+'</strong> এর পেমেন্ট ভেরিফাই হবে তারপর আপনি নতুন প্রোডাক্ট order করতে পারবেন। অথবা আপনার Order List এ গিয়ে অর্ডারটি Cancel করুন।</p>'
  +'<a href="orders.html" style="display:block;text-align:center;background:#ff7a00;color:#fff;border-radius:12px;padding:13px 16px;font-weight:800;text-decoration:none;margin:10px 0">📋 Order List-এ যান</a>'
  +'<button type="button" id="ahymartPendClose" style="display:block;width:100%;background:#eef1f6;color:#14213d;border:0;border-radius:12px;padding:12px 16px;font-weight:700;cursor:pointer">বন্ধ করুন</button>'
  +'</div>';
 document.body.appendChild(ov);
 ov.querySelector("#ahymartPendClose").addEventListener("click",function(){ov.remove()});
 ov.addEventListener("click",function(e){if(e.target===ov)ov.remove()});
};
})();

/* Partner referral: ?ref=CODE ধরে 30 দিন রাখা, checkout-এ যুক্ত হয় */
(function(){try{var ref=new URLSearchParams(location.search).get("ref");
 if(ref&&/^[A-Za-z0-9-]{3,20}$/.test(ref))localStorage.setItem("ahymart_ref",JSON.stringify({code:ref.toUpperCase(),exp:Date.now()+30*864e5}));
 window.__ahymartRef=function(){try{var r=JSON.parse(localStorage.getItem("ahymart_ref")||"null");
  return r&&r.exp>Date.now()?r.code:""}catch(e){return""}};
}catch(e){window.__ahymartRef=function(){return""}}})();
