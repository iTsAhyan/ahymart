// epay.ahymart.com root = payment page; ahyan.ahymart.com = admin only.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  if (host === "epay.ahymart.com" && (url.pathname === "/" || url.pathname === "")) {
    const target = new URL("/pay.html", url);
    target.search = url.search;
    return context.env.ASSETS.fetch(target);
  }
  if (host === "ahyan.ahymart.com") {
    if (url.pathname === "/" || url.pathname === "" || url.pathname === "/admin.html") {
      return context.env.ASSETS.fetch(new URL("/admin.html", url));
    }
    if (url.pathname.startsWith("/api/")) return context.next();
    return new Response("Not found", { status: 404 });
  }
  // Admin page is not accessible from the public shop / epay domains.
  if (url.pathname === "/admin.html" || url.pathname === "/admin") {
    return Response.redirect("https://ahyan.ahymart.com/", 302);
  }
  return context.next();
}
