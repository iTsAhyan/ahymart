// Host security:
// - epay.ahymart.com payment page when arriving from ahymart.com /
//   www.ahymart.com, navigating within epay, OR with a valid checkout
//   query (?ref=AHY-XXXXXX&amount=N&type=delivery|full). The query path
//   matters: mobile/in-app browsers often drop the Referer on the
//   cross-host checkout redirect, which used to 404 real customers.
//   Direct visit with neither -> 404.
// - ahyan.ahymart.com = admin only; admin page 404 on every other host.
// - pay.html only on epay host.
const SHOP_HOSTS = ["ahymart.com", "www.ahymart.com"];
function refererHost(request) {
  const ref = request.headers.get("Referer") || request.headers.get("Referrer") || "";
  try { return ref ? new URL(ref).hostname : ""; } catch { return ""; }
}
function notFound() {
  return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
}

// Product share preview: Facebook/WhatsApp crawlers do not run JS, so
// /product?id=N used to preview as generic "AhyMart — পণ্য" with the logo.
// Inject per-product Open Graph tags server-side for those URLs.
// NOTE: prices here must be updated when sale prices change (rollback 6 Jan 2027).
const PRODUCT_OG = {"11": {"t": "B72-B 6-in-1 Wireless Earbuds — ৳1,099 | AhyMart", "d": "দাম মাত্র ৳1,099 (আগে ৳1,690)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/earbuds-b72.webp", "u": "https://ahymart.com/product/b72-b-6-in-1-wireless-earbuds-3-pairs.html"}, "12": {"t": "FRB N-26 Wireless Neckband — ৳899 | AhyMart", "d": "দাম মাত্র ৳899 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/neckband.webp", "u": "https://ahymart.com/product/frb-n-26-wireless-neckband-earphone.html"}, "13": {"t": "Portable Electric Clothes Dryer — ৳1,499 | AhyMart", "d": "দাম মাত্র ৳1,499 (আগে ৳1,690)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/clothes-dryer.webp", "u": "https://ahymart.com/product/portable-electric-clothes-dryer.html"}, "14": {"t": "Mini Portable Electric Room Heater — ৳849 | AhyMart", "d": "দাম মাত্র ৳849 (আগে ৳1,190)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/room-heater.webp", "u": "https://ahymart.com/product/mini-portable-electric-room-heater.html"}, "15": {"t": "Panda Baby Winter Suit — ৳599 | AhyMart", "d": "দাম মাত্র ৳599 (আগে ৳790)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/baby-winter-suit.webp", "u": "https://ahymart.com/product/panda-baby-winter-suit.html"}, "16": {"t": "A9 Wi-Fi Mini IP Camera — ৳549 | AhyMart", "d": "দাম মাত্র ৳549 (আগে ৳890)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/ip-camera-a9.webp", "u": "https://ahymart.com/product/a9-wi-fi-mini-ip-camera-1080p.html"}, "17": {"t": "3 in 1 Women's Razor & Trimmer — ৳699 | AhyMart", "d": "দাম মাত্র ৳699 (আগে ৳850)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/razor.webp", "u": "https://ahymart.com/product/3-in-1-rechargeable-women-s-razor-eyebrow-trimmer.html"}, "18": {"t": "Electric Massage Comb — ৳1,649 | AhyMart", "d": "দাম মাত্র ৳1,649 (আগে ৳1,790)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/massage-comb.webp", "u": "https://ahymart.com/product/electric-massage-comb.html"}, "19": {"t": "Hismile Teeth Whitening Serum — ৳499 | AhyMart", "d": "দাম মাত্র ৳499 (আগে ৳690)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/hismile-serum.webp", "u": "https://ahymart.com/product/hismile-teeth-whitening-serum.html"}, "20": {"t": "Scalp Massage Comb — ৳399 | AhyMart", "d": "দাম মাত্র ৳399 (আগে ৳590)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/scalp-comb.webp", "u": "https://ahymart.com/product/scalp-massage-comb.html"}, "21": {"t": "Kemei KM-6330 Grooming Kit — ৳949 | AhyMart", "d": "দাম মাত্র ৳949 (আগে ৳1,090)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/kemei-grooming.webp", "u": "https://ahymart.com/product/kemei-grooming-kit.html"}, "22": {"t": "Hair Straightener Comb — ৳699 | AhyMart", "d": "দাম মাত্র ৳699 (আগে ৳850)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/hair-straightener-comb.webp", "u": "https://ahymart.com/product/hair-straightener-comb.html"}, "23": {"t": "Hollyland Lark M2 Wireless Microphone — ৳1,149 | AhyMart", "d": "দাম মাত্র ৳1,149 (আগে ৳1,890)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/hollyland-lark-m2.webp", "u": "https://ahymart.com/product/hollyland-lark-m2-wireless-microphone.html"}, "24": {"t": "JBL Boombox Mini Speaker — ৳1,449 | AhyMart", "d": "দাম মাত্র ৳1,449 (আগে ৳2,100)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/jbl-boombox-mini.webp", "u": "https://ahymart.com/product/jbl-boombox-mini-speaker.html"}, "25": {"t": "Philips Electric Iron — ৳1,499 | AhyMart", "d": "দাম মাত্র ৳1,499 (আগে ৳1,890)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/philips-iron.webp", "u": "https://ahymart.com/product/philips-electric-iron.html"}, "26": {"t": "Hand Warmer Power Bank — ৳1,199 | AhyMart", "d": "দাম মাত্র ৳1,199 (আগে ৳1,450)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/hand-warmer-powerbank.webp", "u": "https://ahymart.com/product/hand-warmer-power-bank.html"}, "27": {"t": "Raizel Desk Lamp — ৳1,249 | AhyMart", "d": "দাম মাত্র ৳1,249 (আগে ৳1,490)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/raizel-desk-lamp.webp", "u": "https://ahymart.com/product/raizel-desk-lamp.html"}, "28": {"t": "Electric Fabric Shaver — ৳749 | AhyMart", "d": "দাম মাত্র ৳749 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/fabric-shaver.webp", "u": "https://ahymart.com/product/electric-fabric-shaver.html"}, "29": {"t": "Plokama Tripod Stand — ৳999 | AhyMart", "d": "দাম মাত্র ৳999 (আগে ৳1,190)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/plokama-tripod.jpg", "u": "https://ahymart.com/product/plokama-tripod-stand.html"}, "30": {"t": "160W GaN Fast Charger — ৳799 | AhyMart", "d": "দাম মাত্র ৳799 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/160w-gan-charger.webp", "u": "https://ahymart.com/product/160w-gan-fast-charger.html"}, "31": {"t": "Transparent Wireless Mouse — ৳849 | AhyMart", "d": "দাম মাত্র ৳849 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/transparent-mouse.webp", "u": "https://ahymart.com/product/transparent-wireless-mouse.html"}, "32": {"t": "Grain Dispenser Storage Box — ৳1,449 | AhyMart", "d": "দাম মাত্র ৳1,449 (আগে ৳1,790)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/grain-dispenser.webp", "u": "https://ahymart.com/product/grain-dispenser-storage-box.html"}, "33": {"t": "Multi-Layer Shoe Rack — ৳749 | AhyMart", "d": "দাম মাত্র ৳749 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/shoe-rack.webp", "u": "https://ahymart.com/product/multi-layer-shoe-rack.html"}, "34": {"t": "Galaxy Star Projector Light — ৳699 | AhyMart", "d": "দাম মাত্র ৳699 (আগে ৳950)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/galaxy-projector.webp", "u": "https://ahymart.com/product/galaxy-star-projector-light.html"}, "35": {"t": "Waterproof Bed Sheet — ৳1,349 | AhyMart", "d": "দাম মাত্র ৳1,349 (আগে ৳1,590)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://ahymart.com/assets/products/bedsheet.webp", "u": "https://ahymart.com/product/waterproof-bed-sheet.html"}, "36": {"t": "Electric Cooking Pot — ৳799 | AhyMart", "d": "দাম মাত্র ৳799 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/electric-cooking-pot.webp", "u": "https://ahymart.com/product/electric-cooking-pot.html"}, "37": {"t": "H2O Humidifier — ৳549 | AhyMart", "d": "দাম মাত্র ৳549 (আগে ৳650)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/h2o-humidifier.webp", "u": "https://ahymart.com/product/h2o-humidifier.html"}, "38": {"t": "Rice Water Shampoo — ৳549 | AhyMart", "d": "দাম মাত্র ৳549 (আগে ৳990)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/rice-water-shampoo.webp", "u": "https://ahymart.com/product/rice-water-shampoo.html"}, "39": {"t": "Dental Water Flosser — ৳949 | AhyMart", "d": "দাম মাত্র ৳949 (আগে ৳1,250)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/dental-flosser.webp", "u": "https://ahymart.com/product/dental-water-flosser.html"}, "40": {"t": "OSUFI Whitening Cream — ৳549 | AhyMart", "d": "দাম মাত্র ৳549 (আগে ৳790)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/osufi-cream.webp", "u": "https://ahymart.com/product/osufi-whitening-cream.html"}, "41": {"t": "Mesh Nebulizer Machine — ৳549 | AhyMart", "d": "দাম মাত্র ৳549 (আগে ৳750)। সারাদেশে ক্যাশ অন ডেলিভারি — AhyMart", "i": "https://cdn.jsdelivr.net/gh/iTsAhyan/ahymart-media/products/mesh-nebulizer.webp", "u": "https://ahymart.com/product/mesh-nebulizer-machine.html"}};
function escAttr(v){return String(v).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}
async function productOgResponse(context, url) {
  const id = url.searchParams.get("id");
  const og = PRODUCT_OG[id];
  if (!og) return context.next();
  const res = await context.env.ASSETS.fetch(new URL("/product.html", url));
  if (!res.ok) return context.next();
  let html = await res.text();
  const tags = [
    '<meta property="og:type" content="product">',
    '<meta property="og:site_name" content="AhyMart">',
    '<meta property="og:title" content="' + escAttr(og.t) + '">',
    '<meta property="og:description" content="' + escAttr(og.d) + '">',
    '<meta property="og:image" content="' + escAttr(og.i) + '">',
    '<meta property="og:url" content="' + escAttr(og.u) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + escAttr(og.t) + '">',
    '<meta name="twitter:image" content="' + escAttr(og.i) + '">'
  ].join("\n");
  html = html.replace("<title>AhyMart — পণ্য</title>", "<title>" + escAttr(og.t) + "</title>\n" + tags);
  const out = new Response(html, res);
  out.headers.set("Content-Type", "text/html; charset=UTF-8");
  out.headers.set("Cache-Control", "public, max-age=300");
  return out;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  const path = url.pathname;

  if (host === "epay.ahymart.com") {
    if (path.startsWith("/api/")) return context.next();
    if (path === "/" || path === "" || path === "/pay" || path === "/pay.html") {
      const rh = refererHost(context.request);
      const q = url.searchParams;
      const validCheckoutQuery =
        /^AHY-[A-Z0-9]{6}$/.test((q.get("ref") || "").toUpperCase()) &&
        /^\d+$/.test(q.get("amount") || "") && +q.get("amount") > 0 &&
        ["delivery", "full"].includes((q.get("type") || "").toLowerCase());
      if (SHOP_HOSTS.includes(rh) || rh === "epay.ahymart.com" || validCheckoutQuery) {
        const target = new URL("/pay.html", url);
        target.search = url.search;
        const res = await context.env.ASSETS.fetch(target);
        const out = new Response(res.body, res);
        out.headers.set("Cache-Control", "no-store");
        out.headers.set("Referrer-Policy", "same-origin");
        return out;
      }
      return notFound();
    }
    return notFound();
  }

  if (host === "ahyan.ahymart.com") {
    if (path === "/" || path === "" || path === "/admin.html") {
      const res = await context.env.ASSETS.fetch(new URL("/admin.html", url));
      const out = new Response(res.body, res);
      out.headers.set("Cache-Control", "no-store");
      out.headers.set("X-Robots-Tag", "noindex, nofollow");
      return out;
    }
    if (path.startsWith("/api/")) return context.next();
    return notFound();
  }

  // Public shop hosts: admin + payment pages do not exist here.
  if (path === "/admin.html" || path === "/admin" || path === "/pay.html") return notFound();
  if ((path === "/product" || path === "/product.html") && context.request.method === "GET") return productOgResponse(context, url);
  return context.next();
}
