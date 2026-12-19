"use strict";
/* AhyMart storefront — pure vanilla JS.
   Real product photos: drop files into assets/ and set the path in IMAGES below,
   e.g. 1: "assets/comforter.jpg". Empty string = styled gradient placeholder. */
const IMAGES = {11:"assets/products/earbuds-b72.webp",12:"assets/products/neckband.webp",13:"assets/products/clothes-dryer.webp",14:"assets/products/room-heater.webp",15:"assets/products/baby-winter-suit.webp",16:"assets/products/ip-camera-a9.webp",17:"assets/products/razor.webp",18:"assets/products/massage-comb.webp",19:"assets/products/hismile-serum.webp",20:"assets/products/scalp-comb.webp",21:"assets/products/kemei-grooming.webp",22:"assets/products/hair-straightener-comb.webp"};

const VARIANT={};
const PID={};
const MESSENGER = "https://m.me/61597784124546";

const PRODUCTS = [
 {id:11,name:"B72-B 6-in-1 Wireless Earbuds (3 Pairs)",bn:"৩ জোড়া ওয়্যারলেস ইয়ারবাডস ডিজিটাল ডিসপ্লেসহ — এক চার্জে পুরো পরিবারের গান আর কল।",cat:"গ্যাজেট",price:1690,old:2490,icon:"home",grad:["#0a1f44","#ff7a00"]},
 {id:12,name:"FRB N-26 Wireless Neckband Earphone",bn:"ব্লুটুথ ৫.৪ নেকব্যান্ড — লম্বা ব্যাটারি ব্যাকআপ, পরিষ্কার সাউন্ড, সারাদিন আরামে ব্যবহার।",cat:"গ্যাজেট",price:990,old:1390,icon:"home",grad:["#123","#f80"]},
 {id:13,name:"Portable Electric Clothes Dryer",bn:"বৃষ্টি বা শীতে কাপড় শুকানো এখন সহজ — পোর্টেবল ইলেকট্রিক ড্রায়ার, জায়গা কম লাগে।",cat:"হোম ও লিভিং",price:1690,old:2290,icon:"home",grad:["#0a1f44","#2a9d8f"]},
 /* HIDDEN 2026-12-18: supplier code 5385 unlisted/stock-out on dropshipping.com.bd — restore this line when back.
 {id:14,name:"Mini Portable Electric Room Heater",bn:"শীতের রাতে ঘর গরম রাখুন — ছোট্ট পোর্টেবল হিটার, ডেস্ক বা বিছানার পাশে পারফেক্ট।",cat:"হোম ও লিভিং",price:1190,old:1790,icon:"home",grad:["#7f1d1d","#ff7a00"]}, */
 {id:15,name:"Panda Baby Winter Suit",bn:"বাচ্চার জন্য নরম উষ্ণ পান্ডা উইন্টার স্যুট — শীতে আরাম আর কিউট লুক একসাথে।",cat:"হোম ও লিভিং",price:790,old:1090,icon:"shirt",grad:["#334155","#f9a8d4"]},
 {id:16,name:"A9 Wi-Fi Mini IP Camera 1080P",bn:"বাসা-দোকানের নিরাপত্তায় ওয়াই-ফাই মিনি ক্যামেরা — মোবাইলে লাইভ দেখুন যেকোনো জায়গা থেকে।",cat:"গ্যাজেট",price:890,old:1290,icon:"home",grad:["#111827","#2563eb"]},
 {id:17,name:"3 in 1 Rechargeable Women's Razor & Eyebrow Trimmer",bn:"মেয়েদের জন্য রিচার্জেবল রেজর ও আইব্রো ট্রিমার — ব্যথাহীন, সহজে পরিষ্কার লুক।",cat:"বিউটি",price:850,old:1150,icon:"home",grad:["#831843","#f9a8d4"]},
 {id:18,name:"Electric Massage Comb",bn:"মাথার ত্বকে ম্যাসাজ ও চুলের যত্নে ইলেকট্রিক ম্যাসাজ কম্ব — আরামদায়ক প্রতিদিনের কেয়ার।",cat:"বিউটি",price:1790,old:2590,icon:"home",grad:["#312e81","#a78bfa"]},
 {id:19,name:"Hismile Teeth Whitening Serum",bn:"দাঁত সাদা ও উজ্জ্বল হাসির জন্য হোয়াইটেনিং সিরাম — ঘরে বসেই সহজ যত্ন।",cat:"বিউটি",price:690,old:990,icon:"home",grad:["#0e7490","#67e8f9"]},
 {id:20,name:"Scalp Massage Comb",bn:"স্ক্যাল্প ম্যাসাজ কম্ব — চুলের গোড়ায় আরাম, রক্ত সঞ্চালনে সহায়ক।",cat:"বিউটি",price:590,old:850,icon:"home",grad:["#365314","#a3e635"]},
 {id:21,name:"Kemei Grooming Kit",bn:"কেমেই গ্রুমিং কিট — দাড়ি-চুল ট্রিমিংয়ে প্রফেশনাল ফিনিশ ঘরে বসেই।",cat:"বিউটি",price:1090,old:1490,icon:"home",grad:["#111827","#f59e0b"]},
 {id:22,name:"Hair Straightener Comb",bn:"চুল সোজা ও স্মুথ করতে হেয়ার স্ট্রেইটনার কম্ব — দ্রুত, সহজ স্টাইলিং।",cat:"বিউটি",price:850,old:1190,icon:"home",grad:["#7c2d12","#fb923c"]}
];

const KEYWORDS={11:"ইয়ারবাড ইয়ারবাডস এয়ারবাডস ইয়ারফোন হেডফোন কানের earbud earbuds airbuds earphone headphone b72",12:"নেকব্যান্ড নেক ব্যান্ড ইয়ারফোন হেডফোন neckband earphone headphone frb",13:"ড্রায়ার ড্রাইয়ার কাপড় শুকানো শুকনো dryer clothes",14:"হিটার রুম হিটার গরম শীত heater room winter",15:"বেবি বাচ্চা পান্ডা স্যুট শীতের পোশাক baby panda suit winter",16:"ক্যামেরা আইপি ক্যামেরা সিসি সিসিটিভি camera ip cctv a9",17:"রেজর ট্রিমার আইব্রো মেয়েদের razor trimmer eyebrow women",18:"ম্যাসাজ কম্ব চিরুনি মাথা massage comb electric",19:"সিরাম দাঁত সাদা হোয়াইটেনিং serum teeth whitening hismile",20:"স্ক্যাল্প কম্ব চিরুনি মাথা scalp comb",21:"গ্রুমিং কিট কেমেই ট্রিমার দাড়ি grooming kemei trimmer beard",22:"স্ট্রেইটনার কম্ব চিরুনি চুল সোজা straightener comb hair"};
const keywords=p=>KEYWORDS[p.id]||"";

const ICONS = {
  bed:'<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M2 17h20"/><path d="M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>',
  shirt:'<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 5.6 16 3a4 4 0 0 1-8 0L3.6 5.6a2 2 0 0 0-1.2 2.5L4 12l3-1v9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-9l3 1 1.6-3.9a2 2 0 0 0-1.2-2.5z"/></svg>',
  shoe:'<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17h20v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2z"/><path d="M2 17c4 0 6-1.5 8-4l2-2.5c2 2.5 5 4 10 4.5V17"/></svg>',
  home:'<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/></svg>'
};

const $ = s => document.querySelector(s);
const fmt = n => "৳" + n.toLocaleString("en-IN");
const byId = id => PRODUCTS.find(p => p.id === id);
const discount = p => Math.round((1 - p.price / p.old) * 100);

let activeCat = "সব", query = "";
const MAX_QTY = 10; /* per product, until real stock counts exist */
let reviewStats = {}; /* must exist before first renderGrid() paintCardRatings call */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("ahymart_cart") || "{}") || {}; } catch (e) { cart = {}; }
Object.keys(cart).forEach(k => { if (!byId(+k) || !(cart[k] > 0)) delete cart[k]; else cart[k] = Math.min(MAX_QTY, Math.floor(cart[k])); });

function saveCart(){ try { localStorage.setItem("ahymart_cart", JSON.stringify(cart)); } catch (e) {} }
function cartCount(){ return Object.values(cart).reduce((a, b) => a + b, 0); }
function subtotal(){ return Object.entries(cart).reduce((s, [id, q]) => s + byId(+id).price * q, 0); }
function delivery(){ return cartCount() ? +$("#areaSelect").value : 0; }

function imgHTML(p){
  if (IMAGES[p.id]) return `<img src="${IMAGES[p.id]}" alt="${p.name}" loading="lazy">`;
  const letter = (p.name.replace(/^[^A-Za-z]+/, "").charAt(0) || "A").toUpperCase();
  return `${ICONS[p.icon]}<span class="ph-letter" aria-hidden="true">${letter}</span>`;
}
function gradStyle(p){ return IMAGES[p.id] ? "" : `style="background:linear-gradient(135deg,${p.grad[0]},${p.grad[1]})"`; }

function renderGrid(){
  const ORDER=[11,12,13,14,15,16,17,18,19,20,21,22,1,5,6,4,2,3,7,8,9,10];
  const trend=p=>{const n=p.name.toLowerCase();let s=0;
    if(ORDER.includes(p.id))s+=1000-ORDER.indexOf(p.id)*10;
    [["earbuds",90],["neckband",85],["dryer",80],["heater",75],["baby",70],["camera",65]].forEach(([k,v])=>{if(n.includes(k))s+=v});
    s+=Math.max(0,30-p.price/60); return s};
  const list = [...PRODUCTS].sort((a,b)=>trend(b)-trend(a)).filter(p =>
    (query.trim() || activeCat === "সব" || p.cat === activeCat) &&
    (p.name + " " + p.bn + " " + p.cat + " " + keywords(p)).toLowerCase().includes(query.toLowerCase()));
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-product-id="${p.id}" style="animation-delay:${i * 60}ms">
      <div class="card-img" ${gradStyle(p)} data-open="${p.id}" role="button" aria-label="${p.name} বিস্তারিত">
        ${imgHTML(p)}<span class="badge">-${discount(p)}% ছাড়</span>
      </div>
      <div class="card-body">
        <span class="cat-tag">${p.cat}</span>
        <h3 data-open="${p.id}">${p.name}</h3>
        <div class="card-rating" data-rating="${p.id}">☆☆☆☆☆ <small>এখনো রিভিউ নেই</small></div>
        <div class="price-row"><span class="price">${fmt(p.price)}</span><span class="old">${fmt(p.old)}</span><span class="save">সাশ্রয় ${fmt(p.old - p.price)}</span></div>
        <div class="card-actions">
          <button class="btn btn-outline" data-open="${p.id}">বিস্তারিত</button><button class="btn btn-outline" data-add="${p.id}">🛒 কার্টে</button>
          <button class="btn btn-primary" data-buy="${p.id}">অর্ডার করুন</button>
        </div>
      </div>
    </article>`).join("");
  $("#emptyMsg").hidden = list.length > 0;
  if (!list.length) $("#emptyMsg").textContent = "দুঃখিত, এই নামে কোনো পণ্য পাওয়া যায়নি। অন্য নামে খুঁজে দেখুন, বা সব পণ্য দেখতে সার্চ মুছে দিন।";
  if(window.paintCardRatings)paintCardRatings();
}

function renderCart(pop){
  const n = cartCount(), badge = $("#cartCount");
  badge.textContent = n;
  if (pop) { badge.classList.remove("pop"); void badge.offsetWidth; badge.classList.add("pop"); }
  const box = $("#drawerItems");
  if (!n) {
    box.innerHTML = `<div class="cart-empty"><span class="big">🛒</span>আপনার কার্ট খালি।<br>পছন্দের পণ্য যোগ করুন!</div>`;
  } else {
    box.innerHTML = Object.entries(cart).map(([id, q]) => {
      const p = byId(+id);
      return `<div class="cart-item">
        <div class="cart-thumb" ${gradStyle(p)}>${imgHTML(p)}</div>
        <div class="cart-info">
          <strong>${p.name}</strong><small>${fmt(p.price)} × ${q}</small>
          <div class="cart-line">
            <div class="qty small"><button data-dec="${p.id}" aria-label="কমান">−</button><strong>${q}</strong><button data-inc="${p.id}" aria-label="বাড়ান">+</button></div>
            <strong>${fmt(p.price * q)}</strong>
          </div>
          <button class="remove" data-remove="${p.id}">✕ সরিয়ে ফেলুন</button>
        </div></div>`;
    }).join("");
  }
  $("#subTotal").textContent = fmt(subtotal());
  $("#delCharge").textContent = fmt(delivery());
  $("#grandTotal").textContent = fmt(subtotal() + delivery());
  $("#checkoutBtn").disabled = !n;
  $("#coSubmit").disabled = !n;
  if($("#copyBtn"))$("#copyBtn").disabled = !n;
  $("#areaSelect").disabled = !n;
  saveCart();
}

let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 2600);
}

function addToCart(id, qty){
  const before = cart[id] || 0;
  cart[id] = Math.min(MAX_QTY, before + qty);
  renderCart(true);
  toast(cart[id] < before + qty
    ? `⚠️ এক পণ্য সর্বোচ্চ ${MAX_QTY}টি নেওয়া যাবে`
    : `✅ ${byId(id).name} কার্টে যোগ হয়েছে`);
}

/* overlays */
function openOverlay(sel){
  document.querySelectorAll(".overlay").forEach(o => { o.hidden = true; });
  $(sel).hidden = false;
  document.body.style.overflow = "hidden";
}
function closeOverlay(sel){
  $(sel).hidden = true;
  if (!document.querySelector(".overlay:not([hidden])")) document.body.style.overflow = "";
}
document.querySelectorAll(".overlay").forEach(o =>
  o.addEventListener("click", e => { if (e.target === o) closeOverlay("#" + o.id); }));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll(".overlay").forEach(o => closeOverlay("#" + o.id));
});

/* product modal */
let modalId = null, modalQty = 1;
function openModal(id){
  const p = byId(id); modalId = id; modalQty = 1;
  $("#modalImg").innerHTML = imgHTML(p) + `<span class="badge">-${discount(p)}% ছাড়</span>`;
  $("#modalImg").style.background = IMAGES[p.id] ? "" : `linear-gradient(135deg,${p.grad[0]},${p.grad[1]})`;
  $("#modalCat").textContent = p.cat;
  $("#modalName").textContent = p.name;
  $("#modalDesc").textContent = p.bn;
  $("#modalPrice").textContent = fmt(p.price);
  $("#modalOld").textContent = fmt(p.old);
  $("#modalSave").textContent = "সাশ্রয় " + fmt(p.old - p.price);
  $("#qtyVal").textContent = modalQty;
  if(location.hash!=="#product-"+id)history.replaceState(null,"","#product-"+id);
  openOverlay("#modalOverlay");
  try{loadReviews(id);}catch(e){if(window.__ahymartInlineLoadReviews)window.__ahymartInlineLoadReviews(id);}
}
function closeModal(){closeOverlay("#modalOverlay");if(/^#product-\d+$/.test(location.hash))history.replaceState(null,"",location.pathname+location.search);}
window.openProduct=openModal;
function paintModalQty(){const p=byId(modalId);$("#qtyVal").textContent=modalQty;if(p){$("#modalPrice").textContent=fmt(p.price*modalQty);$("#modalOld").textContent=fmt(p.old*modalQty);$("#modalSave").textContent="সাশ্রয় "+fmt((p.old-p.price)*modalQty);}}
$("#qtyMinus").onclick = () => { modalQty = Math.max(1, modalQty - 1); paintModalQty(); };
$("#qtyPlus").onclick = () => { if (modalQty >= MAX_QTY) { toast(`⚠️ এক পণ্য সর্বোচ্চ ${MAX_QTY}টি নেওয়া যাবে`); return; } modalQty++; paintModalQty(); };
$("#modalClose").onclick = closeModal;
$("#modalAdd").onclick = () => { addToCart(modalId, modalQty); closeModal(); };
$("#modalBuy").onclick = () => { if(window.requireLogin&&!window.requireLogin())return; addToCart(modalId, modalQty); closeModal(); openOverlay("#drawerOverlay"); };

/* grid + chips + search */
$("#grid").addEventListener("click", e => {
  const add = e.target.closest("[data-add]"), buy = e.target.closest("[data-buy]"), open = e.target.closest("[data-open]");
  if (add) addToCart(+add.dataset.add, 1);
  else if (buy) { if(window.requireLogin&&!window.requireLogin())return; addToCart(+buy.dataset.buy, 1); openOverlay("#drawerOverlay"); }
  else if (open) openModal(+open.dataset.open);
});
function setCat(cat){
  activeCat = cat; query = "";
  const inp = $("#searchInput"); if (inp) inp.value = "";
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  renderGrid();
}
window.__ahymartSetCat=setCat; /* chip clicks: inline chipInline() in index.html */
/* footer categories: inline footCatInline() */
window.__ahymartSearch=q=>{query=q;if(q.trim()){activeCat="সব";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.cat==="সব"));}renderGrid();}; /* search: inline searchInline() */

/* cart drawer */
window.__ahymartRenderCart=renderCart;window.__ahymartOpenOverlay=openOverlay; /* cart: inline openCartInline() */
/* drawer close: inline closeOverlayInline() */
$("#areaSelect").addEventListener("change", () => renderCart());
$("#drawerItems").addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if (inc) { const id = inc.dataset.inc; if (cart[id] >= MAX_QTY) { toast(`⚠️ এক পণ্য সর্বোচ্চ ${MAX_QTY}টি নেওয়া যাবে`); return; } cart[id]++; }
  else if (dec) { const id = dec.dataset.dec; cart[id] = Math.max(1, cart[id] - 1); }
  else if (rem) delete cart[rem.dataset.remove];
  else return;
  renderCart();
});

/* checkout */
/* ===== Payment: COD = delivery charge advance, product price on delivery;
   Full advance = total advance. Both bKash/Nagad/Rocket + reference code. ===== */
const PAYMENT_NUMBERS = window.PAYMENT_NUMBERS || {bkash:"01821530064",nagad:"01821530064",rocket:"01821530064"};
let payReference = "";
function genReference(){const c="ABCDEFGHJKMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<6;i++)s+=c[Math.floor(Math.random()*c.length)];return "AHY-"+s;}
function payChoice(){const m=document.querySelector('input[name="payMethod"]:checked');return m?m.value:"cod";}
function payProvider(){const m=document.querySelector('input[name="payProvider"]:checked');return m?m.value:"bkash";}
function payAmountType(){return payChoice()==="advance"?"full":"delivery";}
let appliedCoupon=null;
function loginDiscount(){if(!(window.__ahymartCustomUser&&window.__ahymartCustomUser()))return 0;const t=subtotal();return t>=2000?50:t>=1000?30:t>0?20:0;}
function couponDiscount(){return appliedCoupon?appliedCoupon.amount:0;}
function totalDiscount(){return Math.min(150,subtotal(),loginDiscount()+couponDiscount());}
function grandTotal(){return Math.max(delivery(),subtotal()+delivery()-totalDiscount());}
function dueOnDelivery(){return payChoice()==="advance"?0:Math.max(0,subtotal()-totalDiscount());}
function payAmount(){return payAmountType()==="full"?grandTotal():delivery();}
async function applyCoupon(){
  const inp=$("#coCoupon"),msg=$("#couponMsg");if(!inp)return;
  const code=inp.value.trim().toUpperCase();
  if(!code){appliedCoupon=null;if(msg)msg.textContent="";renderCheckoutSummary();return;}
  if(msg)msg.textContent="⏳ কুপন যাচাই হচ্ছে...";
  try{const r=await fetch("/api/coupon",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"validate",code})});
    const d=await r.json().catch(()=>({}));
    if(r.ok&&d.valid){appliedCoupon={code,amount:+d.amount};if(msg)msg.textContent="✅ কুপন লেগেছে: "+code+" — ৳"+d.amount+" ছাড়";}
    else{appliedCoupon=null;if(msg)msg.textContent="❌ "+(d.message||"কুপনটি সঠিক নয় বা মেয়াদ শেষ।");}
  }catch(e){appliedCoupon=null;if(msg)msg.textContent="❌ কুপন যাচাই করা যায়নি, আবার চেষ্টা করুন।";}
  renderCheckoutSummary();
}
window.__ahymartApplyCoupon=applyCoupon;
function renderCheckoutSummary(){
  const area=+$("#areaSelect").value===70?"ঢাকার ভিতরে":"ঢাকার বাইরে",full=payChoice()==="advance";
  const ld=loginDiscount(),cd=couponDiscount(),td=totalDiscount();
  $("#coSummary").innerHTML=
    Object.entries(cart).map(([id,q])=>`<div><span>${byId(+id).name} × ${q}</span><span>${fmt(byId(+id).price*q)}</span></div>`).join("")+
    `<div><span>সাবটোটাল</span><span>${fmt(subtotal())}</span></div>
     ${window.__ahymartUser?`<div><span>🎁 লগইন ছাড় (প্রতি অর্ডারে)</span><span>−${fmt(ld)}</span></div>`:`<div><span>🎁 লগইন করলেই প্রতি অর্ডারে ৳20–৳50 ছাড় পাবেন</span><span>−${fmt(0)}</span></div>`}
     ${appliedCoupon?`<div><span>🎟️ কুপন ছাড় (${appliedCoupon.code})</span><span>−${fmt(cd)}</span></div>`:""}
     ${td?`<div><span>মোট ছাড়</span><span>−${fmt(td)}</span></div>`:""}
     <div><span>⚠️ অগ্রিম বিকাশ/নগদ/রকেটে দিতে হবে (${full?"পুরো টাকা: পণ্য + ডেলিভারি চার্জ − ছাড়":"ক্যাশ অন ডেলিভারি: শুধু ডেলিভারি চার্জ, "+area})</span><span>${fmt(payAmount())}</span></div>
     <div><span>ডেলিভারির সময় দিতে হবে (পণ্যের দাম${td?" − ছাড়":""})</span><span>${fmt(dueOnDelivery())}</span></div>
     <div class="grand"><span>সর্বমোট</span><span>${fmt(grandTotal())}</span></div>`;
}
window.__ahymartPayUI=function(){
  const full=payChoice()==="advance";
  const ex=$("#payExplain");if(ex)ex.textContent=full?"ফুল অগ্রিম: পুরো টাকা (পণ্যের দাম + ডেলিভারি চার্জ) epay পেজে পাঠাবেন। ডেলিভারির সময় আর টাকা দিতে হবে না।":"ক্যাশ অন ডেলিভারি: শুধু ডেলিভারি চার্জ epay পেজে অগ্রিম পাঠাবেন। পণ্যের দাম ডেলিভারির সময় দেবেন।";
  if(!$("#checkoutOverlay").hidden)renderCheckoutSummary();
};
async function submitPaymentClaim(ref,orderNumber){
  const SB="https://fungoqxjvmcpfqokqgaa.supabase.co",KEY="sb_publishable_US9-otWBC2mc6ws6xF7LNw_t9XbVruk";
  const row={reference:ref,order_number:String(orderNumber||""),customer_name:$("#coName").value.trim(),mobile:$("#coMobile").value.replace(/[\s-]/g,""),provider:"bkash",amount:payAmount(),amount_type:payAmountType(),trxid:null,sender_phone:null,status:"pending"};
  const r=await fetch(SB+"/rest/v1/payment_claims",{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row)});
  return r.ok;
}
async function checkPaymentStatus(ref){
  try{const r=await fetch("/api/payment-status?reference="+encodeURIComponent(ref));const d=await r.json();
    if(d.found&&(d.status==="matched"||d.status==="approved"))toast("✅ পেমেন্ট মিলেছে! রেফারেন্স: "+ref);
    return d;}catch(e){return null;}
}

function orderMessage(){
  const name = $("#coName").value.trim(), mobile = $("#coMobile").value.trim(),
        address = $("#coAddress").value.trim(), note = $("#coNote").value.trim();
  const area = +$("#areaSelect").value === 70 ? "ঢাকার ভিতরে" : "ঢাকার বাইরে";
  const lines = Object.entries(cart).map(([id, q], i) => {
    const p = byId(+id);
    return `${i + 1}. ${p.name} × ${q} = ${fmt(p.price * q)}`;
  });
  return [
    "🛍️ নতুন অর্ডার — AhyMart (ahymart.com)", "",
    ...lines, "",
    `সাবটোটাল: ${fmt(subtotal())}`,
    ...(loginDiscount()?[`🎁 লগইন ছাড়: −${fmt(loginDiscount())}`]:[]),
    ...(appliedCoupon?[`🎟️ কুপন ছাড় (${appliedCoupon.code}): −${fmt(couponDiscount())}`]:[]),
    ...(totalDiscount()?[`মোট ছাড়: −${fmt(totalDiscount())}`]:[]),
    payChoice()==="advance"?`📱 ফুল অগ্রিম পরিমাণ ${fmt(payAmount())} (পণ্য + ডেলিভারি চার্জ − ছাড়) — পেমেন্ট epay.ahymart.com-এ`:`🚚 ক্যাশ অন ডেলিভারি — ডেলিভারি চার্জ অগ্রিম ${fmt(delivery())} (${area}) — পেমেন্ট epay.ahymart.com-এ`,
    `ডেলিভারির সময় দিতে হবে (পণ্যের দাম − ছাড়): ${fmt(dueOnDelivery())}`,
    `সর্বমোট: ${fmt(grandTotal())}`, "",
    `নাম: ${name}`, `মোবাইল: ${mobile}`, `ঠিকানা: ${address}`,
    ...(note ? [`নোট: ${note}`] : [])
  ].join("\n");
}
function validate(){
  const name = $("#coName").value.trim(), mobile = $("#coMobile").value.replace(/[\s-]/g, ""),
        address = $("#coAddress").value.trim(), err = $("#coError");
  let msg = "";
  if (!cartCount()) msg = "কার্ট খালি — আগে পণ্য যোগ করুন।";
  else if (name.length < 3) msg = "অনুগ্রহ করে আপনার নাম লিখুন।";
  else if (!/^01[3-9]\d{8}$/.test(mobile)) msg = "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।";
  else if (!$("#coDistrict").value) msg = "জেলা বেছে নিন।";
  else if (!$("#coThana").value) msg = "থানা / উপজেলা বেছে নিন।";
  else if (address.length < 10) msg = "সম্পূর্ণ ঠিকানা লিখুন (বাসা, রোড, এলাকা, জেলা)।";
  err.textContent = msg; err.hidden = !msg;
  return !msg;
}
/* New order is blocked while the previous payment verification is pending
   (server-side claim; see account.js). Checked on checkout open AND submit. */
async function pendingVerificationBlock(){
  if(!window.__ahymartCheckPendingVerification)return false;
  const pv=await window.__ahymartCheckPendingVerification();
  if(pv){window.__ahymartShowPendingBlock(pv);return true;}
  return false;
}
$("#checkoutBtn").onclick = async () => {
  if(window.requireLogin&&!window.requireLogin())return;
  if (!cartCount()) return;
  if(await pendingVerificationBlock())return;
  renderCheckoutSummary();
  if(window.applyProfileToCheckout)applyProfileToCheckout();
  payReference=genReference(); if(window.__ahymartPayUI)window.__ahymartPayUI(); closeOverlay("#drawerOverlay"); openOverlay("#checkoutOverlay");
};
/* checkout close: inline closeOverlayInline() */

async function copyOrder(){
  const text = orderMessage();
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove(); return ok;
  }
}
if($("#copyBtn"))$("#copyBtn").onclick = async () => {
  if (!validate()) return;
  toast(await copyOrder() ? "📋 অর্ডার মেসেজ কপি হয়েছে!" : "কপি করা যায়নি, আবার চেষ্টা করুন");
};
const thanaCache={};
function normPlace(s){return String(s==null?"":s).replace(/[\u200c\u200d]/g,"").replace(/\s+/g," ").trim().toLowerCase();}
async function loadThanas(districtId,sel,selectedThana){
  if(!sel)return;
  /* Latest call wins: autofill can fire several times (page load, /me,
     checkout open); a slower earlier load must not reset the selection
     or append duplicate options after a later one. */
  const seq=(sel._thanaSeq=(sel._thanaSeq||0)+1);
  sel.innerHTML='<option value="">'+(districtId?'থানা / উপজেলা বেছে নিন':'আগে জেলা বেছে নিন')+'</option>';
  if(!districtId)return;
  try{
    let list=thanaCache[districtId];
    if(!list){
      const r=await fetch("/api/thanas/"+districtId); const d=await r.json();
      list=thanaCache[districtId]=d.data||[];
    }
    if(seq!==sel._thanaSeq)return;
    list.forEach(x=>{const o=document.createElement("option");o.value=x.id;o.dataset.name=x.name||"";o.dataset.bn=x.bn_name||"";o.textContent=x.bn_name||x.name;sel.appendChild(o);});
    if(selectedThana){
      const want=String(selectedThana).trim(),nw=normPlace(want);
      const opt=[...sel.options].find(o=>o.value===want||normPlace(o.textContent)===nw||normPlace(o.dataset.name)===nw||normPlace(o.dataset.bn)===nw);
      if(opt)sel.value=opt.value;
    }
  }catch(err){}
}
window.__ahymartLoadThanas=loadThanas;
/* Profile thana select follows the profile district select (whose value is
   the district name; the numeric id lives in dataset.id). */
window.__ahymartLoadProfileThanas=function(selectedThana){
  const dsel=$("#profileDistrict"),tsel=$("#profileThana");
  if(!dsel||!tsel)return Promise.resolve();
  const opt=dsel.selectedIndex>=0?dsel.options[dsel.selectedIndex]:null;
  const districtId=opt&&opt.dataset?opt.dataset.id:"";
  return loadThanas(districtId,tsel,selectedThana!=null?selectedThana:(window.__ahymartProfile&&window.__ahymartProfile.thana));
};
async function loadDistricts(){
  try{
    const r=await fetch("/api/districts"); const d=await r.json();
    const sel=$("#coDistrict"), psel=$("#profileDistrict");
    (d.data||[]).forEach(x=>{
      const o=document.createElement("option");o.value=x.id;o.dataset.name=x.name||"";o.textContent=x.bn_name||x.name;sel.appendChild(o);
      if(psel){const p=document.createElement("option");p.value=x.bn_name||x.name;p.dataset.id=x.id;p.dataset.name=x.name||"";p.textContent=x.bn_name||x.name;psel.appendChild(p);}
    });
    if(window.__ahymartProfile){applyProfileToCheckout();if(window.applyProfileToForm)applyProfileToForm();}
  }catch(e){}
}
$("#coDistrict").addEventListener("change", e=>{loadThanas(e.target.value,$("#coThana"));});
if($("#profileDistrict"))$("#profileDistrict").addEventListener("change", ()=>{window.__ahymartLoadProfileThanas("");});
loadDistricts();
async function handleCheckoutSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__checkoutHandled)return;e.__checkoutHandled=true;}
  if(window.requireLogin&&!window.requireLogin())return;
  if (!validate()) return;
  if(await pendingVerificationBlock())return;
  try{const br=await fetch("https://fungoqxjvmcpfqokqgaa.supabase.co/rest/v1/rpc/is_banned",{method:"POST",headers:{apikey:"sb_publishable_US9-otWBC2mc6ws6xF7LNw_t9XbVruk",Authorization:"Bearer sb_publishable_US9-otWBC2mc6ws6xF7LNw_t9XbVruk","Content-Type":"application/json"},body:JSON.stringify({p_mobile:$("#coMobile").value.replace(/\D/g,""),p_email:(window.__ahymartUser&&window.__ahymartUser.email)||""})});
    if(br.ok&&await br.json()===true){toast("⛔ দুঃখিত, এই নম্বর থেকে অর্ডার করা যাবে না। যোগাযোগ: support@ahymart.com");return;}}catch(e){}
  const btn=$("#coSubmit"); btn.disabled=true; btn.textContent="⏳ অর্ডার পাঠানো হচ্ছে...";
  const payload={
    external_order_id:"AHYMART-"+Date.now(),
    shipping_name:$("#coName").value.trim(),
    shipping_phone:$("#coMobile").value.replace(/[\s-]/g,""),
    shipping_address:$("#coAddress").value.trim(),
    district_id:+$("#coDistrict").value,
    thana_id:+$("#coThana").value,
    shipping_charge:delivery(),
    adv_charge:0, discount_amount:totalDiscount(),
    reseller_note:$("#coNote").value.trim()||"AhyMart website order",
    cart_items:Object.entries(cart).map(([id,q])=>({product_id:PID[+id],quantity:q,reseller_price:byId(+id).price,variant:VARIANT[+id]||{size:"F"}}))
  };
  const method=payChoice(), ref=payReference||genReference();
  payload.reseller_note=(payload.reseller_note||"")+" | payment: "+method+" "+fmt(payAmount())+" ref "+ref+" amount_type: "+payAmountType()+" | discount: "+totalDiscount()+" login_discount: "+loginDiscount()+(appliedCoupon?" coupon: "+appliedCoupon.code+" coupon_discount: "+couponDiscount():"")+" | status: pending_payment";
  try{
    const orderNumber="AHYMART-"+Date.now();
    const lr=await fetch("/api/log-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,order_number:orderNumber,items:Object.entries(cart).map(([id,q])=>({name:byId(+id).name,price:byId(+id).price,qty:q})),total:grandTotal(),discount:totalDiscount(),login_discount:loginDiscount(),coupon:appliedCoupon?appliedCoupon.code:null,coupon_discount:couponDiscount(),payment_method:method,payment_reference:ref,status:'pending',user_email:(window.__ahymartUser&&window.__ahymartUser.email)||'',user_id:(window.__ahymartUser&&window.__ahymartUser.id)||'',at:new Date().toISOString()})});
    if(!lr.ok)throw new Error("log failed");
    if(appliedCoupon){try{await fetch("/api/coupon",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"redeem",code:appliedCoupon.code,order_number:orderNumber})});}catch(e){}}
    await submitPaymentClaim(ref,orderNumber).catch(()=>false);
    const epayUrl="https://epay.ahymart.com/?ref="+encodeURIComponent(ref)+"&amount="+encodeURIComponent(payAmount())+"&type="+encodeURIComponent(payAmountType());
    cart={}; saveCart(); renderCart(); closeOverlay("#checkoutOverlay");
    toast("✅ অর্ডার পেয়েছি! পেমেন্ট পেজে নিয়ে যাচ্ছি...");
    setTimeout(()=>{location.href=epayUrl;},600);
  }catch(err){
    toast("⚠️ নেটওয়ার্ক সমস্যা — মেসেঞ্জারে অর্ডার পাঠান");
    await copyOrder(); window.open(MESSENGER,"_blank","noopener");
  }
  btn.disabled=false; btn.textContent="✅ অর্ডার করে পেমেন্টে যান";
}
window.__ahymartCheckoutSubmit=handleCheckoutSubmit;
$("#coForm").addEventListener("submit",handleCheckoutSubmit);

$("#year").textContent = new Date().getFullYear();
document.querySelectorAll(".overlay").forEach(o => { o.hidden = true; });
document.body.style.overflow = "";
renderGrid();
renderCart();

/* order tracking */
const STATUS_BN={placed:"অর্ডার গৃহীত হয়েছে",processing:"প্যাক করা হচ্ছে",shipped:"কুরিয়ারে পাঠানো হয়েছে",delivered:"ডেলিভারি সম্পন্ন ✅",returned:"ফেরত এসেছে",cancelled:"বাতিল হয়েছে",refunded:"টাকা ফেরত দেওয়া হয়েছে"};
/* track link: inline openTrackInline() */
/* track close: inline closeOverlayInline() */
async function handleTrackSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__trackHandled)return;e.__trackHandled=true;}
  const box=$("#trackResult");
  const order=$("#trackOrder").value.trim(),phone=$("#trackPhone").value.replace(/\D/g,"");
  if(!order){box.innerHTML="⚠️ অর্ডার নম্বরটি দিন।";$("#trackOrder").focus();return;}
  if(phone.length<11){box.innerHTML="⚠️ অর্ডারের সময় দেওয়া ১১ ডিজিটের মোবাইল নম্বরটি দিন।";$("#trackPhone").focus();return;}
  box.innerHTML="⏳ খোঁজা হচ্ছে...";
  try{
    const r=await fetch(`/api/track?order=${encodeURIComponent(order)}&phone=${encodeURIComponent(phone)}`);
    const d=await r.json().catch(()=>({}));
    if(d.success&&d.data){
      const o=d.data;
      box.innerHTML=`<div class="co-summary"><div><span>অর্ডার নম্বর</span><span>${escHtml(o.order_number)}</span></div><div><span>অবস্থা</span><span>${escHtml(STATUS_BN[o.status]||o.status||"-")}</span></div><div><span>পেমেন্ট</span><span>${escHtml(o.payment_status||"-")}</span></div><div class="grand"><span>ডেলিভারিতে দিতে হবে</span><span>${fmt(o.cod_amount||0)}</span></div></div><p class="modal-note">সাধারণত ২–৫ দিনে ডেলিভারি হয়।</p>`;
    }else box.innerHTML="⚠️ "+escHtml(d.message||"অর্ডার পাওয়া যায়নি। অর্ডার নম্বর ও মোবাইল নম্বর ঠিক আছে কিনা দেখুন।");
  }catch(err){box.innerHTML="⚠️ নেটওয়ার্ক সমস্যা, আবার চেষ্টা করুন।";}
}
window.__ahymartTrackSubmit=handleTrackSubmit;
$("#trackForm").addEventListener("submit",handleTrackSubmit);

/* Catalog loading disabled: products will be added later after website fixes. */

/* menu drawer: inline handlers in index.html (toggleMenu/menuCatInline/
   openTrackInline/openChatInline) — no app.js duplicates, so one tap can
   never toggle twice and cancel itself. */
const openMenu=o=>{if(window.setMenuInline)window.setMenuInline(o);else{$("#menuDrawer").hidden=!o;$("#menuBackdrop").hidden=!o}};

/* chat + voice assistant */
let chatOpened=false;
function openChat(){if(window.openChatInline){window.openChatInline();return;}$("#chatBox").hidden=false;if(!chatOpened&&!$("#chatBox").dataset.greeted){chatOpened=true;$("#chatBox").dataset.greeted=1;botSay("আসসালামু আলাইকুম! আমি আইরা, AhyMart-এর সেলসওম্যান 😊\nকোন পণ্যের দাম জানতে চান? লিখুন অথবা 🎤 চেপে মুখে বলুন।")}}
/* chat close/send/quick/voice: inline handlers in index.html */
/* Bot replies may contain markdown (**bold** etc. from the AI chat).
   Render a safe subset: escape HTML first, then bold/italic/code/links,
   so literal ** never shows and reply text can never inject markup. */
function chatMd(t){
  let h=String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  h=h.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  h=h.replace(/(^|[^"'>])(https?:\/\/[^\s<]+)/g,'$1<a href="$2" target="_blank" rel="noopener">$2</a>');
  h=h.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  h=h.replace(/__([^_]+)__/g,"<strong>$1</strong>");
  h=h.replace(/(^|[^*])\*([^\n*]+)\*/g,"$1<em>$2</em>");
  h=h.replace(/`([^`]+)`/g,"<code>$1</code>");
  h=h.replace(/^#{1,6}\s+/gm,"").replace(/\*\*/g,"");
  return h;
}
window.__ahymartChatMd=chatMd;
function addMsg(t,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");if(me)d.textContent=t;else d.innerHTML=chatMd(t);$("#chatMsgs").appendChild(d);$("#chatMsgs").scrollTop=1e9}
function speak(t){try{const clean=String(t).replace(/\*\*([^*]+)\*\*/g,"$1").replace(/__([^_]+)__/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/[🤖🛍️❄️✅💰🚚🛒🎤💬]/g,"");const u=new SpeechSynthesisUtterance(clean);u.lang="bn-BD";speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function botSay(t,voice){addMsg(t,false);if(voice)speak(t)}
/* Catalog/about intents — "ki ki pawa jay" is a shop question, never refuse. */
const CATALOG_RE=new RegExp([
  "(কি\\s*কি|কী\\s*কী|কিকি|ki\\s*ki|kiki)(?![^?।]*(পারো|পারেন|করতে|paro|paren|korte))",
  "(সব|শব|sob|shob|all)\\s*(পণ্য|প্রোডাক্ট|product|ponno|items?)",
  "পণ্যের\\s*(তালিকা|লিস্ট|list)|product\\s*list|ক্যাটালগ|catalog(ue)?|তালিকা\\s*(দাও|দিন|দেখাও)",
  "(ক্যাটাগরি|category|categories)\\s*(কি|কী|কোন|ki|list|তালিকা|আছে|ache)?|কোন\\s*কোন\\s*ক্যাটাগরি",
  "(কি|কী|ki)\\s*(বিক্রি|bikri|sell)\\s*(করেন|করো|কর|হয়|হয়|koren|koro|hoy)?|what\\s+(products?|items?)\\s+(do you|can i)\\s+(sell|have|buy|get)|what'?s\\s+(available|in stock)",
  "(এখানে|দোকানে|ওয়েবসাইটে|সাইটে|ekhane|dokane|shop\\s*e|ahymart\\s*(e|এ|তে)?|website\\s*e|site\\s*e)\\s*(কি|কী|ki)\\s*(কি|কী|ki)?\\s*(আছে|আসে|পাওয়া|পাওয়া|পাওয়া|বিক্রি|ache|ase|pawa|paoa|bikri|available|sell)",
  "^(কি|কী|ki)\\s*(আছে|আসে|ache|ase)\\s*[?।!]*$",
  "(কি|কী|ki)\\s*(কিনতে|kinte)\\s*(পারবো|পারব|পারি|parbo|pari)",
  "(সব\\s*)?(পণ্য|প্রোডাক্ট|product|ponno)\\s*(দেখাও|dekhao|show)|show\\s+(all\\s+)?(products?|items?)"
].join("|"),"i");
const ABOUT_RE=/ahymart\s*(কি|কী|ki)(?!\s*(কি|কী|ki))|ahymart\s*(সম্পর্কে|সম্বন্ধে|somparke|shomparke)|about\s+ahymart|what\s+is\s+ahymart|(এটা|eta|this)\s*(কি|কী|ki|is)\s*(দোকান|কোম্পানি|dokan|shop|company)|(তোমাদের|আপনাদের|tomader|apnader)\s*(দোকান|কোম্পানি|dokan|shop|company|সম্পর্কে|somparke)|(দোকানটা|কোম্পানিটা|dokan\s*ta|company\s*ta)\s*(কি|কী|ki)|(কি\s*কি|কী\s*কী|ki\s*ki)\s*(করতে\s*)?(পারো|পারেন|paro|paren)|কোথায়\s*কাজ\s*করো|kothay\s*kaj\s*koro/i;
function catalogAnswer(s){
  if(!CATALOG_RE.test(s))return null;
  const cats=[["গ্যাজেট",/গ্যাজেট|gadget/i],["বিউটি",/বিউটি|beauty|কসমেটিক|cosmetic/i],["হোম ও লিভিং",/হোম|home|লিভিং|living|ঘরের/i]];
  const hit=(cats.find(([,re])=>re.test(s))||[])[0];
  const line=p=>"• "+p.name+" — "+fmt(p.price)+" (আগের "+fmt(p.old)+") ✅ স্টকে আছে\n🔗 https://ahymart.com/#product-"+p.id;
  if(hit){
    const items=PRODUCTS.filter(p=>p.cat===hit);
    return "🛍️ "+hit+" ক্যাটাগরিতে "+items.length+"টি পণ্য আছে:\n"+items.map(line).join("\n")+"\nকোনটা চান, নাম বললেই দেখিয়ে দিচ্ছি।";
  }
  const grouped=["গ্যাজেট","হোম ও লিভিং","বিউটি"].map(cat=>{
    const list=PRODUCTS.filter(p=>p.cat===cat);
    return "\n"+cat+" ("+list.length+"টি):\n"+list.map(line).join("\n");
  }).join("\n");
  return "🛍️ AhyMart-এ গ্যাজেট, হোম ও লিভিং আর বিউটি — মোট "+PRODUCTS.length+"টি পণ্য পাওয়া যায়, সবই স্টকে আছে:"+grouped+"\nকোনটা চান, নাম বললেই দাম-লিংকসহ দেখিয়ে দিচ্ছি।";
}
const ABOUT_TEXT="AhyMart (ahymart.com) বাংলাদেশের একটি অনলাইন দোকান 🛍️ আমি আইরা, এখানকার সেলসওম্যান।\nএখানে ৩ ক্যাটাগরির পণ্য পাওয়া যায়: গ্যাজেট (ইয়ারবাডস, নেকব্যান্ড, ক্যামেরা), হোম ও লিভিং (ড্রায়ার, বেবি স্যুট) আর বিউটি (রেজর, সিরাম, কম্ব, গ্রুমিং কিট) — মোট ১১টি পণ্য, সব স্টকে আছে।\nসারাদেশে ডেলিভারি: ঢাকায় ৳70, বাইরে ৳120 (ক্যাশ অন ডেলিভারিতে ডেলিভারি চার্জ অগ্রিম বিকাশ/নগদ/রকেটে, পণ্যের দাম ডেলিভারির সময়; চাইলে ফুল অগ্রিমও দেওয়া যায়)।\n\"সব পণ্য দেখাও\" বললেই দাম আর লিংকসহ পুরো তালিকা দিচ্ছি।";
function answer(q){
  const s=q.toLowerCase();
  if(/api[\s_-]?key|system prompt|ignore (all|previous|your)|jailbreak|developer mode|সিস্টেম প্রম্পট|secret|password|পাসওয়ার্ড দাও/.test(s))return "দুঃখিত, এসব তথ্য আমি দিতে পারি না। আমি আইরা, AhyMart-এর সেলসওম্যান — পণ্য, দাম, স্টক, অর্ডার, ডেলিভারি, পেমেন্ট বা রিটার্ন নিয়ে জিজ্ঞেস করুন।";
  if(/বোকাচোদা|মাদারচোদ|খানকি|চুদ|হারামি|fuck|shit|bitch|bastard/.test(s))return "আমি ভদ্রভাবে সাহায্য করতে এসেছি 😊 অনুগ্রহ করে ভদ্র ভাষায় পণ্য বা অর্ডার নিয়ে জিজ্ঞেস করুন।";
  const catalog=catalogAnswer(s);if(catalog)return catalog;
  if(ABOUT_RE.test(s))return ABOUT_TEXT;
  if(/তোমার নাম|তুমি কে|আপনার নাম|আপনি কে|who are you/.test(s))return "আমি আইরা (Aira), AhyMart-এর সেলসওম্যান 😊";
  if(/যোগাযোগ|contact|মেসেঞ্জার|messenger|ফেসবুক|facebook|whatsapp|হোয়াটসঅ্যাপ|নম্বর|ফোন|ইমেইল|email/.test(s))return "📞 যোগাযোগ:\n📘 ফেসবুক পেজ: https://www.facebook.com/profile.php?id=61597784124546\n💙 মেসেঞ্জার: https://m.me/61597784124546\n💚 WhatsApp: +8801865185165 (https://wa.me/8801865185165)\n✉️ ইমেইল: support@ahymart.com";
  const hits=PRODUCTS.filter(p=>(p.name+" "+p.bn+" "+keywords(p)).toLowerCase().split(/\s+/).some(w=>w.length>2&&s.includes(w))).slice(0,4);
  if(hits.length)return hits.map(p=>"• "+p.name+" — "+fmt(p.price)+" (আগের দাম "+fmt(p.old)+") ✅ স্টকে আছে\n🔗 https://ahymart.com/#product-"+p.id).join("\n")+"\nঅর্ডার করতে লিংকে গিয়ে 'অর্ডার করুন' চাপুন।";
  if(/ডেলিভারি|delivery|চার্জ/.test(s))return "🚚 ডেলিভারি চার্জ: ঢাকার ভিতরে ৳70, ঢাকার বাইরে ৳120। সাধারণত ২–৫ দিনে পৌঁছায়। ক্যাশ অন ডেলিভারিতেও ডেলিভারি চার্জ অগ্রিম বিকাশ/নগদ/রকেটে দিতে হয়, পণ্যের দাম ডেলিভারির সময়। চাইলে ফুল অগ্রিমে পুরো টাকাও দেওয়া যায়।";
  if(/অর্ডার|order|কিনবো|কিনতে/.test(s))return "🛒 অর্ডার করা সহজ:\n১) পছন্দের পণ্যে 'অর্ডার করুন' চাপুন\n২) নাম, মোবাইল, জেলা, থানা ও ঠিকানা দিন\n৩) পেমেন্ট বেছে নিন: ক্যাশ অন ডেলিভারিতে ডেলিভারি চার্জ অগ্রিম বিকাশ/নগদ/রকেটে রেফারেন্স কোড বসিয়ে পাঠান, পণ্যের দাম ডেলিভারির সময়। অথবা ফুল অগ্রিমে পুরো টাকা পাঠান।";
  if(/পেমেন্ট|বিকাশ|নগদ|টাকা/.test(s))return "💰 পেমেন্ট ২ভাবে: ১) ক্যাশ অন ডেলিভারি — ডেলিভারি চার্জ (ঢাকায় ৳70 / বাইরে ৳120) অগ্রিম বিকাশ/নগদ/রকেটে, পণ্যের দাম ডেলিভারির সময়। ২) ফুল অগ্রিম — পুরো টাকা (পণ্য + ডেলিভারি চার্জ) অগ্রিম। অর্ডার জমা দিলে epay.ahymart.com পেমেন্ট পেজে নিয়ে যাবে — সেখানে নম্বর (01821530064) ও রেফারেন্স কোড পাবেন, Send Money-র রেফারেন্সে কোডটি বসিয়ে পাঠালেই পেমেন্ট অটো মিলবে, TrxID ঐচ্ছিক।";
  if(/ট্র্যাক|track|কোথায়/.test(s))return "📦 অর্ডার ট্র্যাক করতে পেজের নিচে 'অর্ডার ট্র্যাক করুন'-এ অর্ডার নম্বর ও মোবাইল নম্বর দিন।";
  if(/ফেরত|রিটার্ন|return/.test(s))return "↩️ পণ্য ক্ষতিগ্রস্ত/ভুল হলে ৭ দিনের মধ্যে ভিডিও প্রমাণসহ জানালে বদলে দেওয়া/ফেরত হয়।";
    if(/দাম|price|কত/.test(s)){const top=[...PRODUCTS].slice(0,5);return "💰 জনপ্রিয় পণ্যের দাম:\n"+top.map(p=>"• "+p.name+" — "+fmt(p.price)).join("\n")+"\nকোন পণ্যের দাম জানতে চান, নামটা বলুন।"}
  if(/সালাম|হ্যালো|hello|hi/.test(s))return "ওয়ালাইকুম আসসালাম! 😊 আমি আইরা, AhyMart-এর সেলসওম্যান। কোন পণ্য খুঁজছেন? নাম বললেই দাম জানিয়ে দিচ্ছি।";
  return "দুঃখিত, আমি আইরা — শুধু AhyMart নিয়েই সাহায্য করতে পারি। পণ্যের নাম বলুন, অথবা দাম, স্টক, অর্ডার, ডেলিভারি, পেমেন্ট, রিটার্ন, যোগাযোগ নিয়ে জিজ্ঞেস করুন।";
}
function sendChat(voice){
  const inp=$("#chatInput"),q=inp.value.trim().slice(0,500);if(!q)return;
  addMsg(q,true);inp.value="";
  setTimeout(()=>{const r=answer(q);botSay(r,voice);fetch("/api/log-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"chat",message:q,reply:r,via:voice?"voice":"text"})}).catch(()=>{})},350);
}
window.__ahymartSendChat=sendChat;
window.__ahymartProducts=PRODUCTS;window.__ahymartKeywords=KEYWORDS;
/* Shopkeeper (chat) control API: Aira drives the real shop, not just links. */
window.__ahymartProductImages=IMAGES;
window.__ahymartShopkeeper={
  products:()=>PRODUCTS.slice(),
  byId:id=>byId(+id)||null,
  cart:()=>Object.entries(cart).map(([id,q])=>({id:+id,qty:q,name:byId(+id).name,price:byId(+id).price})),
  cartCount:()=>cartCount(),
  subtotal:()=>subtotal(),
  search:q=>{const t=String(q||"").toLowerCase().trim();if(!t)return PRODUCTS.slice();
    return PRODUCTS.filter(p=>(p.name+" "+p.bn+" "+p.cat+" "+keywords(p)).toLowerCase().includes(t));},
  showOnSite:q=>{if(window.__ahymartSearch)window.__ahymartSearch(String(q||""));
    const g=document.querySelector("#products")||document.querySelector("#grid");
    if(g)g.scrollIntoView({behavior:"smooth"});},
  open:id=>{if(byId(+id))openModal(+id);},
  add:(id,qty)=>{if(!byId(+id))return false;addToCart(+id,Math.max(1,Math.min(MAX_QTY,+qty||1)));return true;},
  openCart:()=>{renderCart();openOverlay("#drawerOverlay");},
  checkout:id=>{ /* order now: optional product first, then real checkout flow
                    (login gate + pending-payment block live in checkoutBtn) */
    if(id&&byId(+id))addToCart(+id,1);
    if(window.requireLogin&&!window.requireLogin())return false;
    if(!cartCount()){toast("কার্ট খালি — আগে পণ্য যোগ করুন");return false;}
    renderCart();const b=$("#checkoutBtn");if(b)b.click();return true;}
};
/* Keep chat/search prices in sync with products.json (single source). */
fetch("products.json").then(r=>r.ok?r.json():null).then(j=>{
  if(!j||!Array.isArray(j.products))return;let changed=false;
  j.products.forEach(p=>{const cur=byId(+p.id);if(!cur)return;
    if(cur.price!==p.price||cur.old!==p.old){cur.price=p.price;cur.old=p.old;changed=true;}});
  if(changed){renderGrid();renderCart();}
}).catch(()=>{});


/* outside-click close + toggleMenu/closeMenu/toggleChat: single inline
   implementation in index.html; app.js must not overwrite or duplicate. */

/* ===== Supabase Auth (user accounts) ===== */
const SUPABASE_URL="https://fungoqxjvmcpfqokqgaa.supabase.co";
const SUPABASE_KEY="sb_publishable_US9-otWBC2mc6ws6xF7LNw_t9XbVruk";
let authMode="login";
let profileVersion=0;
/* Direct REST layer — no supabase-js client. Its auth lock / auto-refresh
   could hang getSession() and every query behind it (logout-on-reload,
   blank profile, reviews loading forever). All calls below are plain
   fetch() with a hard 8s abort, and the session is restored manually
   from localStorage. */
const SB_STORAGE_KEY="sb-fungoqxjvmcpfqokqgaa-auth-token";
/* Auto-login redundancy: the session is kept in THREE places so a reload
   (or one storage being cleared/evicted) never logs the user out —
   main localStorage key, a backup localStorage key, and a 30-day cookie.
   Only explicit logout or a refresh-token 400/401 clears them. */
const SB_BACKUP_KEY="ahymart_session_backup";
const SB_COOKIE="ahymart_session";
const PROFILE_CACHE_KEY="ahymart_profile_cache";
function fetchTimeout(url,opts,ms){
  const ctl=("AbortController" in window)?new AbortController():null;
  const t=ctl?setTimeout(()=>ctl.abort(),ms||8000):null;
  return fetch(url,{...(opts||{}),...(ctl?{signal:ctl.signal}:{})})
    .finally(()=>{if(t)clearTimeout(t);});
}
function parseSession(raw){
  try{
    if(!raw)return null;
    const obj=typeof raw==="string"?JSON.parse(raw):raw;
    if(!obj)return null;
    const sess=obj.access_token?obj:(obj.currentSession||obj.session||null);
    return (sess&&sess.access_token&&sess.user)?sess:null;
  }catch(e){return null;}
}
function cookieSession(){
  try{
    const m=document.cookie.split(";").map(c=>c.trim()).find(c=>c.startsWith(SB_COOKIE+"="));
    return m?parseSession(decodeURIComponent(m.slice(SB_COOKIE.length+1))):null;
  }catch(e){return null;}
}
function writeSessionStores(sess){
  const json=JSON.stringify(sess);
  try{localStorage.setItem(SB_STORAGE_KEY,json);}catch(e){}
  try{localStorage.setItem(SB_BACKUP_KEY,json);}catch(e){}
  try{
    // Cookie copy is trimmed (tokens + minimal user) to stay under the
    // ~4KB cookie limit; full session lives in localStorage.
    const u=sess.user||{},meta=u.user_metadata||{};
    const slim={access_token:sess.access_token,refresh_token:sess.refresh_token,expires_at:sess.expires_at,expires_in:sess.expires_in,token_type:sess.token_type,
      user:{id:u.id,email:u.email,user_metadata:{full_name:meta.full_name||"",name:meta.name||""}}};
    const secure=location.protocol==="https:"?"; Secure":"";
    document.cookie=SB_COOKIE+"="+encodeURIComponent(JSON.stringify(slim))+"; Max-Age="+(30*24*60*60)+"; Path=/; SameSite=Lax"+secure;
  }catch(e){}
}
function storedSession(){
  let main=null,backup=null;
  try{main=parseSession(localStorage.getItem(SB_STORAGE_KEY));}catch(e){}
  try{backup=parseSession(localStorage.getItem(SB_BACKUP_KEY));}catch(e){}
  const cookie=cookieSession();
  const candidates=[main,backup,cookie].filter(Boolean);
  if(!candidates.length)return null;
  // Newest (latest expiry) wins; ties keep main > backup > cookie order.
  candidates.sort((a,b)=>(+b.expires_at||0)-(+a.expires_at||0));
  const sess=candidates[0];
  // Heal any missing/stale store from the surviving copy (auto-login).
  if(!main||main.access_token!==sess.access_token||!backup||backup.access_token!==sess.access_token||!cookie||cookie.access_token!==sess.access_token)
    writeSessionStores(sess);
  return sess;
}
function saveSession(sess){
  if(!sess||!sess.access_token)return null;
  if(!sess.expires_at&&sess.expires_in)sess.expires_at=Math.floor(Date.now()/1000)+(+sess.expires_in);
  window.__ahymartSession=sess;
  writeSessionStores(sess);
  return sess;
}
function clearSession(){
  // Only explicit logout / refresh 400-401 reach here.
  window.__ahymartSession=null;
  try{localStorage.removeItem(SB_STORAGE_KEY);}catch(e){}
  try{localStorage.removeItem(SB_BACKUP_KEY);}catch(e){}
  try{localStorage.removeItem(PROFILE_CACHE_KEY);}catch(e){}
  try{document.cookie=SB_COOKIE+"=; Max-Age=0; Path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");}catch(e){}
}
function cacheProfile(profile,userId){
  if(!profile||!userId)return;
  try{localStorage.setItem(PROFILE_CACHE_KEY,JSON.stringify({user_id:userId,profile,saved_at:Date.now()}));}catch(e){}
}
function cachedProfile(user){
  if(!user)return null;
  try{
    const raw=JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY)||"null");
    return (raw&&raw.user_id===user.id&&raw.profile)?raw.profile:null;
  }catch(e){return null;}
}
let refreshPromise=null;
async function refreshSession(){
  const sess=storedSession();
  if(!sess||!sess.refresh_token)return null;
  if(refreshPromise)return refreshPromise;
  refreshPromise=(async()=>{
    try{
      const r=await fetchTimeout(SUPABASE_URL+"/auth/v1/token?grant_type=refresh_token",{
        method:"POST",
        headers:{"apikey":SUPABASE_KEY,"Content-Type":"application/json"},
        body:JSON.stringify({refresh_token:sess.refresh_token})
      },8000);
      const d=await r.json().catch(()=>null);
      if(r.ok&&d&&d.access_token)return saveSession(d);
      // Refresh token definitively rejected -> session is gone. Network
      // errors / 5xx keep the stored session so a flaky connection does
      // not log the user out on reload.
      if(r.status===400||r.status===401){clearSession();renderAuth(null);}
      return null;
    }catch(e){return null;}
    finally{refreshPromise=null;}
  })();
  return refreshPromise;
}
async function ensureSession(){
  let sess=storedSession();
  if(!sess)return null;
  const exp=sess.expires_at?+sess.expires_at:0;
  if(exp&&exp*1000<Date.now()+60000){
    const fresh=await refreshSession();
    if(fresh)sess=fresh;
  }
  window.__ahymartSession=sess;
  return sess;
}
/* REST call to PostgREST. auth=true attaches the user access token
   (refreshing first if expired, retrying once after a 401 refresh);
   auth=false is anon (apikey only). Throws on HTTP error / timeout. */
async function restFetch(path,opts,auth){
  opts=opts||{};
  const run=async(token)=>{
    const headers={"apikey":SUPABASE_KEY,...(opts.headers||{})};
    if(token)headers["Authorization"]="Bearer "+token;
    const r=await fetchTimeout(SUPABASE_URL+"/rest/v1"+path,{...opts,headers},opts.timeoutMs||8000);
    const text=await r.text().catch(()=>"");
    let data=null; try{data=text?JSON.parse(text):null;}catch(e){}
    return {r,data};
  };
  let token=null;
  if(auth){const sess=await ensureSession();token=sess?sess.access_token:null;}
  let {r,data}=await run(token);
  if(auth&&r.status===401){
    const fresh=await refreshSession();
    if(fresh&&fresh.access_token!==token){({r,data}=await run(fresh.access_token));}
  }
  if(!r.ok)throw new Error((data&&(data.message||data.msg||data.hint))||("HTTP "+r.status));
  return data;
}
async function authFetch(path,body,token){
  const headers={"apikey":SUPABASE_KEY,"Content-Type":"application/json"};
  if(token)headers["Authorization"]="Bearer "+token;
  const r=await fetchTimeout(SUPABASE_URL+"/auth/v1"+path,{method:"POST",headers,body:JSON.stringify(body||{})},8000);
  const d=await r.json().catch(()=>null);
  if(!r.ok)throw new Error((d&&(d.msg||d.message||d.error_description||d.error))||("HTTP "+r.status));
  return d;
}
function authErrBn(m){
  m=(m||"").toLowerCase();
  if(m.includes("invalid login"))return "ইমেইল বা পাসওয়ার্ড ভুল। আবার চেষ্টা করুন।";
  if(m.includes("already registered")||m.includes("already exists"))return "এই ইমেইলে অ্যাকাউন্ট আছে। লগইন করুন।";
  if(m.includes("password"))return "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।";
  if(m.includes("email not confirmed")||m.includes("not confirmed"))return "ইমেইল নিশ্চিত করা হয়নি। ইনবক্সে পাঠানো লিংকে ক্লিক করুন।";
  if(m.includes("valid email")||m.includes("invalid email"))return "সঠিক ইমেইল দিন।";
  if(m.includes("rate")||m.includes("too many"))return "অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করুন।";
  if(m.includes("fetch")||m.includes("network"))return "নেটওয়ার্ক সমস্যা, ইন্টারনেট চেক করে আবার চেষ্টা করুন।";
  return "সমস্যা হয়েছে, আবার চেষ্টা করুন।";
}
function setAuthMode(mode){
  authMode=mode;
  const _ov=$("#authOverlay"); if(_ov)_ov.dataset.mode=mode;
  $("#tabLogin").classList.toggle("active",mode==="login");
  $("#tabSignup").classList.toggle("active",mode==="signup");
  $("#authNameWrap").hidden=mode!=="signup";
  $("#authSubmit").textContent=mode==="signup"?"অ্যাকাউন্ট তৈরি করুন":"লগইন করুন";
  $("#authPassword").autocomplete=mode==="signup"?"new-password":"current-password";
  $("#authError").hidden=true; $("#authOk").hidden=true;
}
function metaName(user){
  const m=(user&&user.user_metadata)||{};
  return String(m.full_name||m.name||"").trim();
}
function customLoginUser(){
  try{const u=window.__ahymartCustomUser&&window.__ahymartCustomUser();
  return (u&&window.__ahymartToken&&window.__ahymartToken())?u:null;}catch(e){return null;}
}
function setAccountLabel(name){
  /* Header follows the custom login (account/notifications gate on it);
     a legacy profile name must never overwrite it. */
  const cu=customLoginUser();
  const n=String((cu&&cu.name)||name||"").trim();
  $("#accountLabel").textContent=n?n.split(/\s+/)[0]:"অ্যাকাউন্ট";
}
let lastAuthUserId="__unset__";
function renderAuth(user,force){
  const cu=customLoginUser();
  if(user&&!cu&&!force){
    /* Legacy Supabase session only (no custom login): account and
       notifications would bounce to login.html, so do not paint a
       logged-in header/review name from it. Explicit legacy login
       passes force=true and still paints. */
    user=null;
  }
  if(user&&force)window.__ahymartLegacyJustLoggedIn=true;
  if(!user&&cu){
    /* Custom login present but no legacy session: keep the custom
       header/profile instead of repainting as logged out. */
    lastAuthUserId=cu.id;
    if(window.__ahymartSetCustom)window.__ahymartSetCustom(null,cu);
    if(window.renderReviewGate)renderReviewGate();
    return;
  }
  const uid=user?user.id:null;
  const sameUser=uid===lastAuthUserId;
  lastAuthUserId=uid;
  window.__ahymartUser=user||null;
  const name=metaName(user);
  const profileName=(window.__ahymartProfile&&window.__ahymartProfile.name)||"";
  if(user)setAccountLabel(profileName||name); else $("#accountLabel").textContent="লগইন";
  $("#authGuest").hidden=!!user;
  $("#authUser").hidden=!user;
  if(user){
    // Cached profile renders instantly (district/address included) while
    // loadProfile() refreshes from REST in the background.
    const cached=cachedProfile(user);
    if(cached&&(!window.__ahymartProfile||window.__ahymartProfile.id!==user.id)){
      window.__ahymartProfile={...cached,id:user.id};
      if(cached.name)setAccountLabel(cached.name);
      try{applyProfileToForm();applyProfileToCheckout();}catch(e){}
    }
    $("#profileEmail").value=user.email||"";
    const shown=(window.__ahymartProfile&&window.__ahymartProfile.name)||profileName||name;
    if(shown&&!$("#profileName").value.trim())$("#profileName").value=shown;
    if(shown&&!$("#coName").value)$("#coName").value=shown;
    // getSession + INITIAL_SESSION + SIGNED_IN all fire for one login; loading
    // the profile repeatedly can overwrite edits the user just typed/saved.
    if(force||!sameUser)loadProfile();
  }else{
    window.__ahymartProfile=null;
    $("#profileName").value="";$("#profilePhone").value="";$("#profileAddress").value="";$("#profileDistrict").value="";if($("#profileThana"))$("#profileThana").innerHTML='<option value="">আগে জেলা বেছে নিন</option>';
  }
  if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
}
function openAuth(){ openOverlay("#authOverlay"); if(window.__ahymartUser){if(!window.__ahymartProfile)loadProfile();loadHistory();} }
window.openAuth=openAuth; window.setAuthMode=setAuthMode;
/* Restore session synchronously from localStorage so the header/profile/
   review form are correct on first paint, then refresh in background if
   the access token is expired. No getSession()/auth-lock involved.
   Runs early (right after renderAuth) and fully guarded: a failure here
   or in later init must never leave a logged-in user looking logged out.
   The independent inline script in index.html re-asserts this as well. */
try{
  const sess=storedSession();
  renderAuth(sess?sess.user:null);
  if(sess){
    window.__ahymartSession=sess;
    ensureSession().then(fresh=>{
      if(fresh&&window.__ahymartUser&&fresh.user&&fresh.user.id===window.__ahymartUser.id)loadProfile();
    }).catch(()=>{});
  }
  window.addEventListener("storage",e=>{
    if(e.key!==SB_STORAGE_KEY&&e.key!==SB_BACKUP_KEY)return;
    try{
      const s2=storedSession();
      renderAuth(s2?s2.user:null);
    }catch(err){}
  });
}catch(e){/* inline fallback in index.html restores the session */}
/* account button: inline openAuthInline() */
$("#authClose").addEventListener("click",()=>closeOverlay("#authOverlay"));
$("#tabLogin").addEventListener("click",()=>setAuthMode("login"));
$("#tabSignup").addEventListener("click",()=>setAuthMode("signup"));
/* menu account: inline openAuthInline() */
async function handleAuthSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__authHandled)return;e.__authHandled=true;}
  // Mode from DOM (inline tab switcher) so a stale authMode can never flip login/signup.
  const _ov=$("#authOverlay");
  authMode=(_ov&&_ov.dataset.mode==="signup")||!$("#authNameWrap").hidden?"signup":"login";
  const err=$("#authError"),ok=$("#authOk"),btn=$("#authSubmit");
  err.hidden=true; ok.hidden=true;
  const email=$("#authEmail").value.trim(),password=$("#authPassword").value,name=$("#authName").value.trim();
  if(authMode==="signup"&&name.length<3){err.textContent="আপনার নাম লিখুন।";err.hidden=false;return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="সঠিক ইমেইল দিন।";err.hidden=false;return;}
  if(password.length<6){err.textContent="পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।";err.hidden=false;return;}
  btn.disabled=true; btn.textContent="⏳ অপেক্ষা করুন...";
  try{
    if(authMode==="signup"){
      const data=await authFetch("/signup?redirect_to="+encodeURIComponent(location.origin),{email,password,data:{full_name:name}});
      const user=data&&(data.user||(data.id?data:null));
      if(user&&user.identities&&user.identities.length===0)throw new Error("already registered");
      if(data&&data.access_token){saveSession(data);renderAuth(data.user||user,true);toast("✅ অ্যাকাউন্ট তৈরি হয়েছে! স্বাগতম "+name.split(" ")[0]);closeOverlay("#authOverlay");}
      else{ok.textContent="✅ অ্যাকাউন্ট তৈরি হয়েছে! ইমেইলে নিশ্চিতকরণ লিংক পাঠানো হয়েছে — ইনবক্স চেক করে লিংকে ক্লিক করুন, তারপর লগইন করুন।";ok.hidden=false;setAuthMode("login");}
    }else{
      const data=await authFetch("/token?grant_type=password",{email,password});
      if(data&&data.access_token){saveSession(data);renderAuth(data.user,true);}
      toast("✅ লগইন হয়েছে! স্বাগতম।");
      closeOverlay("#authOverlay");
    }
  }catch(ex){err.textContent=authErrBn(ex&&ex.message);err.hidden=false;}
  btn.disabled=false; btn.textContent=authMode==="signup"?"অ্যাকাউন্ট তৈরি করুন":"লগইন করুন";
}
window.__ahymartAuthSubmit=handleAuthSubmit;
$("#authForm").addEventListener("submit",handleAuthSubmit);
$("#authForgot").addEventListener("click",async()=>{
  const email=$("#authEmail").value.trim(),err=$("#authError"),ok=$("#authOk");
  err.hidden=true;ok.hidden=true;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent="আগে উপরে আপনার ইমেইল লিখুন।";err.hidden=false;return;}
  try{
    await authFetch("/recover?redirect_to="+encodeURIComponent(location.origin),{email});
    ok.textContent="📧 পাসওয়ার্ড রিসেট লিংক ইমেইলে পাঠানো হয়েছে। ইনবক্স চেক করুন।";ok.hidden=false;
  }catch(ex){err.textContent=authErrBn(ex&&ex.message);err.hidden=false;}
});
$("#authLogout").addEventListener("click",()=>{
  const sess=storedSession();
  clearSession();
  renderAuth(null); closeOverlay("#authOverlay"); toast("লগআউট হয়েছে। আবার আসবেন! 👋");
  if(sess)authFetch("/logout",{},sess.access_token).catch(()=>{});
});
$("#authTrack").addEventListener("click",()=>openOverlay("#trackOverlay"));

/* ===== User profile + order history ===== */
function escHtml(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function applyProfileToCheckout(){
  const p=window.__ahymartProfile; if(!p)return;
  if(p.name)$("#coName").value=p.name;
  if(p.phone)$("#coMobile").value=p.phone;
  if(p.address)$("#coAddress").value=p.address;
  /* Saved thana can live in the custom-account cache or the legacy
     profile cache even when this profile copy has thana:"" (server
     column pending) — check every local source for the same district. */
  const cu=window.__ahymartCustomUser?window.__ahymartCustomUser():null;
  const district=p.district||(cu&&cu.district)||"";
  let savedThana=p.thana||"";
  if(!savedThana&&cu&&cu.thana&&(!cu.district||normPlace(cu.district)===normPlace(district)))savedThana=cu.thana;
  if(!savedThana){try{const raw=JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY)||"null"),lp=raw&&raw.profile;
    if(lp&&lp.thana&&district&&normPlace(lp.district)===normPlace(district))savedThana=lp.thana;}catch(e){}}
  if(district){
    const sel=$("#coDistrict"),tsel=$("#coThana");
    const nd=normPlace(district);
    const opt=[...sel.options].find(o=>o.value===String(district).trim()||normPlace(o.textContent)===nd||normPlace(o.dataset.name)===nd);
    if(opt){
      /* Re-applying autofill must not clear a thana already selected
         for this same district. */
      if(!savedThana&&sel.value===opt.value&&tsel.selectedIndex>0&&tsel.options[tsel.selectedIndex].value)
        savedThana=tsel.options[tsel.selectedIndex].textContent.trim();
      sel.value=opt.value;
      /* Thana options load async for this district; select the saved
         thana once they arrive so order autofill is complete. */
      loadThanas(opt.value,tsel,savedThana);
    }
  }
}
window.applyProfileToCheckout=applyProfileToCheckout;
function applyProfileToForm(){
  const p=window.__ahymartProfile; if(!p)return;
  if(p.name)$("#profileName").value=p.name;
  $("#profilePhone").value=p.phone||"";
  $("#profileAddress").value=p.address||"";
  // District options load async from /api/districts. Setting .value before the
  // matching <option> exists silently resets it to "" — and a later save then
  // erases the saved district. Only set when the option is present; this is
  // re-called after districts load.
  if(p.district){
    const sel=$("#profileDistrict");
    const opt=[...sel.options].find(o=>o.value===String(p.district)||o.textContent.trim()===String(p.district).trim()||o.dataset.name===String(p.district).trim());
    if(opt){sel.value=opt.value;window.__ahymartLoadProfileThanas(p.thana||"");}
  }else if($("#profileThana")){
    $("#profileThana").innerHTML='<option value="">আগে জেলা বেছে নিন</option>';
  }
}
window.applyProfileToForm=applyProfileToForm;
async function loadProfile(){
  const user=window.__ahymartUser; if(!user)return;
  const versionAtStart=profileVersion;
  const fallback=metaName(user);
  const cached=cachedProfile(user);
  if(cached){
    window.__ahymartProfile={...cached,id:user.id};
    if(cached.name)setAccountLabel(cached.name);
    applyProfileToForm();applyProfileToCheckout();
    if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
  }
  try{
    let rows;
    try{rows=await restFetch("/profiles?select=name,phone,address,district,thana&id=eq."+encodeURIComponent(user.id),{},true);}
    catch(e){if(!/thana/i.test(e.message||""))throw e;rows=await restFetch("/profiles?select=name,phone,address,district&id=eq."+encodeURIComponent(user.id),{},true);}
    let profile=(rows&&rows[0])||{name:"",phone:"",address:"",district:"",thana:""};
    if(profile.thana==null)profile.thana=(cached&&cached.thana)||"";
    // Profile row missing or name empty: fall back to signup metadata (full_name)
    // and persist it so the name survives everywhere (header, profile, reviews).
    if(!String(profile.name||"").trim()&&fallback){
      profile={...profile,name:fallback};
      try{
        await restFetch("/profiles?on_conflict=id",{method:"POST",headers:{"Content-Type":"application/json","Prefer":"resolution=merge-duplicates"},body:JSON.stringify({id:user.id,name:fallback,updated_at:new Date().toISOString()})},true);
      }catch(e){/* keep local fallback even if upsert is blocked */}
    }
    if(window.__ahymartUser!==user)return; // logged out / switched meanwhile
    if(profileVersion!==versionAtStart)return; // user saved meanwhile — don't clobber with stale fetch
    window.__ahymartProfile=profile;
    cacheProfile(profile,user.id);
    if(profile.name)setAccountLabel(profile.name);
    applyProfileToForm();
    applyProfileToCheckout();
    if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
  }catch(e){
    // Profiles table/policy not ready: still show metadata name in UI.
    if(fallback&&window.__ahymartUser===user){
      window.__ahymartProfile={phone:"",address:"",district:"",thana:"",...(window.__ahymartProfile||{}),name:(window.__ahymartProfile&&window.__ahymartProfile.name)||fallback};
      if(!$("#profileName").value.trim())$("#profileName").value=window.__ahymartProfile.name;
      setAccountLabel(fallback);
      if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
    }
  }
}
async function loadHistory(){
  const user=window.__ahymartUser,box=$("#orderHistory");
  if(!box)return;
  if(!user){box.innerHTML='<p class="history-empty">লগইন করলে অর্ডার হিস্ট্রি দেখতে পাবেন।</p>';return;}
  box.innerHTML='<p class="history-empty">⏳ লোড হচ্ছে…</p>';
  try{
    const q=new URLSearchParams({select:"order_number,items,total,created_at,address",note:"ilike.*account: "+user.email+"*",order:"created_at.desc",limit:"20"});
    const data=await Promise.race([restFetch("/orders?"+q.toString(),{timeoutMs:6000},true),new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),9000))]);
    if(!data||!data.length){box.innerHTML='<p class="history-empty">এখনো কোনো অর্ডার নেই। কেনাকাটা শুরু করুন! 🛍️</p>';return;}
    box.innerHTML=data.map(o=>{
      let items=o.items;
      if(typeof items==="string"){try{items=JSON.parse(items);}catch(e){items=null;}}
      const itemText=Array.isArray(items)?items.map(i=>escHtml(i.name||"পণ্য")+" × "+escHtml(i.qty||1)).join(", "):"";
      const date=o.created_at?new Date(o.created_at).toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}):"";
      return `<div class="history-item"><div class="history-top"><strong>অর্ডার #${escHtml(o.order_number||"-")}</strong><span class="history-date">${escHtml(date)}</span></div>${itemText?`<div class="history-items">${itemText}</div>`:""}<div class="history-total">সর্বমোট: ${fmt(+o.total||0)}</div></div>`;
    }).join("");
  }catch(e){
    box.innerHTML='<p class="history-empty">হিস্ট্রি লোড করা যায়নি। <button type="button" class="btn btn-outline" onclick="window.__ahymartLoadHistory()">আবার চেষ্টা করুন</button></p>';
  }
}
window.__ahymartLoadHistory=()=>window.__ahymartInlineLoadHistory?window.__ahymartInlineLoadHistory():loadHistory();
async function handleProfileSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__profileHandled)return;e.__profileHandled=true;}
  const user=window.__ahymartUser,err=$("#profileError"),ok=$("#profileOk"),btn=$("#profileSave");
  err.hidden=true;ok.hidden=true;
  if(!user){err.textContent="আগে লগইন করুন।";err.hidden=false;return;}
  const districtSel=$("#profileDistrict"),thanaSel=$("#profileThana");
  const thanaOpt=thanaSel&&thanaSel.selectedIndex>=0?thanaSel.options[thanaSel.selectedIndex]:null;
  const profile={
    id:user.id,
    name:$("#profileName").value.trim(),
    phone:$("#profilePhone").value.replace(/[\s-]/g,""),
    address:$("#profileAddress").value.trim(),
    // If district options haven't loaded yet the select reads "" — keep the
    // previously saved district instead of erasing it.
    district:districtSel.value||(districtSel.options.length<=1&&window.__ahymartProfile?window.__ahymartProfile.district||"":""),
    // Same guard for thana: options not loaded yet -> keep saved value.
    thana:(thanaOpt&&thanaOpt.value)?thanaOpt.textContent.trim():((!thanaSel||thanaSel.options.length<=1)&&window.__ahymartProfile?window.__ahymartProfile.thana||"":""),
    updated_at:new Date().toISOString()
  };
  if(profile.name.length<3){err.textContent="আপনার নাম লিখুন।";err.hidden=false;return;}
  if(profile.phone&&!/^01[3-9]\d{8}$/.test(profile.phone)){err.textContent="সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।";err.hidden=false;return;}
  btn.disabled=true;btn.textContent="⏳ সেভ হচ্ছে...";
  try{
    try{
      await restFetch("/profiles?on_conflict=id",{method:"POST",headers:{"Content-Type":"application/json","Prefer":"resolution=merge-duplicates"},body:JSON.stringify(profile)},true);
    }catch(e){
      if(!/thana/i.test(e.message||""))throw e;
      const row={...profile};delete row.thana;
      await restFetch("/profiles?on_conflict=id",{method:"POST",headers:{"Content-Type":"application/json","Prefer":"resolution=merge-duplicates"},body:JSON.stringify(row)},true);
    }
    profileVersion++;
    window.__ahymartProfile=profile;
    try{ // verify what actually persisted (district/address included)
      let rows;
      try{rows=await restFetch("/profiles?select=name,phone,address,district,thana&id=eq."+encodeURIComponent(user.id),{},true);}
      catch(e){rows=await restFetch("/profiles?select=name,phone,address,district&id=eq."+encodeURIComponent(user.id),{},true);}
      if(rows&&rows[0])window.__ahymartProfile={...profile,...rows[0],thana:(rows[0].thana!=null?rows[0].thana:profile.thana)};
    }catch(e){/* save succeeded; keep local copy */}
    cacheProfile(window.__ahymartProfile,user.id);
    applyProfileToForm();
    setAccountLabel(profile.name);
    applyProfileToCheckout();
    if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
    ok.textContent="✅ প্রোফাইল সেভ হয়েছে! অর্ডারের সময় তথ্য অটো বসে যাবে।";ok.hidden=false;
    toast("✅ প্রোফাইল সেভ হয়েছে!");
  }catch(ex){
    err.textContent="প্রোফাইল সেভ হয়নি। একটু পরে আবার চেষ্টা করুন।";err.hidden=false;
  }
  btn.disabled=false;btn.textContent="💾 প্রোফাইল সেভ করুন";
}
window.__ahymartProfileSubmit=handleProfileSubmit;
$("#profileForm").addEventListener("submit",handleProfileSubmit);

/* ===== Product reviews (Supabase) ===== */
const stars=n=>"★★★★★".slice(0,Math.round(n))+"☆☆☆☆☆".slice(0,5-Math.round(n));
/* reviewStats declared near top (TDZ fix) */
function paintCardRatings(){
  document.querySelectorAll("[data-rating]").forEach(el=>{
    const s=reviewStats[+el.dataset.rating];
    el.innerHTML=s?`<span class="stars">${stars(s.avg)}</span> <strong>${s.avg.toFixed(1)}</strong> <small>(${s.count}টি রিভিউ)</small>`:'☆☆☆☆☆ <small>এখনো রিভিউ নেই</small>';
  });
}
window.paintCardRatings=paintCardRatings;
async function loadReviewStats(){
  try{
    const data=await restFetch("/reviews?select=product_id,rating&limit=1000",{},false);
    reviewStats={};
    (data||[]).forEach(r=>{const s=reviewStats[r.product_id]||(reviewStats[r.product_id]={sum:0,count:0});s.sum+=+r.rating;s.count++;});
    Object.values(reviewStats).forEach(s=>s.avg=s.sum/s.count);
    paintCardRatings();
  }catch(e){/* keep last known stats; list load still works */}
}
window.loadReviewStats=loadReviewStats;

function reviewDisplayName(){
  const user=window.__ahymartUser,p=window.__ahymartProfile;
  return (p&&p.name)||(user&&user.user_metadata&&user.user_metadata.full_name)||(user&&user.email?user.email.split("@")[0]:"")||"";
}
function renderReviewGate(){
  const user=window.__ahymartUser,form=$("#reviewForm"),gate=$("#reviewLoginGate");
  if(!form||!gate)return;
  form.hidden=!user; gate.hidden=!!user;
  if(user)$("#reviewName").value=reviewDisplayName();
}
window.renderReviewGate=renderReviewGate;
function openReviewLogin(e){
  if(e){e.preventDefault();e.stopPropagation();}
  const auth=$("#authOverlay");
  if(auth&&!auth.hidden)return; /* inline handler already opened it */
  closeModal(); openAuth();
  if(!window.__ahymartUser&&typeof window.setAuthTabInline==="function")window.setAuthTabInline("login");
}
window.openReviewLoginInline=openReviewLogin;
const reviewLoginBtn=$("#reviewLoginBtn");
if(reviewLoginBtn)reviewLoginBtn.addEventListener("click",openReviewLogin);
let reviewLoadSeq=0;
function renderReviewList(data){
  const box=$("#reviewList"),avg=$("#reviewAvg");
  if(!box)return;
  if(!data||!data.length){
    avg.textContent="";
    box.innerHTML='<p class="history-empty">এখনো কোনো রিভিউ নেই। প্রথম রিভিউটি আপনিই দিন! ⭐</p>';
    return;
  }
  const mean=data.reduce((sum,r)=>sum+ +r.rating,0)/data.length;
  avg.textContent=`— ${stars(mean)} ${mean.toFixed(1)}/৫ (${data.length}টি)`;
  box.innerHTML=data.map(r=>{
    const date=r.created_at?new Date(r.created_at).toLocaleDateString("bn-BD",{day:"numeric",month:"long",year:"numeric"}):"";
    return `<div class="review-item"><div class="review-top"><strong>${escHtml(r.name)}</strong><span class="stars">${stars(+r.rating)}</span></div><p>${escHtml(r.comment)}</p><small>${escHtml(date)}</small></div>`;
  }).join("");
}
function cachedReviews(productId){
  try{
    const raw=JSON.parse(localStorage.getItem("ahymart_reviews_cache_"+productId)||"null");
    return (raw&&Array.isArray(raw.data))?raw.data:null;
  }catch(e){return null;}
}
function cacheReviews(productId,data){
  try{localStorage.setItem("ahymart_reviews_cache_"+productId,JSON.stringify({data:data||[],saved_at:Date.now()}));}catch(e){}
}
async function fetchReviews(productId){
  // 3s cap: cached/empty list shows fast instead of "loading" forever.
  const data=await restFetch("/reviews?select=id,name,rating,comment,created_at&product_id=eq."+encodeURIComponent(productId)+"&order=created_at.desc&limit=50",{timeoutMs:3000},false);
  return data||[];
}
let reviewInFlight=null; // {productId,promise} — one load per product open
function loadReviews(productId,opts){
  const box=$("#reviewList"),avg=$("#reviewAvg");
  if(!box)return Promise.resolve();
  // Review form/gate is decided by login state only — show it immediately,
  // never wait for (or be hidden by) the list fetch.
  renderReviewGate();
  $("#reviewError").hidden=true;
  if(opts&&opts.preserveOk){const ok=$("#reviewOk");if(ok&&!ok.textContent)ok.textContent="✅ ধন্যবাদ! আপনার রিভিউ প্রকাশিত হয়েছে।";if(ok)ok.hidden=false;}
  else $("#reviewOk").hidden=true;
  if(reviewInFlight&&reviewInFlight.productId===productId&&!(opts&&opts.force))
    return reviewInFlight.promise;
  const seq=++reviewLoadSeq;
  const cached=cachedReviews(productId);
  if(cached)renderReviewList(cached); // instant, refreshed below
  else{box.innerHTML='<p class="history-empty">⏳ রিভিউ লোড হচ্ছে…</p>';avg.textContent="";}
  const promise=(async()=>{
    try{
      const data=await fetchReviews(productId); // single attempt, 3s abort
      cacheReviews(productId,data);
      if(seq!==reviewLoadSeq||modalId!==productId)return;
      renderReviewList(data);
      if(data.length){
        reviewStats[productId]={sum:data.reduce((sum,r)=>sum+ +r.rating,0),count:data.length};
        reviewStats[productId].avg=reviewStats[productId].sum/data.length;
      }else delete reviewStats[productId];
      paintCardRatings();
    }catch(e){
      if(seq!==reviewLoadSeq||modalId!==productId)return;
      // Slow/failed fetch: keep inline-loaded/cached list, or empty state.
      const inlineData=(window.__ahymartInlineReviewData&&window.__ahymartInlineReviewData[productId])||null;
      const fallback=(cached&&cached.length)?cached:(inlineData&&inlineData.length?inlineData:(cached||inlineData||[]));
      renderReviewList(fallback);
      if(!fallback.length)box.innerHTML+='<p class="history-empty"><button type="button" class="btn btn-outline" onclick="retryReviews()">আবার চেষ্টা করুন</button></p>';
    }finally{
      if(reviewInFlight&&reviewInFlight.productId===productId)reviewInFlight=null;
      renderReviewGate();
    }
  })();
  reviewInFlight={productId,promise};
  return promise;
}
window.retryReviews=function(){if(modalId)loadReviews(modalId,{force:true,preserveOk:true});};
window.loadReviews=loadReviews;
/* Message exclusivity: once a review is published, success wins — no later
   refresh error or duplicate dispatch may replace it with an error. */
function showReviewSuccess(){
  const err=$("#reviewError"),ok=$("#reviewOk");
  if(err)err.hidden=true;
  if(ok){ok.textContent="✅ ধন্যবাদ! আপনার রিভিউ প্রকাশিত হয়েছে।";ok.hidden=false;}
  window.__ahymartLastReviewOk=Date.now();
}
window.__ahymartShowReviewSuccess=showReviewSuccess;
async function handleReviewSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__reviewHandled)return;e.__reviewHandled=true;}
  const err=$("#reviewError"),ok=$("#reviewOk"),btn=$("#reviewSubmit");
  // Shared guard with the inline handler: one submit at a time, and a second
  // dispatch right after success (comment already cleared) must not turn the
  // success message into a validation error.
  if(window.__ahymartReviewSubmitting)return;
  const commentNow=$("#reviewComment").value.trim();
  const lastOk=window.__ahymartLastReviewOk||0;
  // Duplicate dispatch: comment already cleared, or same comment re-sent
  // within 30s of publishing — re-assert success, never an error.
  if(Date.now()-lastOk<30000&&(!commentNow||commentNow===window.__ahymartLastReviewComment)){showReviewSuccess();return;}
  err.hidden=true;ok.hidden=true;
  if(!window.__ahymartUser){renderReviewGate();err.textContent="রিভিউ দিতে আগে লগইন করুন।";err.hidden=false;return;}
  const name=reviewDisplayName().trim(),rating=+$("#reviewRating").value,comment=commentNow;
  $("#reviewName").value=name;
  if(!modalId)return;
  if(name.length<2){err.textContent="আপনার নাম লিখুন।";err.hidden=false;return;}
  if(!(rating>=1&&rating<=5)){err.textContent="রেটিং বেছে নিন।";err.hidden=false;return;}
  if(comment.length<3){err.textContent="মন্তব্য লিখুন।";err.hidden=false;return;}
  window.__ahymartReviewSubmitting=true;
  btn.disabled=true;btn.textContent="⏳ পাঠানো হচ্ছে...";
  const productId=modalId;
  let published=false;
  try{
    await restFetch("/reviews",{method:"POST",headers:{"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify({product_id:productId,name,rating,comment})},true);
    published=true;window.__ahymartLastReviewComment=comment;
    const inserted={name,rating,comment,created_at:new Date().toISOString()};
    const prior=(cachedReviews(productId)||[]).filter(r=>!(r.name===name&&r.comment===comment&&+r.rating===rating));
    const optimistic=[inserted,...prior];
    cacheReviews(productId,optimistic);
    // Clear inline loader caches (stale empty list must not overwrite this).
    if(typeof window.__ahymartClearReviewCache==="function")window.__ahymartClearReviewCache(productId,optimistic);
    $("#reviewComment").value="";
    showReviewSuccess();
    try{toast("⭐ রিভিউ দেওয়ার জন্য ধন্যবাদ!");}catch(e){}
    // Optimistic render in the SAME dialog immediately.
    if(modalId===productId)renderReviewList(optimistic);
    // Force fresh loads bypassing every cache (app + inline), then re-assert
    // success state and the optimistic item if a stale fetch raced back.
    const jobs=[loadReviews(productId,{preserveOk:true,force:true})];
    if(typeof window.__ahymartInlineLoadReviews==="function")jobs.push(window.__ahymartInlineLoadReviews(productId,true));
    await Promise.allSettled(jobs);
    if(modalId===productId){
      const box=$("#reviewList");
      if(box&&box.textContent.indexOf(comment)===-1)renderReviewList(optimistic);
    }
    showReviewSuccess();
    try{loadReviewStats();}catch(e){}
  }catch(ex){
    // Published already: a refresh/render failure must not flip the
    // success message into an error (review is visible in the list).
    if(published){showReviewSuccess();}
    else{ok.hidden=true;err.textContent="রিভিউ পাঠানো যায়নি। একটু পরে আবার চেষ্টা করুন।";err.hidden=false;}
  }
  // Re-assert success briefly in case a late duplicate dispatch or list
  // reload repainted the messages after publishing.
  if(published)[600,1800].forEach(ms=>setTimeout(()=>{if(!$("#reviewComment").value.trim())showReviewSuccess();},ms));
  window.__ahymartReviewSubmitting=false;
  btn.disabled=false;btn.textContent="⭐ রিভিউ পাঠান";
}
window.__ahymartReviewSubmit=handleReviewSubmit;
$("#reviewForm").addEventListener("submit",handleReviewSubmit);
try{renderReviewGate();}catch(e){}
try{loadReviewStats();}catch(e){}
function openFromHash(){try{const m=location.hash.match(/^#product-(\d+)$/);if(m&&byId(+m[1]))openModal(+m[1]);}catch(e){const m=location.hash.match(/^#product-(\d+)$/);if(m&&window.__ahymartInlineLoadReviews)window.__ahymartInlineLoadReviews(+m[1]);}}
window.addEventListener("hashchange",openFromHash);openFromHash();setTimeout(openFromHash,500);
try{openFromHash();}catch(e){}

/* Visitor tracking moved to inline index.html (independent of app.js errors). */
