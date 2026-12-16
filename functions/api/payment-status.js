// GET /api/payment-status?reference=AHY-XXXXXX
// Returns only status/amount/provider for that reference. Needs SUPABASE_SERVICE_ROLE_KEY secret.
const SB = "https://fungoqxjvmcpfqokqgaa.supabase.co";
export async function onRequestGet({ request, env }) {
  const ref = (new URL(request.url).searchParams.get("reference") || "").trim().toUpperCase();
  if (!/^AHY-[A-Z0-9]{6}$/.test(ref)) return Response.json({ success: false, error: "bad reference" }, { status: 400 });
  if (!env.SUPABASE_SERVICE_ROLE_KEY) return Response.json({ success: false, error: "not configured" }, { status: 503 });
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  const r = await fetch(`${SB}/rest/v1/payment_claims?reference=eq.${ref}&select=reference,status,amount,provider,created_at&limit=1`,
    { headers: { apikey: key, Authorization: "Bearer " + key } });
  const data = await r.json().catch(() => []);
  if (!r.ok) return Response.json({ success: false, error: "lookup failed" }, { status: 500 });
  if (!data.length) return Response.json({ success: true, found: false, reference: ref, status: "not_found" });
  return Response.json({ success: true, found: true, ...data[0] });
}
