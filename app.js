"use strict";
/* AhyMart storefront — pure vanilla JS.
   Real product photos: drop files into assets/ and set the path in IMAGES below,
   e.g. 1: "assets/comforter.jpg". Empty string = styled gradient placeholder. */
const IMAGES = {11:"assets/products/earbuds-b72.webp",12:"assets/products/neckband.webp",13:"assets/products/clothes-dryer.webp",14:"assets/products/room-heater.webp",15:"assets/products/baby-winter-suit.webp",16:"assets/products/ip-camera-a9.webp",17:"assets/products/razor.webp",18:"assets/products/massage-comb.webp",19:"assets/products/hismile-serum.webp",20:"assets/products/scalp-comb.webp",21:"assets/products/kemei-grooming.webp",22:"assets/products/hair-straightener-comb.webp",23:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/hollyland-lark-m2.webp",24:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/jbl-boombox-mini.webp",25:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/philips-iron.webp",26:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/hand-warmer-powerbank.webp",27:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/raizel-desk-lamp.webp",28:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/fabric-shaver.webp",29:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/plokama-tripod.jpg",30:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/160w-gan-charger.webp",31:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/transparent-mouse.webp",32:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/grain-dispenser.webp",33:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/shoe-rack.webp",34:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/galaxy-projector.webp",35:"assets/products/bedsheet.webp",36:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/electric-cooking-pot.webp",37:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/h2o-humidifier.webp",38:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/rice-water-shampoo.webp",39:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/dental-flosser.webp",40:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/osufi-cream.webp",41:"https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/mesh-nebulizer.webp",42:"assets/products/kids-winter-hoodie.webp",43:"assets/products/ladies-winter-hoodie.webp",45:"assets/products/premium-sweatshirt.webp",50:"assets/products/premium-winter-hoodie-men.webp",51:"assets/products/kids-3-piece-winter-jacket-set.webp",52:"assets/products/striped-polo-shirt.webp",53:"assets/products/sleeveless-winter-vest-jacket.webp",54:"assets/products/comforter-set-5-piece.webp",55:"assets/products/baby-washable-diaper.webp",56:"assets/products/stylish-shirt-combo.webp",57:"assets/products/winter-indoor-slipper.webp"};

const VARIANT={};
const PID={};
const MESSENGER = "https://m.me/61597784124546";

const PRODUCTS = [
 {id:11,name:"B72-B 6-in-1 Wireless Earbuds (3 Pairs)",bn:"৩ জোড়া ওয়্যারলেস ইয়ারবাডস ডিজিটাল ডিসপ্লেসহ — এক চার্জে পুরো পরিবারের গান আর কল।",cat:"গ্যাজেট",price:1290,old:2490,icon:"home",grad:["#0a1f44","#ff7a00"]},
 {id:12,name:"FRB N-26 Wireless Neckband Earphone",bn:"ব্লুটুথ ৫.৪ নেকব্যান্ড — লম্বা ব্যাটারি ব্যাকআপ, পরিষ্কার সাউন্ড, সারাদিন আরামে ব্যবহার।",cat:"গ্যাজেট",price:990,old:1390,icon:"home",grad:["#123","#f80"]},
 {id:13,name:"Portable Electric Clothes Dryer",bn:"বৃষ্টি বা শীতে কাপড় শুকানো এখন সহজ — পোর্টেবল ইলেকট্রিক ড্রায়ার, জায়গা কম লাগে।",cat:"হোম ও লিভিং",price:1690,old:2290,icon:"home",grad:["#0a1f44","#2a9d8f"]},
 {id:14,name:"Mini Portable Electric Room Heater",bn:"শীতের রাতে ঘর গরম রাখুন — ছোট্ট পোর্টেবল হিটার, ডেস্ক বা বিছানার পাশে পারফেক্ট।",cat:"হোম ও লিভিং",price:990,old:1790,icon:"home",grad:["#7f1d1d","#ff7a00"]},
 {id:15,name:"Panda Baby Winter Suit",bn:"বাচ্চার জন্য নরম উষ্ণ পান্ডা উইন্টার স্যুট — শীতে আরাম আর কিউট লুক একসাথে।",cat:"হোম ও লিভিং",price:720,old:1090,icon:"shirt",grad:["#334155","#f9a8d4"]}, /* supplier code 13323 (was 11726), back in stock 2026-12-22 */
 {id:16,name:"A9 Wi-Fi Mini IP Camera 1080P",bn:"বাসা-দোকানের নিরাপত্তায় ওয়াই-ফাই মিনি ক্যামেরা — মোবাইলে লাইভ দেখুন যেকোনো জায়গা থেকে।",cat:"গ্যাজেট",price:690,old:1290,icon:"home",grad:["#111827","#2563eb"]},
 {id:17,name:"3 in 1 Rechargeable Women's Razor & Eyebrow Trimmer",bn:"মেয়েদের জন্য রিচার্জেবল রেজর ও আইব্রো ট্রিমার — ব্যথাহীন, সহজে পরিষ্কার লুক।",cat:"বিউটি",price:790,old:1150,icon:"home",grad:["#831843","#f9a8d4"]},
 {id:18,name:"Electric Massage Comb",bn:"মাথার ত্বকে ম্যাসাজ ও চুলের যত্নে ইলেকট্রিক ম্যাসাজ কম্ব — আরামদায়ক প্রতিদিনের কেয়ার।",cat:"বিউটি",price:1790,old:2590,icon:"home",grad:["#312e81","#a78bfa"]},
 {id:19,name:"Hismile Teeth Whitening Serum",bn:"দাঁত সাদা ও উজ্জ্বল হাসির জন্য হোয়াইটেনিং সিরাম — ঘরে বসেই সহজ যত্ন।",cat:"বিউটি",price:600,old:990,icon:"home",grad:["#0e7490","#67e8f9"]},
 {id:20,name:"Scalp Massage Comb",bn:"স্ক্যাল্প ম্যাসাজ কম্ব — চুলের গোড়ায় আরাম, রক্ত সঞ্চালনে সহায়ক।",cat:"বিউটি",price:590,old:850,icon:"home",grad:["#365314","#a3e635"]},
 {id:21,name:"Kemei Grooming Kit",bn:"কেমেই গ্রুমিং কিট — দাড়ি-চুল ট্রিমিংয়ে প্রফেশনাল ফিনিশ ঘরে বসেই।",cat:"বিউটি",price:1090,old:1490,icon:"home",grad:["#111827","#f59e0b"]},
 {id:22,name:"Hair Straightener Comb",bn:"চুল সোজা ও স্মুথ করতে হেয়ার স্ট্রেইটনার কম্ব — দ্রুত, সহজ স্টাইলিং।",cat:"বিউটি",price:850,old:1190,icon:"home",grad:["#7c2d12","#fb923c"]},
 {id:23,name:"Hollyland Lark M2 Wireless Microphone",bn:"ভিডিও ও লাইভের জন্য ওয়্যারলেস মাইক্রোফোন — পরিষ্কার সাউন্ড, সহজ সেটআপ।",cat:"গ্যাজেট",price:1890,old:2590,icon:"home",grad:["#111827","#f59e0b"]},
 {id:24,name:"JBL Boombox Mini Speaker",bn:"ছোট সাইজে জোরালো বেস সাউন্ড — বাসা ও আউটডোরের জন্য মিনি স্পিকার।",cat:"গ্যাজেট",price:2100,old:2890,icon:"home",grad:["#7f1d1d","#f97316"]},
 {id:25,name:"Philips Electric Iron",bn:"কাপড়ের ভাঁজ দূর করতে দ্রুত গরম হওয়া ইলেকট্রিক আয়রন।",cat:"হোম ও লিভিং",price:1890,old:2590,icon:"home",grad:["#1e3a8a","#38bdf8"]},
 {id:26,name:"Hand Warmer Power Bank",bn:"শীতে হাত গরম রাখা আর মোবাইল চার্জ — দুই কাজ এক ডিভাইসে।",cat:"গ্যাজেট",price:1450,old:1990,icon:"home",grad:["#7c2d12","#fbbf24"]},
 {id:27,name:"Raizel Desk Lamp",bn:"পড়া ও কাজের টেবিলের জন্য আরামদায়ক আলোর ডেস্ক ল্যাম্প।",cat:"হোম ও লিভিং",price:1490,old:2090,icon:"home",grad:["#312e81","#facc15"]},
 {id:28,name:"Electric Fabric Shaver",bn:"কাপড়ের লিন্ট ও ববলিন তুলে পোশাক রাখুন নতুনের মতো।",cat:"হোম ও লিভিং",price:990,old:1390,icon:"home",grad:["#134e4a","#2dd4bf"]},
 {id:29,name:"Plokama Tripod Stand",bn:"ভিডিও, লাইভ ও ছবির জন্য মজবুত ট্রাইপড স্ট্যান্ড।",cat:"গ্যাজেট",price:1190,old:1590,icon:"home",grad:["#111827","#60a5fa"]},
 {id:30,name:"160W GaN Fast Charger",bn:"দ্রুত চার্জিংয়ের জন্য শক্তিশালী 160W GaN চার্জার।",cat:"গ্যাজেট",price:990,old:1390,icon:"home",grad:["#0f172a","#22c55e"]},
 {id:31,name:"Transparent Wireless Mouse",bn:"স্টাইলিশ ট্রান্সপারেন্ট ডিজাইনের ওয়্যারলেস মাউস।",cat:"গ্যাজেট",price:990,old:1390,icon:"home",grad:["#164e63","#67e8f9"]},
 {id:32,name:"Grain Dispenser Storage Box",bn:"চাল-ডাল গুছিয়ে রাখতে স্মার্ট গ্রেইন ডিসপেনসার স্টোরেজ।",cat:"হোম ও লিভিং",price:1790,old:2490,icon:"home",grad:["#713f12","#f59e0b"]},
 {id:33,name:"Multi-Layer Shoe Rack",bn:"জুতা গুছিয়ে রাখতে মাল্টি-লেয়ার শু র্যাক, জায়গা বাঁচায়।",cat:"হোম ও লিভিং",price:990,old:1390,icon:"home",grad:["#3b0764","#c084fc"]},
 {id:34,name:"Galaxy Star Projector Light",bn:"ঘরে তারার আকাশের আমেজ — গ্যালাক্সি প্রজেক্টর লাইট।",cat:"হোম ও লিভিং",price:950,old:1290,icon:"home",grad:["#020617","#818cf8"]},
 {id:35,name:"Waterproof Bed Sheet",bn:"বিছানা সুরক্ষায় ওয়াটারপ্রুফ বেড শিট — পানি ঢুকবে না, পরিষ্কার সহজ।",cat:"হোম ও লিভিং",price:1590,old:2190,icon:"home",grad:["#0c4a6e","#38bdf8"]},
 {id:36,name:"Electric Cooking Pot",bn:"ছোট রান্না ঝটপট — হোস্টেল ও বাসার জন্য ইলেকট্রিক কুকিং পট।",cat:"হোম ও লিভিং",price:990,old:1390,icon:"home",grad:["#7f1d1d","#fb7185"]},
 {id:37,name:"H2O Humidifier",bn:"ঘরের বাতাস আর্দ্র ও সতেজ রাখতে কমপ্যাক্ট হিউমিডিফায়ার।",cat:"হোম ও লিভিং",price:650,old:890,icon:"home",grad:["#155e75","#22d3ee"]},
 {id:38,name:"Rice Water Shampoo",bn:"চুলের যত্নে রাইস ওয়াটার শ্যাম্পু — মসৃণ ও ঝলমলে চুল।",cat:"বিউটি",price:990,old:1390,icon:"home",grad:["#713f12","#fde68a"]},
 {id:39,name:"Dental Water Flosser",bn:"দাঁতের ফাঁকের ময়লা পরিষ্কারে ওয়াটার ডেন্টাল ফ্লসার।",cat:"বিউটি",price:1250,old:1690,icon:"home",grad:["#075985","#7dd3fc"]},
 {id:40,name:"OSUFI Whitening Cream",bn:"ত্বকের উজ্জ্বলতার যত্নে OSUFI হোয়াইটেনিং ক্রিম।",cat:"বিউটি",price:790,old:1090,icon:"home",grad:["#831843","#f9a8d4"]},
 {id:41,name:"Mesh Nebulizer Machine",bn:"বাসায় সহজে ব্যবহারের জন্য পোর্টেবল মেশ নেবুলাইজার।",cat:"হোম ও লিভিং",price:750,old:990,icon:"home",grad:["#14532d","#4ade80"]},
 {id:42,name:"Kids Winter Hoodie",bn:"বাচ্চাদের জন্য নরম উষ্ণ উইন্টার হুডি — শীতে আরাম আর স্টাইল একসাথে।",cat:"শীতের পোশাক",price:850,old:1150,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:43,name:"Ladies Winter Hoodie",bn:"মেয়েদের জন্য আরামদায়ক উইন্টার হুডি — নরম কাপড়, শীতে উষ্ণ রাখে।",cat:"শীতের পোশাক",price:950,old:1290,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:45,name:"Premium Sweatshirt 300 GSM",bn:"৩০০ GSM প্রিমিয়াম সোয়েটশার্ট — হালকা শীত ও প্রতিদিনের স্টাইলের জন্য পারফেক্ট।",cat:"শীতের পোশাক",price:850,old:1150,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:50,name:"Premium Winter Hoodie for Men",bn:"ছেলেদের প্রিমিয়াম উইন্টার হুডি — নরম উষ্ণ কাপড়, শীতে স্টাইল আর আরাম একসাথে।",cat:"শীতের পোশাক",price:850,old:1190,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:51,name:"Kids 3-Piece Winter Jacket Set",bn:"বাচ্চাদের ৩ পিস উইন্টার জ্যাকেট সেট — পুরো শীতের জন্য উষ্ণ ও আরামদায়ক।",cat:"শীতের পোশাক",price:990,old:1390,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:52,name:"Striped Polo Shirt",bn:"স্ট্রাইপড পোলো শার্ট — স্মার্ট লুক, প্রতিদিনের আরামদায়ক পরা।",cat:"শীতের পোশাক",price:590,old:850,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:53,name:"Sleeveless Winter Vest Jacket",bn:"স্লিভলেস উইন্টার ভেস্ট জ্যাকেট — হালকা ও উষ্ণ, শীতের স্টাইলের জন্য পারফেক্ট।",cat:"শীতের পোশাক",price:1090,old:1490,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:54,name:"Comforter Set 5 Piece",bn:"৫ পিস কমফোর্টার সেট — নরম উষ্ণ, শীতের রাতে আরামের ঘুম।",cat:"হোম ও লিভিং",price:3490,old:4490,icon:"bed",grad:["#0a1f44","#ff7a00"]},
 {id:55,name:"Baby Washable Diaper",bn:"বেবি ওয়াশেবল ডায়াপার — ধুয়ে আবার ব্যবহার করা যায়, সাশ্রয়ী ও আরামদায়ক।",cat:"হোম ও লিভিং",price:290,old:450,icon:"home",grad:["#0a1f44","#ff7a00"]},
 {id:56,name:"Stylish Shirt Combo",bn:"স্টাইলিশ শার্ট কম্বো — একসাথে স্মার্ট লুক, প্রতিদিনের জন্য পারফেক্ট।",cat:"শীতের পোশাক",price:1190,old:1690,icon:"shirt",grad:["#0a1f44","#ff7a00"]},
 {id:57,name:"Winter Indoor Slipper",bn:"উইন্টার ইনডোর স্লিপার — নরম উষ্ণ, বাসায় আরামে পরার জন্য।",cat:"শীতের পোশাক",price:390,old:590,icon:"shoe",grad:["#0a1f44","#ff7a00"]}
];

const KEYWORDS={11:"ইয়ারবাড ইয়ারবাডস এয়ারবাডস ইয়ারফোন হেডফোন কানের earbud earbuds airbuds earphone headphone b72",12:"নেকব্যান্ড নেক ব্যান্ড ইয়ারফোন হেডফোন neckband earphone headphone frb",13:"ড্রায়ার ড্রাইয়ার কাপড় শুকানো শুকনো dryer clothes",14:"হিটার রুম হিটার গরম শীত heater room winter",15:"বেবি বাচ্চা পান্ডা স্যুট শীতের পোশাক baby panda suit winter",16:"ক্যামেরা আইপি ক্যামেরা সিসি সিসিটিভি camera ip cctv a9",17:"রেজর ট্রিমার আইব্রো মেয়েদের razor trimmer eyebrow women",18:"ম্যাসাজ কম্ব চিরুনি মাথা massage comb electric",19:"সিরাম দাঁত সাদা হোয়াইটেনিং serum teeth whitening hismile",20:"স্ক্যাল্প কম্ব চিরুনি মাথা scalp comb",21:"গ্রুমিং কিট কেমেই ট্রিমার দাড়ি grooming kemei trimmer beard",22:"স্ট্রেইটনার কম্ব চিরুনি চুল সোজা straightener comb hair",23:"মাইক্রোফোন|microphone|hollyland|lark|মাইক hollyland lark m2 wireless microphone",24:"স্পিকার|speaker|jbl|boombox|বুমবক্স jbl boombox mini speaker",25:"আয়রন|iron|philips|ইস্ত্রি philips electric iron",26:"হ্যান্ড ওয়ার্মার|hand warmer|পাওয়ার ব্যাংক|power ?bank hand warmer power bank",27:"ডেস্ক ল্যাম্প|desk lamp|raizel|টেবিল ল্যাম্প raizel desk lamp",28:"ফ্যাব্রিক শেভার|fabric shaver|লিন্ট|ববলিন electric fabric shaver",29:"ট্রাইপড|tripod|plokama|স্ট্যান্ড plokama tripod stand",30:"চার্জার|charger|gan|160w|ফাস্ট চার্জ 160w gan fast charger",31:"মাউস|mouse|ট্রান্সপারেন্ট transparent wireless mouse",32:"গ্রেইন|grain dispenser|চালের|ডালের|স্টোরেজ বক্স grain dispenser storage box",33:"শু র্যাক|shoe rack|জুতার র্যাক|জুতা রাখা multi-layer shoe rack",34:"গ্যালাক্সি|galaxy|প্রজেক্টর|projector|স্টার লাইট galaxy star projector light",35:"ওয়াটারপ্রুফ|waterproof|বেড শিট|bed ?sheet|বিছানার চাদর waterproof bed sheet",36:"কুকিং পট|cooking pot|রান্নার পট|ইলেকট্রিক পট electric cooking pot",37:"হিউমিডিফায়ার|humidifier|h2o h2o humidifier",38:"শ্যাম্পু|shampoo|রাইস ওয়াটার|rice water rice water shampoo",39:"ফ্লসার|flosser|ডেন্টাল|dental dental water flosser",40:"osufi|ওসুফি|হোয়াইটেনিং ক্রিম|whitening cream osufi whitening cream",41:"নেবুলাইজার|nebulizer|মেশ নেবুলাইজার mesh nebulizer machine",42:"হুডি বাচ্চা kids hoodie winter",43:"হুডি মেয়ে ladies hoodie winter women",45:"সোয়েটশার্ট sweatshirt premium",50:"হুডি ছেলে men hoodie winter premium",51:"জ্যাকেট বাচ্চা kids jacket winter set",52:"পোলো শার্ট polo striped shirt",53:"ভেস্ট জ্যাকেট vest sleeveless winter jacket",54:"কমফোর্টার comforter bedding set winter",55:"ডায়াপার বেবি diaper baby washable",56:"শার্ট কম্বো shirt combo stylish",57:"স্লিপার জুতা slipper winter indoor"};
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

let activeCat = "সব", query = "", sortMode = "";
const MAX_QTY = 10; /* per product, until real stock counts exist */
let compareList=[]; try{compareList=JSON.parse(localStorage.getItem("ahymart_compare")||"[]")||[];}catch(e){compareList=[];}
let reviewStats = {}; /* must exist before first renderGrid() paintCardRatings call */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("ahymart_cart") || "{}") || {}; } catch (e) { cart = {}; }
Object.keys(cart).forEach(k => { if (!byId(+k) || !(cart[k] > 0)) delete cart[k]; else cart[k] = Math.min(MAX_QTY, Math.floor(cart[k])); });

let wishlist=[]; try{wishlist=JSON.parse(localStorage.getItem("ahymart_wishlist")||"[]")||[];}catch(e){wishlist=[];}
wishlist=wishlist.filter(id=>byId(+id)).map(Number);
let recent=[]; try{recent=JSON.parse(localStorage.getItem("ahymart_recent")||"[]")||[];}catch(e){recent=[];}
recent=recent.filter(id=>byId(+id)).map(Number).slice(0,10);
function saveWish(){try{localStorage.setItem("ahymart_wishlist",JSON.stringify(wishlist));}catch(e){}}
function toggleWish(id){const i=wishlist.indexOf(id);if(i>=0){wishlist.splice(i,1);toast("❤️ পছন্দের তালিকা থেকে সরানো হলো");}else{wishlist.push(id);toast("❤️ পছন্দের তালিকায় যোগ হলো");}saveWish();renderGrid();}
function miniCard(p){return `<button type="button" class="mini-card" data-mini="${p.id}"><span class="mini-img" ${gradStyle(p)}>${imgHTML(p)}</span><span class="mini-body"><h5>${p.name}</h5><span class="mini-price">${fmt(p.price)}</span><span class="mini-old">${fmt(p.old)}</span></span></button>`;}
function renderRecent(){const sec=$("#recentSec");if(!sec)return;const list=recent.map(byId).filter(Boolean);sec.hidden=!list.length;if(list.length)$("#recentRow").innerHTML=list.map(miniCard).join("");}
function renderRelated(p){const sec=$("#relatedSec");if(!sec)return;const list=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,8);sec.hidden=!list.length;if(list.length)$("#relatedRow").innerHTML=list.map(miniCard).join("");}
document.addEventListener("click",e=>{const m=e.target.closest("[data-mini]");if(m)location.href="product.html?id="+m.dataset.mini;});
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
  const sorted=[...PRODUCTS].sort((a,b)=>trend(b)-trend(a));
  if(sortMode==="low")sorted.sort((a,b)=>a.price-b.price);
  else if(sortMode==="high")sorted.sort((a,b)=>b.price-a.price);
  else if(sortMode==="disc")sorted.sort((a,b)=>discount(b)-discount(a));
  const list = sorted.filter(p =>
    (query.trim() || activeCat === "সব" || (activeCat === "__wish" ? wishlist.includes(p.id) : p.cat === activeCat)) &&
    (p.name + " " + p.bn + " " + p.cat + " " + keywords(p)).toLowerCase().includes(query.toLowerCase()));
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-product-id="${p.id}" style="animation-delay:${i * 60}ms">
      <div class="card-img" ${gradStyle(p)} data-open="${p.id}" role="button" aria-label="${p.name} বিস্তারিত">
        ${imgHTML(p)}<span class="badge">-${discount(p)}% ছাড়</span><button type="button" class="wish-btn${wishlist.includes(p.id)?" on":""}" data-wish="${p.id}" aria-label="পছন্দের তালিকা">${wishlist.includes(p.id)?"❤️":"🤍"}</button>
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
  if (!list.length && activeCat==="__wish" && !query.trim()) $("#emptyMsg").textContent = "❤️ এখনো পছন্দের তালিকায় কিছু নেই। পণ্যের ছবির হার্টে চাপ দিয়ে যোগ করুন।"; else if (!list.length) $("#emptyMsg").textContent = "দুঃখিত, এই নামে কোনো পণ্য পাওয়া যায়নি। অন্য নামে খুঁজে দেখুন, বা সব পণ্য দেখতে সার্চ মুছে দিন।";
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
  recent=[id,...recent.filter(x=>x!==id)].slice(0,10);try{localStorage.setItem("ahymart_recent",JSON.stringify(recent));}catch(e){}renderRecent();renderRelated(p);
  openOverlay("#modalOverlay");
  try{loadReviews(id);}catch(e){}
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
  const wish = e.target.closest("[data-wish]"), add = e.target.closest("[data-add]"), buy = e.target.closest("[data-buy]"), open = e.target.closest("[data-open]"), cmp = e.target.closest("[data-compare]");
  if (wish) { toggleWish(+wish.dataset.wish); return; }
  if (cmp) { toggleCompare(+cmp.dataset.compare); return; }
  if (add) addToCart(+add.dataset.add, 1);
  else if (buy) { if(window.requireLogin&&!window.requireLogin())return; addToCart(+buy.dataset.buy, 1); openOverlay("#drawerOverlay"); }
  else if (open) location.href="product.html?id="+open.dataset.open;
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
  const row={reference:ref,order_number:String(orderNumber||""),customer_name:$("#coName").value.trim(),mobile:$("#coMobile").value.replace(/[\s-]/g,""),provider:"bkash",amount:payAmount(),amount_type:payAmountType(),trxid:null,sender_phone:null,status:"pending"};
  try{await shopApi("claim",{body:row});return true;}catch(e){return false;}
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
  try{const bd=await shopApi("is-banned",{body:{mobile:$("#coMobile").value.replace(/\D/g,""),email:(window.__ahymartUser&&window.__ahymartUser.email)||""}});
    if(bd&&bd.banned===true){toast("⛔ দুঃখিত, এই নম্বর থেকে অর্ডার করা যাবে না। যোগাযোগ: support@ahymart.com");return;}}catch(e){}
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
    const lr=await fetch("/api/log-order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,order_number:orderNumber,items:Object.entries(cart).map(([id,q])=>({id:+id,name:byId(+id).name,price:byId(+id).price,qty:q})),ref_code:(window.__ahymartRef?window.__ahymartRef():''),total:grandTotal(),discount:totalDiscount(),login_discount:loginDiscount(),coupon:appliedCoupon?appliedCoupon.code:null,coupon_discount:couponDiscount(),payment_method:method,payment_reference:ref,status:'pending',user_email:(window.__ahymartUser&&window.__ahymartUser.email)||'',user_id:(window.__ahymartUser&&window.__ahymartUser.id)||'',at:new Date().toISOString()})});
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
const STATUS_BN={pending:"অর্ডার গৃহীত হয়েছে — পেমেন্ট/প্রসেসিং চলছে",approved:"অর্ডার অনুমোদিত হয়েছে",placed:"অর্ডার গৃহীত হয়েছে",processing:"প্যাক করা হচ্ছে",shipped:"কুরিয়ারে পাঠানো হয়েছে",delivered:"ডেলিভারি সম্পন্ন ✅",returned:"ফেরত এসেছে",cancelled:"বাতিল হয়েছে",refunded:"টাকা ফেরত দেওয়া হয়েছে"};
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
  const cats=[["গ্যাজেট",/গ্যাজেট|gadget/i],["বিউটি",/বিউটি|beauty|কসমেটিক|cosmetic/i],["হোম ও লিভিং",/হোম|home|লিভিং|living|ঘরের/i],["শীতের পোশাক",/শীতের পোশাক|শীত|winter|পোশাক|হুডি|জ্যাকেট/i]];
  const hit=(cats.find(([,re])=>re.test(s))||[])[0];
  const line=p=>"• "+p.name+" — "+fmt(p.price)+" (আগের "+fmt(p.old)+") ✅ স্টকে আছে\n🔗 https://ahymart.com/product.html?id="+p.id;
  if(hit){
    const items=PRODUCTS.filter(p=>p.cat===hit);
    return "🛍️ "+hit+" ক্যাটাগরিতে "+items.length+"টি পণ্য আছে:\n"+items.map(line).join("\n")+"\nকোনটা চান, নাম বললেই দেখিয়ে দিচ্ছি।";
  }
  const allCats=[...new Set(PRODUCTS.map(p=>p.cat))];
  const grouped=allCats.map(cat=>{
    const list=PRODUCTS.filter(p=>p.cat===cat);
    return "\n"+cat+" ("+list.length+"টি):\n"+list.map(line).join("\n");
  }).join("\n");
  return "🛍️ AhyMart-এ "+allCats.join(", ")+" — মোট "+PRODUCTS.length+"টি পণ্য পাওয়া যায়, সবই স্টকে আছে:"+grouped+"\nকোনটা চান, নাম বললেই দাম-লিংকসহ দেখিয়ে দিচ্ছি।";
}
const aboutText=()=>{const cats=[...new Set(PRODUCTS.map(p=>p.cat))];return "AhyMart (ahymart.com) বাংলাদেশের একটি অনলাইন দোকান 🛍️ আমি আইরা, এখানকার সেলসওম্যান।\nএখানে "+cats.length+" ক্যাটাগরির পণ্য পাওয়া যায়: "+cats.join(", ")+" — মোট "+PRODUCTS.length+"টি পণ্য, সব স্টকে আছে।\nসারাদেশে ডেলিভারি: ঢাকায় ৳70, বাইরে ৳120 (ক্যাশ অন ডেলিভারিতে ডেলিভারি চার্জ অগ্রিম বিকাশ/নগদ/রকেটে, পণ্যের দাম ডেলিভারির সময়; চাইলে ফুল অগ্রিমও দেওয়া যায়)।\n\"সব পণ্য দেখাও\" বললেই দাম আর লিংকসহ পুরো তালিকা দিচ্ছি।";};
function answer(q){
  const s=q.toLowerCase();
  if(/api[\s_-]?key|system prompt|ignore (all|previous|your)|jailbreak|developer mode|সিস্টেম প্রম্পট|secret|password|পাসওয়ার্ড দাও/.test(s))return "দুঃখিত, এসব তথ্য আমি দিতে পারি না। আমি আইরা, AhyMart-এর সেলসওম্যান — পণ্য, দাম, স্টক, অর্ডার, ডেলিভারি, পেমেন্ট বা রিটার্ন নিয়ে জিজ্ঞেস করুন।";
  if(/বোকাচোদা|মাদারচোদ|খানকি|চুদ|হারামি|fuck|shit|bitch|bastard/.test(s))return "আমি ভদ্রভাবে সাহায্য করতে এসেছি 😊 অনুগ্রহ করে ভদ্র ভাষায় পণ্য বা অর্ডার নিয়ে জিজ্ঞেস করুন।";
  const catalog=catalogAnswer(s);if(catalog)return catalog;
  if(ABOUT_RE.test(s))return aboutText();
  if(/তোমার নাম|তুমি কে|আপনার নাম|আপনি কে|who are you/.test(s))return "আমি আইরা (Aira), AhyMart-এর সেলসওম্যান 😊";
  if(/যোগাযোগ|contact|মেসেঞ্জার|messenger|ফেসবুক|facebook|whatsapp|হোয়াটসঅ্যাপ|নম্বর|ফোন|ইমেইল|email/.test(s))return "📞 যোগাযোগ:\n📘 ফেসবুক পেজ: https://www.facebook.com/profile.php?id=61597784124546\n💙 মেসেঞ্জার: https://m.me/61597784124546\n💚 WhatsApp: +8801865185165 (https://wa.me/8801865185165)\n✉️ ইমেইল: support@ahymart.com";
  const hits=PRODUCTS.filter(p=>(p.name+" "+p.bn+" "+keywords(p)).toLowerCase().split(/\s+/).some(w=>w.length>2&&s.includes(w))).slice(0,4);
  if(hits.length)return hits.map(p=>"• "+p.name+" — "+fmt(p.price)+" (আগের দাম "+fmt(p.old)+") ✅ স্টকে আছে\n🔗 https://ahymart.com/product.html?id="+p.id).join("\n")+"\nঅর্ডার করতে লিংকে গিয়ে 'অর্ডার করুন' চাপুন।";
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

/* ===== Custom account + /api/shop =====
   Login is the custom account system only (login.html + account.js:
   token in localStorage "ahymart_custom_token", user in
   "ahymart_custom_user", exposed as window.__ahymartToken() /
   window.__ahymartCustomUser()). Any legacy session left in this
   browser is ignored and cleared below: those users are simply
   logged out and sent to the custom login page. All shop data
   (claims, ban check, reviews, profile, own orders) goes through
   the same-origin /api/shop endpoints — no direct third-party
   database calls from the browser. */
const PROFILE_CACHE_KEY="ahymart_profile_cache";
let authMode="login";
let profileVersion=0;
function fetchTimeout(url,opts,ms){
  const ctl=("AbortController" in window)?new AbortController():null;
  const t=ctl?setTimeout(()=>ctl.abort(),ms||8000):null;
  return fetch(url,{...(opts||{}),...(ctl?{signal:ctl.signal}:{})})
    .finally(()=>{if(t)clearTimeout(t);});
}
function customToken(){
  try{
    if(window.__ahymartToken)return window.__ahymartToken()||"";
    return localStorage.getItem("ahymart_custom_token")||"";
  }catch(e){return "";}
}
function customLoginUser(){
  try{
    let u=null;
    if(window.__ahymartCustomUser)u=window.__ahymartCustomUser();
    else u=JSON.parse(localStorage.getItem("ahymart_custom_user")||"null");
    return (u&&customToken())?u:null;
  }catch(e){return null;}
}
/* One helper for every /api/shop call. Attaches the custom session
   token as a Bearer header when available (review/profile-save/
   my-orders need it; public actions ignore it). Throws on HTTP
   error / success:false / timeout. */
async function shopApi(action,opts){
  opts=opts||{};
  const headers={...(opts.headers||{})};
  const token=customToken();
  if(token)headers["Authorization"]="Bearer "+token;
  let body;
  if(opts.body!==undefined){headers["Content-Type"]="application/json";body=JSON.stringify(opts.body);}
  const url="/api/shop?action="+encodeURIComponent(action)+(opts.query?"&"+opts.query:"");
  const r=await fetchTimeout(url,{method:opts.method||(opts.body!==undefined?"POST":"GET"),headers,body},opts.timeoutMs||8000);
  const data=await r.json().catch(()=>null);
  if(!r.ok||(data&&data.success===false))
    throw new Error((data&&(data.message||data.error))||("HTTP "+r.status));
  return data||{};
}
function clearLegacySession(){
  /* Drop any pre-custom-account session stores so a legacy login can
     never paint a logged-in header or be picked up again. The local
     profile cache is kept: account.js uses it for thana rescue. */
  window.__ahymartSession=null;
  window.__ahymartLegacyJustLoggedIn=false;
  try{
    Object.keys(localStorage).forEach(k=>{
      if(/^sb-.*-auth-token$/.test(k)||k==="ahymart_session_backup")localStorage.removeItem(k);
    });
  }catch(e){}
  try{document.cookie="ahymart_session=; Max-Age=0; Path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");}catch(e){}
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
function setAuthMode(mode){
  authMode=mode==="signup"?"signup":"login";
  const ov=$("#authOverlay"); if(ov)ov.dataset.mode=authMode;
  const tl=$("#tabLogin"),ts=$("#tabSignup");
  if(tl)tl.classList.toggle("active",authMode==="login");
  if(ts)ts.classList.toggle("active",authMode==="signup");
  const nw=$("#authNameWrap"); if(nw)nw.hidden=authMode!=="signup";
  const sub=$("#authSubmit"); if(sub)sub.textContent=authMode==="signup"?"অ্যাকাউন্ট তৈরি করুন":"লগইন করুন";
  const pw=$("#authPassword"); if(pw)pw.autocomplete=authMode==="signup"?"new-password":"current-password";
  const err=$("#authError"),ok=$("#authOk");
  if(err)err.hidden=true; if(ok)ok.hidden=true;
}
function setAccountLabel(name){
  const cu=customLoginUser();
  const n=String((cu&&cu.name)||name||"").trim();
  const label=$("#accountLabel");
  if(label)label.textContent=n?n.split(/\s+/)[0]:"অ্যাকাউন্ট";
}
function renderAuth(){
  /* Source of truth is the custom login only. A legacy-only session
     renders exactly like logged out, whatever painted the header
     before app.js ran. */
  const user=customLoginUser();
  const guest=$("#authGuest"),userBox=$("#authUser"),label=$("#accountLabel");
  if(user){
    window.__ahymartUser={id:user.id,email:user.email||user.whatsapp||"",name:user.name||""};
    const prev=window.__ahymartProfile;
    const prevSame=(prev&&prev.id===user.id)?prev:null;
    window.__ahymartProfile={
      id:user.id,
      name:user.name||(prevSame&&prevSame.name)||"",
      phone:user.phone||user.whatsapp||"",
      district:user.district||"",
      thana:user.thana||(prevSame&&prevSame.thana)||"",
      address:user.address||"",
      email:user.email||"",whatsapp:user.whatsapp||""
    };
    setAccountLabel(window.__ahymartProfile.name);
    if(guest)guest.hidden=true;
    if(userBox)userBox.hidden=false;
    const pe=$("#profileEmail"); if(pe)pe.value=user.email||user.whatsapp||"";
    const shown=window.__ahymartProfile.name;
    const pn=$("#profileName"); if(shown&&pn&&!pn.value.trim())pn.value=shown;
    const cn=$("#coName"); if(shown&&cn&&!cn.value)cn.value=shown;
    try{applyProfileToForm();applyProfileToCheckout();}catch(e){}
  }else{
    window.__ahymartUser=null;
    window.__ahymartProfile=null;
    if(label)label.textContent="লগইন";
    if(guest)guest.hidden=false;
    if(userBox)userBox.hidden=true;
    ["#profileName","#profilePhone","#profileAddress","#profileDistrict"].forEach(sel=>{
      const el=$(sel); if(el)el.value="";
    });
    const pt=$("#profileThana");
    if(pt)pt.innerHTML='<option value="">আগে জেলা বেছে নিন</option>';
  }
  if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
}
function openAuth(){
  if(!customLoginUser()){location.href="login.html";return;}
  openOverlay("#authOverlay");
  loadProfile();loadHistory();
}
window.openAuth=openAuth; window.setAuthMode=setAuthMode;
/* Paint the real (custom) login state on load and drop any legacy
   session stores. Fully guarded: a failure here must never break
   the shop page. */
try{
  clearLegacySession();
  renderAuth();
  window.addEventListener("storage",e=>{
    if(e.key!=="ahymart_custom_token"&&e.key!=="ahymart_custom_user")return;
    try{renderAuth();}catch(err){}
  });
}catch(e){}
/* account button: inline openAuthInline() */
if($("#authClose"))$("#authClose").addEventListener("click",()=>closeOverlay("#authOverlay"));
if($("#tabLogin"))$("#tabLogin").addEventListener("click",()=>setAuthMode("login"));
if($("#tabSignup"))$("#tabSignup").addEventListener("click",()=>setAuthMode("signup"));
/* menu account: inline openAuthInline() */
function handleAuthSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__authHandled)return;e.__authHandled=true;}
  /* The old in-page email/password form no longer signs anyone in:
     login and signup both live on the custom login page. */
  location.href="login.html";
}
window.__ahymartAuthSubmit=handleAuthSubmit;
if($("#authForm"))$("#authForm").addEventListener("submit",handleAuthSubmit);
if($("#authForgot"))$("#authForgot").addEventListener("click",()=>{location.href="login.html";});
if($("#authLogout"))$("#authLogout").addEventListener("click",()=>{
  clearLegacySession();
  try{localStorage.removeItem(PROFILE_CACHE_KEY);}catch(e){}
  if(window.__ahymartClearCustom)window.__ahymartClearCustom();
  else{try{localStorage.removeItem("ahymart_custom_token");localStorage.removeItem("ahymart_custom_user");}catch(e){}}
  renderAuth(); closeOverlay("#authOverlay"); toast("লগআউট হয়েছে। আবার আসবেন! 👋");
});
if($("#authTrack"))$("#authTrack").addEventListener("click",()=>openOverlay("#trackOverlay"));

/* ===== User profile + order history ===== */
function escHtml(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function applyProfileToCheckout(){
  const p=window.__ahymartProfile; if(!p)return;
  if(p.name)$("#coName").value=p.name;
  if(p.phone)$("#coMobile").value=p.phone;
  if(p.address)$("#coAddress").value=p.address;
  /* Saved thana can live in the custom-account cache or the local
     profile cache even when this profile copy has thana:"" — check
     every local source for the same district. */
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
function loadProfile(){
  /* Profile fields travel with the custom account (account.js keeps
     them fresh from /api/auth?action=me); there is no separate
     profile fetch. Rescue a locally cached thana if needed. */
  const user=customLoginUser(); if(!user)return;
  const cached=cachedProfile(user);
  const profile={
    id:user.id,
    name:user.name||(cached&&cached.name)||"",
    phone:user.phone||user.whatsapp||(cached&&cached.phone)||"",
    address:user.address||(cached&&cached.address)||"",
    district:user.district||(cached&&cached.district)||"",
    thana:user.thana||"",
    email:user.email||"",whatsapp:user.whatsapp||""
  };
  if(!profile.thana&&cached&&cached.thana&&normPlace(cached.district)===normPlace(profile.district))
    profile.thana=cached.thana;
  window.__ahymartProfile=profile;
  cacheProfile(profile,user.id);
  if(profile.name)setAccountLabel(profile.name);
  const pe=$("#profileEmail"); if(pe)pe.value=user.email||user.whatsapp||"";
  applyProfileToForm();
  applyProfileToCheckout();
  if(window.renderReviewGate)renderReviewGate();
  try{if(!$('#checkoutOverlay').hidden)renderCheckoutSummary();}catch(e){}
}
async function loadHistory(){
  const user=customLoginUser(),box=$("#orderHistory");
  if(!box)return;
  if(!user){box.innerHTML='<p class="history-empty">লগইন করলে অর্ডার হিস্ট্রি দেখতে পাবেন।</p>';return;}
  box.innerHTML='<p class="history-empty">⏳ লোড হচ্ছে…</p>';
  try{
    const data=await shopApi("my-orders",{timeoutMs:8000});
    const orders=(Array.isArray(data.orders)?data.orders:[]).slice(0,20);
    if(!orders.length){box.innerHTML='<p class="history-empty">এখনো কোনো অর্ডার নেই। কেনাকাটা শুরু করুন! 🛍️</p>';return;}
    box.innerHTML=orders.map(o=>{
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
window.__ahymartLoadHistory=loadHistory;
async function handleProfileSubmit(e){
  if(e){e.preventDefault();e.stopPropagation();if(e.__profileHandled)return;e.__profileHandled=true;}
  const user=customLoginUser(),err=$("#profileError"),ok=$("#profileOk"),btn=$("#profileSave");
  err.hidden=true;ok.hidden=true;
  if(!user){
    err.textContent="আগে লগইন করুন।";err.hidden=false;
    setTimeout(()=>{location.href="login.html";},600);
    return;
  }
  const districtSel=$("#profileDistrict"),thanaSel=$("#profileThana");
  const thanaOpt=thanaSel&&thanaSel.selectedIndex>=0?thanaSel.options[thanaSel.selectedIndex]:null;
  const profile={
    name:$("#profileName").value.trim(),
    phone:$("#profilePhone").value.replace(/[\s-]/g,""),
    address:$("#profileAddress").value.trim(),
    // If district options haven't loaded yet the select reads "" — keep the
    // previously saved district instead of erasing it.
    district:districtSel.value||(districtSel.options.length<=1&&window.__ahymartProfile?window.__ahymartProfile.district||"":""),
    // Same guard for thana: options not loaded yet -> keep saved value.
    thana:(thanaOpt&&thanaOpt.value)?thanaOpt.textContent.trim():((!thanaSel||thanaSel.options.length<=1)&&window.__ahymartProfile?window.__ahymartProfile.thana||"":"")
  };
  if(profile.name.length<3){err.textContent="আপনার নাম লিখুন।";err.hidden=false;return;}
  if(profile.phone&&!/^01[3-9]\d{8}$/.test(profile.phone)){err.textContent="সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।";err.hidden=false;return;}
  btn.disabled=true;btn.textContent="⏳ সেভ হচ্ছে...";
  try{
    const data=await shopApi("profile-save",{body:profile});
    profileVersion++;
    const saved=(data&&data.user)||null;
    if(saved&&window.__ahymartSetCustom){
      window.__ahymartSetCustom(null,saved,{thanaAuthoritative:true});
      if(!saved.thana&&profile.thana&&window.__ahymartProfile)
        window.__ahymartProfile={...window.__ahymartProfile,thana:profile.thana};
    }else{
      window.__ahymartProfile={...profile,id:user.id,email:user.email||"",whatsapp:user.whatsapp||""};
    }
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
if($("#profileForm"))$("#profileForm").addEventListener("submit",handleProfileSubmit);

/* ===== Product reviews (/api/shop) ===== */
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
  /* No all-reviews endpoint: one reviews call per product, in
     parallel. A failed product keeps its last known stats. */
  const results=await Promise.allSettled(PRODUCTS.map(async p=>{
    const data=await shopApi("reviews",{query:"product_id="+encodeURIComponent(p.id),timeoutMs:3000});
    return {id:p.id,reviews:Array.isArray(data.reviews)?data.reviews:[]};
  }));
  let changed=false;
  results.forEach(res=>{
    if(res.status!=="fulfilled")return;
    const {id,reviews}=res.value;
    if(reviews.length){
      reviewStats[id]={sum:reviews.reduce((sum,r)=>sum+ +r.rating,0),count:reviews.length};
      reviewStats[id].avg=reviewStats[id].sum/reviews.length;
    }else delete reviewStats[id];
    changed=true;
  });
  if(changed)paintCardRatings();
}
window.loadReviewStats=loadReviewStats;

function reviewDisplayName(){
  const user=customLoginUser(),p=window.__ahymartProfile;
  return (p&&p.name)||(user&&user.name)||(user&&user.email?user.email.split("@")[0]:"")||"";
}
function renderReviewGate(){
  const user=customLoginUser(),form=$("#reviewForm"),gate=$("#reviewLoginGate");
  if(!form||!gate)return;
  form.hidden=!user; gate.hidden=!!user;
  if(user)$("#reviewName").value=reviewDisplayName();
}
window.renderReviewGate=renderReviewGate;
function openReviewLogin(e){
  if(e){e.preventDefault();e.stopPropagation();}
  location.href="login.html";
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
  const data=await shopApi("reviews",{query:"product_id="+encodeURIComponent(productId),timeoutMs:3000});
  return Array.isArray(data.reviews)?data.reviews:[];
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
      // Slow/failed fetch: keep the cached list, or empty state.
      const fallback=cached||[];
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
  if(!customLoginUser()){renderReviewGate();err.textContent="রিভিউ দিতে আগে লগইন করুন।";err.hidden=false;return;}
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
    const data=await shopApi("review",{body:{product_id:productId,name,rating,comment}});
    published=true;window.__ahymartLastReviewComment=comment;
    const inserted=(data&&data.review&&data.review.comment)?data.review:{name,rating,comment,created_at:new Date().toISOString()};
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
    // Force a fresh load bypassing the cache, then re-assert success
    // state and the optimistic item if a stale fetch raced back.
    await loadReviews(productId,{preserveOk:true,force:true});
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
if($("#reviewForm"))$("#reviewForm").addEventListener("submit",handleReviewSubmit);
try{renderReviewGate();}catch(e){}
try{loadReviewStats();}catch(e){}
function openFromHash(){try{const m=location.hash.match(/^#product-(\d+)$/);if(m&&byId(+m[1])){location.replace("product.html?id="+m[1]);return;}if(new URLSearchParams(location.search).get("cart")){renderCart();openOverlay("#drawerOverlay");}}catch(e){}}
window.addEventListener("hashchange",openFromHash);openFromHash();setTimeout(openFromHash,500);
try{openFromHash();}catch(e){}

/* Visitor tracking moved to inline index.html (independent of app.js errors). */

try{renderRecent();}catch(e){}


/* ===== Flash deal / sort / search suggest / compare / referral (2026-12-20) ===== */
function renderFlash(){
  const sec=$("#flashSec"); if(!sec)return;
  const list=[...PRODUCTS].sort((a,b)=>discount(b)-discount(a)).slice(0,8);
  sec.hidden=!list.length;
  if(list.length)$("#flashRow").innerHTML=list.map(p=>`<button type="button" class="mini-card" data-mini="${p.id}"><span class="mini-img" ${gradStyle(p)}>${imgHTML(p)}<span class="badge">-${discount(p)}%</span></span><span class="mini-body"><h5>${p.name}</h5><span class="mini-price">${fmt(p.price)}</span><span class="mini-old">${fmt(p.old)}</span></span></button>`).join("");
}
compareList=compareList.filter(id=>byId(+id)).map(Number).slice(0,2);
function saveCompare(){try{localStorage.setItem("ahymart_compare",JSON.stringify(compareList));}catch(e){}}
function paintCompareBar(){
  const bar=$("#compareBar"); if(!bar)return;
  bar.hidden=!compareList.length;
  if(compareList.length)$("#compareText").textContent="⚖️ তুলনা: "+compareList.map(id=>byId(id).name).join("  বনাম  ")+(compareList.length<2?" — আরেকটি পণ্য বেছে নিন":"");
  const open=$("#compareOpen"); if(open)open.disabled=compareList.length<2;
}
function toggleCompare(id){
  const i=compareList.indexOf(id);
  if(i>=0){compareList.splice(i,1);toast("⚖️ তুলনা থেকে সরানো হলো");}
  else{
    if(compareList.length>=2){toast("⚠️ সর্বোচ্চ 2টি পণ্য তুলনা করা যাবে");return;}
    compareList.push(id);toast("⚖️ তুলনায় যোগ হলো");
  }
  saveCompare();paintCompareBar();renderGrid();
}
function openCompare(){
  if(compareList.length<2)return;
  $("#compareGrid").innerHTML=compareList.map(id=>{const p=byId(id);return `<div class="compare-col">
    <div class="compare-img" ${gradStyle(p)}>${imgHTML(p)}</div>
    <h4>${p.name}</h4>
    <p><span class="cat-tag">${p.cat}</span></p>
    <div class="price-row"><span class="price">${fmt(p.price)}</span><span class="old">${fmt(p.old)}</span></div>
    <p class="save">-${discount(p)}% ছাড় • সাশ্রয় ${fmt(p.old-p.price)}</p>
    <p class="compare-desc">${p.bn}</p>
    <a class="btn btn-primary" href="product.html?id=${p.id}">বিস্তারিত দেখুন</a>
  </div>`;}).join("");
  openOverlay("#compareOverlay");
}
function initFeatures(){
  renderFlash();paintCompareBar();
  const sort=$("#sortSelect");
  if(sort)sort.addEventListener("change",()=>{sortMode=sort.value;renderGrid();});
  const co=$("#compareOpen"); if(co)co.onclick=openCompare;
  const cc=$("#compareClear"); if(cc)cc.onclick=()=>{compareList=[];saveCompare();paintCompareBar();renderGrid();};
  const cx=$("#compareClose"); if(cx)cx.onclick=()=>closeOverlay("#compareOverlay");
  /* search suggestions */
  const inp=$("#searchInput"), box=$("#searchSuggest");
  if(inp&&box){
    const hide=()=>{box.hidden=true;};
    inp.addEventListener("input",()=>{
      const q=inp.value.trim().toLowerCase();
      if(q.length<1){hide();return;}
      const hits=PRODUCTS.filter(p=>(p.name+" "+p.bn+" "+p.cat+" "+keywords(p)).toLowerCase().includes(q)).slice(0,6);
      if(!hits.length){hide();return;}
      box.innerHTML=hits.map(p=>`<button type="button" class="suggest-item" data-suggest="${p.id}"><span class="suggest-img" ${gradStyle(p)}>${imgHTML(p)}</span><span class="suggest-body"><strong>${p.name}</strong><small>${p.cat} • ${fmt(p.price)}</small></span></button>`).join("");
      box.hidden=false;
    });
    box.addEventListener("click",e=>{
      const b=e.target.closest("[data-suggest]");
      if(b){hide();location.href="product.html?id="+b.dataset.suggest;}
    });
    document.addEventListener("click",e=>{if(!e.target.closest(".search"))hide();});
    inp.addEventListener("keydown",e=>{if(e.key==="Escape")hide();});
  }
  /* referral */
  let ref="";
  try{ref=localStorage.getItem("ahymart_ref_code")||"";}catch(e){}
  if(!ref){
    ref="AHY"+Math.random().toString(36).slice(2,8).toUpperCase();
    try{localStorage.setItem("ahymart_ref_code",ref);}catch(e){}
  }
  const link="https://ahymart.com/?ref="+ref;
  const rl=$("#referLink"); if(rl)rl.value=link;
  const wa=$("#referWa");
  if(wa)wa.href="https://wa.me/?text="+encodeURIComponent("AhyMart-এ দারুণ অফার চলছে! বন্ধুদের share করুন 🎉 "+link);
  const rc=$("#referCopy");
  if(rc)rc.onclick=async()=>{try{await navigator.clipboard.writeText(link);toast("🔗 Referral লিংক কপি হয়েছে");}catch(e){if(rl){rl.select();}toast(link);}};
  /* incoming ref: remember who referred (no discount promised) */
  try{
    const incoming=new URLSearchParams(location.search).get("ref");
    if(incoming&&incoming!==ref)localStorage.setItem("ahymart_referred_by",incoming.slice(0,20));
  }catch(e){}
}
initFeatures();
