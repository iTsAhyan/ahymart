// GET /api/payment-status?reference=AHY-XXXXXX
// Only callable from epay.ahymart.com / ahymart.com / www.ahymart.com
// (Origin or Referer host check, no CORS wildcard).
// Returns only status/amount/provider. Needs SUPABASE_SERVICE_ROLE_KEY secret.
const SB = "https://fungoqxjvmcpfqokqgaa.supabase.co";
const ALLOWED_HOSTS = ["epay.ahymart.com", "ahymart.com", "www.ahymart.com"];
function hostOf(value) {
  try { return value ? new URL(value).hostname : ""; } catch { return ""; }
}
export async function onRequestGet({ request, env }) {
  const originHost = hostOf(request.headers.get("Origin"));
  const refererHost = hostOf(request.headers.get("Referer") || request.headers.get("Referrer"));
  if (!ALLOWED_HOSTS.includes(originHost) && !ALLOWED_HOSTS.includes(refererHost)) {
    return Response.json({ success: false, error: "forbidden" },
      { status: 403, headers: { "Cache-Control": "no-store", Vary: "Origin, Referer" } });
  }
  const ref = (new URL(request.url).searchParams.get("reference") || "").trim().toUpperCase();
  if (!/^AHY-[A-Z0-9]{6}$/.test(ref)) return Response.json({ success: false, error: "bad reference" }, { status: 400 });
  if (!env.SUPABASE_SERVICE_ROLE_KEY) return Response.json({ success: false, error: "not configured" }, { status: 503 });
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  const r = await fetch(`${SB}/rest/v1/payment_claims?reference=eq.${ref}&select=reference,status,amount,provider,created_at,trxid&limit=1`,
    { headers: { apikey: key, Authorization: "Bearer " + key } });
  const data = await r.json().catch(() => []);
  if (!r.ok) return Response.json({ success: false, error: "lookup failed" }, { status: 500 });
  const headers = { "Cache-Control": "no-store", Vary: "Origin, Referer" };
  if (!data.length) return Response.json({ success: true, found: false, reference: ref, status: "not_found" }, { headers });
  /* has_trxid (never the value): Confirm Payment done => verification pending. */
  const { trxid, ...row } = data[0];
  return Response.json({ success: true, found: true, ...row, has_trxid: !!trxid }, { headers });
}
