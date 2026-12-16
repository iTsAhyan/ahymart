"use strict";
/* AhyMart storefront — pure vanilla JS.
   Real product photos: drop files into assets/ and set the path in IMAGES below,
   e.g. 1: "assets/comforter.jpg". Empty string = styled gradient placeholder. */
const IMAGES = {1:"assets/products/comforter.webp",2:"assets/products/comforter-set.webp",3:"assets/products/ac-katha.webp",4:"assets/products/bedsheet.webp",5:"assets/products/poncho.webp",6:"assets/products/shawl.webp",7:"assets/products/saree.webp",8:"assets/products/hijab.webp",9:"assets/products/slipper.webp",10:"assets/products/table-cover.webp",11:"assets/products/earbuds-b72.webp",12:"assets/products/room-heater.webp",13:"assets/products/ip-camera-a9.webp",14:"assets/products/clothes-dryer.webp",15:"assets/products/baby-winter-suit.webp"};

const VARIANT={};
const PID={1:529,2:2994,3:582,4:1618,5:3617,6:3620,7:4893,8:4600,9:4965,10:447};
const MESSENGER = "https://m.me/61597784124546";

const PRODUCTS = [
  {id:1, name:"Premium Twill Comforter", bn:"প্রিমিয়াম টুইল কমফোর্টার", price:1890, old:2200, cat:"হোম ও লিভিং", grad:["#1d3f7d","#ff7a00"], icon:"bed",
   desc:"শীতের রাতে উষ্ণ ও আরামদায়ক ঘুমের জন্য প্রিমিয়াম টুইল কমফোর্টার। নরম, হালকা অথচ যথেষ্ট গরম — কিং সাইজ।"},
  {id:2, name:"5 Pcs Comforter Set", bn:"৫ পিস কমফোর্টার সেট", price:2990, old:3400, cat:"হোম ও লিভিং", grad:["#0a1f44","#b3540a"], icon:"bed",
   desc:"কমফোর্টার, বেডশিট ও বালিশের কভারসহ সম্পূর্ণ ৫ পিস সেট। শোবার ঘরে প্রিমিয়াম লুক আর সর্বোচ্চ আরাম।"},
  {id:3, name:"AC Katha (এসি কাঁথা)", bn:"এসি কাঁথা", price:1790, old:2000, cat:"হোম ও লিভিং", grad:["#14532d","#0e9f5a"], icon:"bed",
   desc:"এসি রুমের জন্য পারফেক্ট হালকা ও নরম এসি কাঁথা। সারা বছর ব্যবহারযোগ্য, সহজে ধোয়া যায়।"},
  {id:4, name:"Panel Cotton Bedsheet", bn:"প্যানেল কটন বেডশিট", price:990, old:1200, cat:"হোম ও লিভিং", grad:["#6d28d9","#db2777"], icon:"bed",
   desc:"১০০% সুতি প্যানেল বেডশিট — নরম, টেকসই ও রং ওঠে না। বালিশের কভারসহ।"},
  {id:5, name:"Premium Winter Poncho", bn:"প্রিমিয়াম উইন্টার পঞ্চো", price:690, old:800, cat:"ফ্যাশন", grad:["#9a3412","#f59e0b"], icon:"shirt",
   desc:"শীতে স্টাইলিশ ও উষ্ণ প্রিমিয়াম পঞ্চো। ফ্রি সাইজ, সব ধরনের পোশাকের সাথে মানানসই।"},
  {id:6, name:"Viscose Cotton Shawl", bn:"ভিসকোস কটন শাল", price:790, old:900, cat:"ফ্যাশন", grad:["#7c2d12","#ea580c"], icon:"shirt",
   desc:"নরম ভিসকোস কটন শাল — শীতের সন্ধ্যায় উষ্ণতা আর আভিজাত্য একসাথে।"},
  {id:7, name:"Bahari Tant Saree", bn:"বাহারি তাঁত শাড়ি", price:1090, old:1300, cat:"ফ্যাশন", grad:["#831843","#e11d48"], icon:"shirt",
   desc:"ঐতিহ্যবাহী বাহারি তাঁত শাড়ি — উৎসব ও দৈনন্দিন পরার জন্য আরামদায়ক সুতি তাঁত।"},
  {id:8, name:"Cherry Jorjet Hijab", bn:"চেরি জর্জেট হিজাব", price:650, old:750, cat:"ফ্যাশন", grad:["#500724","#be185d"], icon:"shirt",
   desc:"প্রিমিয়াম চেরি জর্জেট হিজাব — হালকা, নরম ও সুন্দর ফল। প্রতিদিনের ব্যবহারের জন্য পারফেক্ট।"},
  {id:9, name:"Ladies Plush Winter Slipper", bn:"লেডিস প্লাশ উইন্টার স্লিপার", price:290, old:350, cat:"ফ্যাশন", grad:["#0f766e","#2dd4bf"], icon:"shoe",
   desc:"শীতে পা গরম রাখতে নরম প্লাশ স্লিপার। ঘরে পরার জন্য আরামদায়ক ও টেকসই।"},
  {id:10, name:"PVC Table Cover", bn:"পিভিসি টেবিল কভার", price:390, old:500, cat:"হোম ও লিভিং", grad:["#164e63","#0891b2"], icon:"home",
   desc:"ওয়াটারপ্রুফ পিভিসি টেবিল কভার — ডাইনিং টেবিল থাকবে পরিষ্কার ও সুরক্ষিত, সহজে মুছে ফেলা যায়।"},
  {id:11, name:"B72-B 6-in-1 Wireless Earbuds (3 Pairs)", bn:"৩ জোড়া ওয়্যারলেস ইয়ারবাডস", price:1890, old:2490, cat:"গ্যাজেট", grad:["#0a1f44","#ff7a00"], icon:"home",
   desc:"এক কেসেই ৩ জোড়া ইয়ারবাডস, ডিজিটাল ডিসপ্লেসহ। মিউজিক, কল ও গেমিংয়ের জন্য প্রিমিয়াম সাউন্ড।"},
  {id:12, name:"Mini Portable Electric Room Heater", bn:"মিনি রুম হিটার", price:1350, old:1890, cat:"হোম ও লিভিং", grad:["#9a3412","#f59e0b"], icon:"home",
   desc:"শীতে ঘর ও ডেস্ক গরম রাখতে কমপ্যাক্ট ইলেকট্রিক হিটার ফ্যান। দ্রুত গরম, কম বিদ্যুৎ খরচ।"},
  {id:13, name:"A9 Wi-Fi Mini IP Camera 1080P", bn:"ওয়াইফাই মিনি ক্যামেরা", price:890, old:1290, cat:"গ্যাজেট", grad:["#111827","#374151"], icon:"home",
   desc:"বাসা-দোকানের নিরাপত্তায় 1080P HD মিনি ক্যামেরা, নাইট ভিশন ও মোশন ডিটেকশনসহ। মোবাইলে লাইভ দেখুন।"},
  {id:14, name:"Portable Electric Clothes Dryer", bn:"পোর্টেবল কাপড় শুকানোর মেশিন", price:1790, old:2390, cat:"হোম ও লিভিং", grad:["#164e63","#0891b2"], icon:"home",
   desc:"বৃষ্টি বা শীতে ঘরে বসেই কাপড় শুকান। পোর্টেবল, ভাঁজ করা যায়, প্রায় ১০ কেজি পর্যন্ত কাপড়।"},
  {id:15, name:"Panda Baby Winter Suit", bn:"বেবি উইন্টার স্যুট", price:790, old:1090, cat:"শীতের পোশাক", grad:["#831843","#e11d48"], icon:"shirt",
   desc:"সোনামণির জন্য নরম ও উষ্ণ পান্ডা বেবি উইন্টার স্যুট। শীতে আরামদায়ক ও স্টাইলিশ।"},
  {id:16, name:"3-in-1 Rechargeable Women's Razor & Eyebrow Trimmer", bn:"মহিলাদের রেজর ও আইব্রো ট্রিমার", price:850, old:1190, cat:"বিউটি", grad:["#500724","#db2777"], icon:"shirt",
   desc:"রিচার্জেবল ৩-ইন-১ লেডিস রেজর ও আইব্রো ট্রিমার — ব্যথাহীন, সহজ ও নিরাপদ গ্রুমিং ঘরে বসেই।"}
];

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
let cart = {};
try { cart = JSON.parse(localStorage.getItem("ahymart_cart") || "{}") || {}; } catch (e) { cart = {}; }
Object.keys(cart).forEach(k => { if (!byId(+k) || !(cart[k] > 0)) delete cart[k]; });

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
  const ORDER=[11,12,13,14,15,16,1,5,6,4,2,3,7,8,9,10];
  const trend=p=>{const n=p.name.toLowerCase();let s=0;
    if(ORDER.includes(p.id))s+=1000-ORDER.indexOf(p.id)*10;
    [["hoodie",90],["jacket",85],["comforter",80],["kids",75],["sweater",70],["shawl",65],["cardigan",60],["poncho",55],["saree",50],["sharee",50],["panjabi",45],["trouser",40]].forEach(([k,v])=>{if(n.includes(k))s+=v});
    s+=Math.max(0,30-p.price/60); return s};
  const list = [...PRODUCTS].sort((a,b)=>trend(b)-trend(a)).filter(p =>
    (activeCat === "সব" || p.cat === activeCat) &&
    (p.name + " " + p.bn + " " + p.cat).toLowerCase().includes(query.toLowerCase()));
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${i * 60}ms">
      <div class="card-img" ${gradStyle(p)} data-open="${p.id}" role="button" aria-label="${p.name} বিস্তারিত">
        ${imgHTML(p)}<span class="badge">-${discount(p)}% ছাড়</span>
      </div>
      <div class="card-body">
        <span class="cat-tag">${p.cat}</span>
        <h3 data-open="${p.id}">${p.name}</h3>
        <div class="price-row"><span class="price">${fmt(p.price)}</span><span class="old">${fmt(p.old)}</span><span class="save">সাশ্রয় ${fmt(p.old - p.price)}</span></div>
        <div class="card-actions">
          <button class="btn btn-outline" data-add="${p.id}">🛒 কার্টে যোগ</button>
          <button class="btn btn-primary" data-buy="${p.id}">অর্ডার করুন</button>
        </div>
      </div>
    </article>`).join("");
  $("#emptyMsg").hidden = list.length > 0;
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
  $("#copyBtn").disabled = !n;
  $("#areaSelect").disabled = !n;
  saveCart();
}

let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 2600);
}

function addToCart(id, qty){
  cart[id] = (cart[id] || 0) + qty;
  renderCart(true);
  toast(`✅ ${byId(id).name} কার্টে যোগ হয়েছে`);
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
  $("#modalDesc").textContent = p.desc;
  $("#modalPrice").textContent = fmt(p.price);
  $("#modalOld").textContent = fmt(p.old);
  $("#modalSave").textContent = "সাশ্রয় " + fmt(p.old - p.price);
  $("#qtyVal").textContent = modalQty;
  openOverlay("#modalOverlay");
}
$("#qtyMinus").onclick = () => { modalQty = Math.max(1, modalQty - 1); $("#qtyVal").textContent = modalQty; };
$("#qtyPlus").onclick = () => { modalQty = Math.min(99, modalQty + 1); $("#qtyVal").textContent = modalQty; };
$("#modalClose").onclick = () => closeOverlay("#modalOverlay");
$("#modalAdd").onclick = () => { addToCart(modalId, modalQty); closeOverlay("#modalOverlay"); };
$("#modalBuy").onclick = () => { addToCart(modalId, modalQty); closeOverlay("#modalOverlay"); openOverlay("#drawerOverlay"); };

/* grid + chips + search */
$("#grid").addEventListener("click", e => {
  const add = e.target.closest("[data-add]"), buy = e.target.closest("[data-buy]"), open = e.target.closest("[data-open]");
  if (add) addToCart(+add.dataset.add, 1);
  else if (buy) { addToCart(+buy.dataset.buy, 1); openOverlay("#drawerOverlay"); }
  else if (open) openModal(+open.dataset.open);
});
function setCat(cat){
  activeCat = cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === cat));
  renderGrid();
}
$("#chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) setCat(c.dataset.cat); });
document.querySelectorAll("[data-footcat]").forEach(a =>
  a.addEventListener("click", () => {
    query = ""; $("#searchInput").value = "";
    setCat(a.dataset.footcat);
  }));
$("#searchInput").addEventListener("input", e => { query = e.target.value.trim(); renderGrid(); });

/* cart drawer */
$("#cartBtn").onclick = () => { renderCart(); openOverlay("#drawerOverlay"); };
$("#drawerClose").onclick = () => closeOverlay("#drawerOverlay");
$("#areaSelect").addEventListener("change", () => renderCart());
$("#drawerItems").addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if (inc) cart[inc.dataset.inc]++;
  else if (dec) { const id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id]; }
  else if (rem) delete cart[rem.dataset.remove];
  else return;
  renderCart();
});

/* checkout */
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
    `ডেলিভারি চার্জ (${area}): ${fmt(delivery())}`,
    `সর্বমোট (ক্যাশ অন ডেলিভারি): ${fmt(subtotal() + delivery())}`, "",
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
$("#checkoutBtn").onclick = () => {
  if (!cartCount()) return;
  const area = +$("#areaSelect").value === 70 ? "ঢাকার ভিতরে" : "ঢাকার বাইরে";
  $("#coSummary").innerHTML =
    Object.entries(cart).map(([id, q]) => `<div><span>${byId(+id).name} × ${q}</span><span>${fmt(byId(+id).price * q)}</span></div>`).join("") +
    `<div><span>ডেলিভারি (${area})</span><span>${fmt(delivery())}</span></div>
     <div class="grand"><span>সর্বমোট</span><span>${fmt(subtotal() + delivery())}</span></div>`;
  closeOverlay("#drawerOverlay"); openOverlay("#checkoutOverlay");
};
$("#checkoutClose").onclick = () => closeOverlay("#checkoutOverlay");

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
$("#copyBtn").onclick = async () => {
  if (!validate()) return;
  toast(await copyOrder() ? "📋 অর্ডার মেসেজ কপি হয়েছে!" : "কপি করা যায়নি, আবার চেষ্টা করুন");
};
async function loadDistricts(){
  try{
    const r=await fetch("/api/districts"); const d=await r.json();
    const sel=$("#coDistrict");
    (d.data||[]).forEach(x=>{const o=document.createElement("option");o.value=x.id;o.textContent=x.bn_name||x.name;sel.appendChild(o);});
  }catch(e){}
}
$("#coDistrict").addEventListener("change", async e=>{
  const sel=$("#coThana"); sel.innerHTML='<option value="">থানা বেছে নিন</option>';
  if(!e.target.value) return;
  try{
    const r=await fetch("/api/thanas/"+e.target.value); const d=await r.json();
    (d.data||[]).forEach(x=>{const o=document.createElement("option");o.value=x.id;o.textContent=x.bn_name||x.name;sel.appendChild(o);});
  }catch(err){}
});
loadDistricts();
$("#coForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!validate()) return;
  const btn=$("#coSubmit"); btn.disabled=true; btn.textContent="⏳ অর্ডার পাঠানো হচ্ছে...";
  const payload={
    external_order_id:"AHYMART-"+Date.now(),
    shipping_name:$("#coName").value.trim(),
    shipping_phone:$("#coMobile").value.replace(/[\s-]/g,""),
    shipping_address:$("#coAddress").value.trim(),
    district_id:+$("#coDistrict").value,
    thana_id:+$("#coThana").value,
    shipping_charge:delivery(),
    adv_charge:0, discount_amount:0,
    reseller_note:$("#coNote").value.trim()||"AhyMart website order",
    cart_items:Object.entries(cart).map(([id,q])=>({product_id:PID[+id],quantity:q,reseller_price:byId(+id).price,variant:VARIANT[+id]||{size:"F"}}))
  };
  try{
    const r=await fetch("/api/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    const d=await r.json();
    if(r.ok && d.success){
      fetch("/api/log-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,order_number:d.data.order_number||d.data.id,items:Object.entries(cart).map(([id,q])=>({name:byId(+id).name,price:byId(+id).price,qty:q})),total:subtotal()+delivery(),at:new Date().toISOString()})}).catch(()=>{});
      toast("✅ অর্ডার হয়ে গেছে! অর্ডার নম্বর: "+(d.data.order_number||d.data.id));
      cart={}; saveCart(); renderCart(); closeOverlay("#checkoutOverlay");
    }else{
      toast("⚠️ অর্ডার হয়নি: "+(d.message||"আবার চেষ্টা করুন")+" — মেসেঞ্জারে পাঠান");
      await copyOrder(); window.open(MESSENGER,"_blank","noopener");
    }
  }catch(err){
    toast("⚠️ নেটওয়ার্ক সমস্যা — মেসেঞ্জারে অর্ডার পাঠান");
    await copyOrder(); window.open(MESSENGER,"_blank","noopener");
  }
  btn.disabled=false; btn.textContent="✅ অর্ডার করুন (ক্যাশ অন ডেলিভারি)";
});

$("#year").textContent = new Date().getFullYear();
document.querySelectorAll(".overlay").forEach(o => { o.hidden = true; });
document.body.style.overflow = "";
renderGrid();
renderCart();

/* order tracking */
const STATUS_BN={placed:"অর্ডার গৃহীত হয়েছে",processing:"প্যাক করা হচ্ছে",shipped:"কুরিয়ারে পাঠানো হয়েছে",delivered:"ডেলিভারি সম্পন্ন ✅",returned:"ফেরত এসেছে",cancelled:"বাতিল হয়েছে",refunded:"টাকা ফেরত দেওয়া হয়েছে"};
$("#trackLink").onclick=e=>{e.preventDefault();openOverlay("#trackOverlay");};
$("#trackClose").onclick=()=>closeOverlay("#trackOverlay");
$("#trackForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const box=$("#trackResult"); box.innerHTML="⏳ খোঁজা হচ্ছে...";
  try{
    const r=await fetch(`/api/track?order=${encodeURIComponent($("#trackOrder").value.trim())}&phone=${encodeURIComponent($("#trackPhone").value.trim())}`);
    const d=await r.json();
    if(d.success){
      const o=d.data;
      box.innerHTML=`<div class="co-summary"><div><span>অর্ডার নম্বর</span><span>${o.order_number}</span></div><div><span>অবস্থা</span><span>${STATUS_BN[o.status]||o.status}</span></div><div><span>পেমেন্ট</span><span>${o.payment_status||"-"}</span></div><div class="grand"><span>ডেলিভারিতে দিতে হবে</span><span>${fmt(o.cod_amount||0)}</span></div></div><p class="modal-note">সাধারণত ২–৫ দিনে ডেলিভারি হয়।</p>`;
    }else box.innerHTML="⚠️ "+(d.message||"Order pawa jayni");
  }catch(err){box.innerHTML="⚠️ নেটওয়ার্ক সমস্যা, আবার চেষ্টা করুন।";}
});

/* winter catalog from API */
fetch("/api/catalog").then(r=>r.json()).then(d=>{
  (d.data||[]).forEach((x,i)=>{
    const id=1000+i;
    PID[id]=x.pid; VARIANT[id]=x.variant; IMAGES[id]=x.img;
    PRODUCTS.push({id,name:x.title,bn:x.title,price:x.price,old:x.old,cat:"শীতের পোশাক",grad:["#0a1f44","#ff7a00"],icon:"shirt",desc:"শীতের জন্য সেরা মানের পণ্য। সারাদেশে ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দিন।"});
  });
  renderGrid();
}).catch(()=>{});

/* menu drawer */
const openMenu=o=>{$("#menuDrawer").hidden=!o;$("#menuBackdrop").hidden=!o};
document.querySelectorAll("[data-menu-cat]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();openMenu(false);setCat(el.dataset.menuCat);document.querySelector("#grid").scrollIntoView({behavior:"smooth"})}));
$("#menuTrack").addEventListener("click",e=>{e.preventDefault();openMenu(false);const t=document.querySelector("[data-track]")||[...document.querySelectorAll("a")].find(x=>x.textContent.includes("ট্র্যাক"));if(t)t.click()});
$("#menuChat").addEventListener("click",e=>{e.preventDefault();openMenu(false);openChat()});

/* chat + voice assistant */
let chatOpened=false;
function openChat(){$("#chatBox").hidden=false;if(!chatOpened){chatOpened=true;botSay("আসসালামু আলাইকুম! আমি AhyMart সহায়ক 🤖\nকোন পণ্যের দাম জানতে চান? লিখুন অথবা 🎤 চেপে মুখে বলুন।")}}
$("#chatClose").addEventListener("click",()=>$("#chatBox").hidden=true);
function addMsg(t,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.textContent=t;$("#chatMsgs").appendChild(d);$("#chatMsgs").scrollTop=1e9}
function speak(t){try{const u=new SpeechSynthesisUtterance(t.replace(/[🤖🛍️❄️✅💰🚚🛒🎤💬]/g,""));u.lang="bn-BD";speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function botSay(t,voice){addMsg(t,false);if(voice)speak(t)}
function answer(q){
  const s=q.toLowerCase();
  const hits=PRODUCTS.filter(p=>(p.name+" "+p.bn).toLowerCase().split(/\s+/).some(w=>w.length>3&&s.includes(w.toLowerCase()))).slice(0,4);
  if(/ডেলিভারি|delivery|চার্জ/.test(s))return "🚚 ডেলিভারি চার্জ: ঢাকার ভিতরে ৳70, ঢাকার বাইরে ৳120। সাধারণত ২–৫ দিনে পৌঁছে যায়। ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দিন।";
  if(/অর্ডার|order|কিনবো|কিনতে/.test(s))return "🛒 অর্ডার করা সহজ:\n১) পছন্দের পণ্যে 'অর্ডার করুন' চাপুন\n২) নাম, মোবাইল, জেলা, থানা ও ঠিকানা দিন\n৩) 'অর্ডার করুন' চাপলেই হয়ে যাবে\nটাকা ডেলিভারির সময় দিলেই হবে (ক্যাশ অন ডেলিভারি)।";
  if(/পেমেন্ট|বিকাশ|নগদ|টাকা/.test(s))return "💰 পেমেন্ট ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা দিন। বিকাশ/নগদ/রকেটও আছে।";
  if(/ট্র্যাক|track|কোথায়/.test(s))return "📦 অর্ডার ট্র্যাক করতে পেজের নিচে 'অর্ডার ট্র্যাক করুন'-এ অর্ডার নম্বর ও মোবাইল নম্বর দিন।";
  if(/ফেরত|রিটার্ন|return/.test(s))return "↩️ পণ্য ক্ষতিগ্রস্ত/ভুল হলে ৭ দিনের মধ্যে ভিডিও প্রমাণসহ জানালে বদলে দেওয়া/ফেরত হয়।";
  if(hits.length)return hits.map(p=>"• "+p.name+" — "+fmt(p.price)+" (আগের দাম "+fmt(p.old)+")").join("\n")+"\nঅর্ডার করতে পণ্যটিতে 'অর্ডার করুন' চাপুন।";
  if(/দাম|price|কত/.test(s)){const top=[...PRODUCTS].slice(0,5);return "💰 জনপ্রিয় পণ্যের দাম:\n"+top.map(p=>"• "+p.name+" — "+fmt(p.price)).join("\n")+"\nকোন পণ্যের দাম জানতে চান, নামটা বলুন।"}
  if(/সালাম|হ্যালো|hello|hi/.test(s))return "ওয়ালাইকুম আসসালাম! 😊 কোন পণ্য খুঁজছেন? কমফোর্টার, হুডি, শাল, শাড়ি — নাম বললেই দাম জানিয়ে দিচ্ছি।";
  return "বুঝতে পারলাম না 😅 পণ্যের নাম বলুন (যেমন: কমফোর্টার, হুডি, শাড়ি), অথবা 'ডেলিভারি' / 'অর্ডার কিভাবে' জিজ্ঞেস করুন। মানুষের সাথে কথা বলতে মেসেঞ্জারে মেসেজ করুন।";
}
function sendChat(voice){
  const inp=$("#chatInput"),q=inp.value.trim();if(!q)return;
  addMsg(q,true);inp.value="";
  setTimeout(()=>{const r=answer(q);botSay(r,voice);fetch("/api/log-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"chat",message:q,reply:r,via:voice?"voice":"text"})}).catch(()=>{})},350);
}
$("#chatSend").addEventListener("click",()=>sendChat(false));
$("#chatInput").addEventListener("keydown",e=>{if(e.key==="Enter")sendChat(false)});
document.querySelectorAll(".chat-quick button").forEach(b=>b.addEventListener("click",()=>{$("#chatInput").value=b.dataset.q;sendChat(false)}));
$("#voiceBtn").addEventListener("click",()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){botSay("দুঃখিত, এই ব্রাউজারে ভয়েস সাপোর্ট নেই। Chrome ব্রাউজারে চেষ্টা করুন, অথবা লিখে পাঠান।");return}
  const r=new SR();r.lang="bn-BD";r.interimResults=false;
  const btn=$("#voiceBtn");btn.classList.add("listening");btn.textContent="🔴";
  r.onresult=e=>{$("#chatInput").value=e.results[0][0].transcript;sendChat(true)};
  r.onend=()=>{btn.classList.remove("listening");btn.textContent="🎤"};
  r.onerror=()=>{btn.classList.remove("listening");btn.textContent="🎤";botSay("শুনতে পাইনি 😅 আবার 🎤 চেপে বলুন।")};
  r.start();
});

document.addEventListener("click",e=>{if(!$("#menuDrawer").hidden&&!e.target.closest("#menuDrawer")&&!e.target.closest("#menuBtn"))openMenu(false)});

window.toggleMenu=function(e){e.stopPropagation();openMenu($("#menuDrawer").hidden)};
window.closeMenu=function(){openMenu(false)};
window.toggleChat=function(e){e.stopPropagation();$("#chatBox").hidden?openChat():$("#chatBox").hidden=true};
