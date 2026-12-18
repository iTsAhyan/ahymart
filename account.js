/* AhyMart custom account (own system, hashed passwords server-side) */
(function(){
const KEY="ahymart_custom_token",UKEY="ahymart_custom_user";
window.__ahymartToken=function(){try{return localStorage.getItem(KEY)||""}catch(e){return""}};
window.__ahymartCustomUser=function(){try{return JSON.parse(localStorage.getItem(UKEY)||"null")}catch(e){return null}};
window.__ahymartSetCustom=function(token,user){try{if(token)localStorage.setItem(KEY,token);if(user)localStorage.setItem(UKEY,JSON.stringify(user))}catch(e){}
 if(user){window.__ahymartUser={id:user.id,email:user.email||user.whatsapp||"",name:user.name};window.__ahymartProfile={id:user.id,name:user.name,phone:user.phone||user.whatsapp||"",district:user.district||"",address:user.address||"",email:user.email||"",whatsapp:user.whatsapp||""};
  const l=document.getElementById("accountLabel");if(l)l.textContent=(user.name||"প্রোফাইল").split(" ")[0];
  if(window.renderReviewGate)try{renderReviewGate()}catch(e){}}};
window.__ahymartClearCustom=function(){try{localStorage.removeItem(KEY);localStorage.removeItem(UKEY)}catch(e){}window.__ahymartUser=null;window.__ahymartProfile=null};
window.__ahymartApi=async function(path,body){const r=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+window.__ahymartToken()},body:JSON.stringify(body||{})});
 const d=await r.json().catch(()=>({}));return{ok:r.ok,status:r.status,data:d}};
const u=window.__ahymartCustomUser();if(u&&window.__ahymartToken())window.__ahymartSetCustom(null,u);
/* verify session + notification badge */
if(window.__ahymartToken()){fetch("/api/auth?action=me",{headers:{Authorization:"Bearer "+window.__ahymartToken()}}).then(r=>r.json()).then(d=>{
 if(d.success)window.__ahymartSetCustom(null,d.user);}).catch(()=>{});
 window.__ahymartApi("/api/auth?action=dashboard").then(({data})=>{if(data.success){window.__ahymartDashboard=data;
  const n=(data.notifications||[]).filter(x=>!x.is_read).length;const b=document.getElementById("notifCount");if(b){b.textContent=n;b.hidden=!n}
  const m=(data.messages||[]).filter(x=>x.reply).length;const mb=document.getElementById("msgCount");if(mb){mb.textContent=m;mb.hidden=!m}}}).catch(()=>{});}
window.requireLogin=function(){if(window.__ahymartCustomUser()&&window.__ahymartToken())return true;
 location.href="login.html?next=order&msg="+encodeURIComponent("AhyMart-এর এই প্রোডাক্টটি অর্ডার করতে দয়া করে আপনার অ্যাকাউন্টে লগইন করুন অথবা অ্যাকাউন্ট না থাকলে অ্যাকাউন্ট তৈরি করুন। অ্যাকাউন্ট তৈরি করলে পাবেন ২০ থেকে ৫০ টাকা পর্যন্ত প্রতিটি অর্ডারে বিশেষ ছাড়।");return false};
})();
