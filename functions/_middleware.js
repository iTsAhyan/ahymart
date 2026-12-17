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
  return context.next();
}
