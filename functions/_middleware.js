// epay.ahymart.com root serves the standalone payment page (same Pages project).
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "epay.ahymart.com" && (url.pathname === "/" || url.pathname === "")) {
    const target = new URL("/pay.html", url);
    target.search = url.search;
    return context.env.ASSETS.fetch(target);
  }
  return context.next();
}
