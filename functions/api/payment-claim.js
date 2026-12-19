// POST /api/payment-claim — epay only. Updates pending claim (provider/TrxID)
// created at checkout, or inserts if missing. Amount must match existing claim.
import { db, hasBackend } from "./_db.js";
const ALLOWED_HOSTS = ["epay.ahymart.com", "ahymart.com", "www.ahymart.com"];
function hostOf(v) { try { return v ? new URL(v).hostname : ""; } catch { return ""; } }
export async function onRequestPost({ request, env }) {
  const oh = hostOf(request.headers.get("Origin")), rh = hostOf(request.headers.get("Referer"));
  if (!ALLOWED_HOSTS.includes(oh) && !ALLOWED_HOSTS.includes(rh))
    return Response.json({ success: false, error: "forbidden" }, { status: 403 });
  if (!hasBackend(env))
    return Response.json({ success: false, error: "not configured" }, { status: 503 });
  let b; try { b = await request.json(); } catch { return Response.json({ success: false }, { status: 400 }); }
  const ref = String(b.reference || "").trim().toUpperCase();
  const provider = ["bkash", "nagad", "rocket"].includes(b.provider) ? b.provider : null;
  const amount = parseInt(b.amount, 10);
  const type = ["delivery", "full"].includes(b.amount_type) ? b.amount_type : null;
  const trxid = String(b.trxid || "").trim().toUpperCase();
  let sender = String(b.sender_phone || "").replace(/[\s-]/g, "");
  if (/^\+?8801/.test(sender)) sender = "0" + sender.replace(/^\+?880/, "");
  const fields = { reference: /^AHY-[A-Z0-9]{6}$/.test(ref), amount: Number.isInteger(amount) && amount > 0,
    amount_type: !!type, provider: !!provider, trxid: /^[A-Z0-9]{6,20}$/.test(trxid),
    sender_phone: /^01[3-9]\d{8}$/.test(sender) };
  const badField = Object.keys(fields).find(k => !fields[k]);
  if (badField)
    return Response.json({ success: false, error: "bad input", field: badField,
      message: "সব ঘর সঠিকভাবে পূরণ করুন (" + badField + ")" }, { status: 400 });
  const cur = await db(env, `/payment_claims?reference=eq.${ref}&select=id,amount,status&limit=1`).catch(() => []);
  if (cur.length) {
    if (cur[0].amount !== amount)
      return Response.json({ success: false, error: "amount mismatch" }, { status: 409 });
    if (cur[0].status !== "pending")
      return Response.json({ success: true, status: cur[0].status });
    let ok = true;
    try { await db(env, `/payment_claims?reference=eq.${ref}`, {
      method: "PATCH",
      body: JSON.stringify({ provider, trxid, sender_phone: sender, whatsapp: b.whatsapp||sender, created_at: new Date().toISOString() }) }); }
    catch { ok = false; }
    if(ok&&b.whatsapp){try{await fetch("https://ahymart-whatsapp-bot.onrender.com/receipt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({whatsapp:b.whatsapp,reference:ref,amount,verified:false})})}catch(e){}}
    return Response.json({ success: ok, status: "pending" }, { status: ok ? 200 : 500 });
  }
  let ok = true;
  try { await db(env, `/payment_claims`, {
    method: "POST",
    body: JSON.stringify({ reference: ref, provider, amount, amount_type: type, trxid, sender_phone: sender, whatsapp: b.whatsapp||sender, status: "pending" }) }); }
  catch { ok = false; }
  if(ok&&b.whatsapp){try{await fetch("https://ahymart-whatsapp-bot.onrender.com/receipt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({whatsapp:b.whatsapp,reference:ref,amount,verified:false})})}catch(e){}}
    return Response.json({ success: ok, status: "pending" }, { status: ok ? 200 : 500 });
}
