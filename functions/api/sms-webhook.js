// AhyMart SMS payment webhook.
// Phone SMS-forwarder app POSTs here with header: x-webhook-secret: <SMS_WEBHOOK_SECRET>
// Body JSON: {sender, message, received_at?}  (also accepts {from, text/body})
// Parses bKash/Nagad/Rocket transaction SMS, stores in sms_payments (D1/Supabase),
// matches payment_claims by amount + (reference or TrxID), marks claim matched.
// Requires Cloudflare secret SMS_WEBHOOK_SECRET + D1 binding DB (or CF_* /
// SUPABASE_SERVICE_ROLE_KEY fallback), server only.
import { dbResult as sb, hasBackend, ensureSmsLogTable } from "./_db.js";

export function parseSms(sender, message) {
  const msg = String(message || "");
  const from = String(sender || "");
  // Never accept OTP / PIN / verification messages.
  if (/\b(otp|pin|verification code|one[- ]time|password|কোড)\b/i.test(msg) && !/trx/i.test(msg)) return null;
  if (/do not share|কাউকে জানাবেন না/i.test(msg)) return null;
  const hay = (from + " " + msg).toLowerCase();
  let provider = null;
  if (/bkash|বিকাশ/.test(hay)) provider = "bkash";
  else if (/nagad|নগদ/.test(hay)) provider = "nagad";
  else if (/rocket|রকেট|dbbl|dutch/.test(hay)) provider = "rocket";
  if (!provider) return null;
  // Must look like a received-money transaction.
  if (!/(received|credited|deposit|send money|payment received|জমা|পেয়েছেন|গ্রহণ)/i.test(msg)) return null;
  const amt = msg.match(/(?:tk\.?|bdt|টাকা|amount[:\s]*)\s*[:\-]?\s*([0-9][0-9,]*\.?[0-9]*)/i)
    || msg.match(/([0-9][0-9,]*\.?[0-9]*)\s*(?:tk|bdt|টাকা)/i);
  const amount = amt ? Math.round(parseFloat(amt[1].replace(/,/g, ""))) : null;
  const trx = msg.match(/(?:trx(?:id)?|txn(?:id)?|transaction id|ট্রানজেকশন)[:\s#]*([A-Z0-9]{6,20})/i);
  const ref = msg.match(/AHY-[A-Z0-9]{6}/i);
  const phone = msg.match(/(?:from|sender|প্রেরক)[:\s]*\+?88?(01[3-9]\d{8})/i) || msg.match(/\b(01[3-9]\d{8})\b/);
  if (!amount) return null;
  return {
    provider,
    amount,
    trxid: trx ? trx[1].toUpperCase() : null,
    reference: ref ? ref[0].toUpperCase() : null,
    sender_phone: phone ? phone[1] : null,
    raw_sender: from.slice(0, 60),
    raw_message: msg.slice(0, 500),
  };
}


async function logSms(env, row) {
  try {
    await ensureSmsLogTable(env);
    await sb(env, "/sms_log", { method: "POST", body: JSON.stringify(row) });
  } catch (e) { /* logging must never break payment matching */ }
}
const isSensitive = msg => /\b(otp|pin|verification code|one[- ]time|password|কোড)\b|do not share|কাউকে জানাবেন না/i.test(String(msg || ""));

export async function onRequestPost({ request, env }) {
  if (!env.SMS_WEBHOOK_SECRET || !hasBackend(env))
    return Response.json({ success: false, error: "webhook not configured" }, { status: 503 });
  if (request.headers.get("x-webhook-secret") !== env.SMS_WEBHOOK_SECRET)
    return Response.json({ success: false, error: "unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const sender = String(body.sender || body.from || "").slice(0, 60);
  const message = String(body.message || body.text || body.body || "");
  const queuePending = Number.isInteger(body.queue_pending) ? body.queue_pending : null;
  const parsed = parseSms(sender, message);
  if (!parsed) {
    const test = /test connection/i.test(message);
    await logSms(env, { sender, provider: null, amount: null, trxid: null, reference: null,
      status: test ? "test" : "ignored",
      detail: test ? "App test connection" : (isSensitive(message) ? "OTP/PIN type SMS, save kora hoyni" : "Payment SMS hisebe parse hoyni"),
      raw_message: isSensitive(message) ? null : message.slice(0, 500), queue_pending: queuePending });
    return Response.json({ success: true, ignored: true, test });
  }
  // Dedupe by trxid.
  if (parsed.trxid) {
    const dup = await sb(env, `/sms_payments?trxid=eq.${encodeURIComponent(parsed.trxid)}&select=id`);
    if (dup.ok && dup.data && dup.data.length) {
      await logSms(env, { sender, provider: parsed.provider, amount: parsed.amount, trxid: parsed.trxid,
        reference: parsed.reference, status: "duplicate", detail: "Agei save kora chilo",
        raw_message: parsed.raw_message, queue_pending: queuePending });
      return Response.json({ success: true, duplicate: true });
    }
  }
  const ins = await sb(env, "/sms_payments", { method: "POST", body: JSON.stringify({ ...parsed, status: "unmatched" }) });
  if (!ins.ok) return Response.json({ success: false, error: "store failed" }, { status: 500 });
  const smsId = ins.data && ins.data[0] && ins.data[0].id;
  // Match pending claim: amount equal AND (reference matches OR trxid matches).
  let claim = null;
  const conds = [];
  if (parsed.reference) conds.push(`reference.eq.${parsed.reference}`);
  if (parsed.trxid) conds.push(`trxid.eq.${parsed.trxid}`);
  if (conds.length) {
    const q = `/payment_claims?status=eq.pending&amount=eq.${parsed.amount}&provider=eq.${parsed.provider}&or=(${conds.join(",")})&select=id,reference,whatsapp,sender_phone,amount&limit=1`;
    const found = await sb(env, q);
    if (found.ok && found.data && found.data.length) claim = found.data[0];
  }
  if (claim) {
    await sb(env, `/payment_claims?id=eq.${claim.id}`, { method: "PATCH", body: JSON.stringify({ status: "matched", matched_sms_id: smsId, matched_at: new Date().toISOString() }) });
    if (smsId) await sb(env, `/sms_payments?id=eq.${smsId}`, { method: "PATCH", body: JSON.stringify({ status: "matched", matched_claim_id: claim.id }) });
    try{await fetch("https://ahymart-whatsapp-bot.onrender.com/receipt",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({whatsapp:claim.whatsapp||claim.sender_phone,reference:claim.reference,amount:claim.amount,verified:true})})}catch(e){}
    await logSms(env, { sender, provider: parsed.provider, amount: parsed.amount, trxid: parsed.trxid,
      reference: claim.reference, status: "matched", detail: "Claim match hoyeche",
      raw_message: parsed.raw_message, queue_pending: queuePending });
    return Response.json({ success: true, matched: true, reference: claim.reference });
  }
  await logSms(env, { sender, provider: parsed.provider, amount: parsed.amount, trxid: parsed.trxid,
    reference: parsed.reference, status: "unmatched", detail: "Pending claim er sathe match hoyni",
    raw_message: parsed.raw_message, queue_pending: queuePending });
  return Response.json({ success: true, matched: false });
}
