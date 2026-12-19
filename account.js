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
