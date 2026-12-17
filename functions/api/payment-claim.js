// POST /api/payment-claim — epay only. Updates pending claim (provider/TrxID)
// created at checkout, or inserts if missing. Amount must match existing claim.
const SB = "https://fungoqxjvmcpfqokqgaa.supabase.co";
const ALLOWED_HOSTS = ["epay.ahymart.com", "ahymart.com", "www.ahymart.com"];
function hostOf(v) { try { return v ? new URL(v).hostname : ""; } catch { return ""; } }
export async function onRequestPost({ request, env }) {
  const oh = hostOf(request.headers.get("Origin")), rh = hostOf(request.headers.get("Referer"));
  if (!ALLOWED_HOSTS.includes(oh) && !ALLOWED_HOSTS.includes(rh))
    return Response.json({ success: false, error: "forbidden" }, { status: 403 });
  if (!env.SUPABASE_SERVICE_ROLE_KEY)
    return Response.json({ success: false, error: "not configured" }, { status: 503 });
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  const H = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" };
  let b; try { b = await request.json(); } catch { return Response.json({ success: false }, { status: 400 }); }
  const ref = String(b.reference || "").trim().toUpperCase();
  const provider = ["bkash", "nagad", "rocket"].includes(b.provider) ? b.provider : null;
  const amount = parseInt(b.amount, 10);
  const type = ["delivery", "full"].includes(b.amount_type) ? b.amount_type : null;
  if (!/^AHY-[A-Z0-9]{6}$/.test(ref) || !provider || !(amount > 0) || !type)
    return Response.json({ success: false, error: "bad input" }, { status: 400 });
  const trxid = b.trxid ? String(b.trxid).trim().toUpperCase().slice(0, 30) : null;
  const sender = b.sender_phone ? String(b.sender_phone).replace(/\D/g, "").slice(0, 15) : null;
  const cur = await (await fetch(`${SB}/rest/v1/payment_claims?reference=eq.${ref}&select=id,amount,status&limit=1`, { headers: H })).json().catch(() => []);
  if (cur.length) {
    if (cur[0].amount !== amount)
      return Response.json({ success: false, error: "amount mismatch" }, { status: 409 });
    if (cur[0].status !== "pending")
      return Response.json({ success: true, status: cur[0].status });
    const r = await fetch(`${SB}/rest/v1/payment_claims?reference=eq.${ref}`, {
      method: "PATCH", headers: { ...H, Prefer: "return=minimal" },
      body: JSON.stringify({ provider, trxid, sender_phone: sender }) });
    return Response.json({ success: r.ok, status: "pending" }, { status: r.ok ? 200 : 500 });
  }
  const r = await fetch(`${SB}/rest/v1/payment_claims`, {
    method: "POST", headers: { ...H, Prefer: "return=minimal" },
    body: JSON.stringify({ reference: ref, provider, amount, amount_type: type, trxid, sender_phone: sender, status: "pending" }) });
  return Response.json({ success: r.ok, status: "pending" }, { status: r.ok ? 200 : 500 });
}
