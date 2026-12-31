// /api/admin — admin panel data + mutations, D1 via _db.js.
// Auth: custom-auth session token (POST /api/auth?action=login) whose
// ahymart_users email is allowlisted. Replaces direct Supabase REST + RLS.
import { db, ensureSmsLogTable } from "./_db.js";
import { requireAdmin } from "./admin-guard.js";
import { ensurePartnerTables, syncCommissionForOrder } from "./partner.js";
import { purgeExpiredUnverified } from "./purge.js";
import { ensureNewYearCoupon } from "./coupon.js";
const J = (o, s = 200) => Response.json(o, { status: s, headers: { "Cache-Control": "no-store" } });
const str = (v, n) => String(v == null ? "" : v).trim().slice(0, n);
const intId = v => { const n = parseInt(v, 10); return Number.isInteger(n) && n > 0 ? n : null; };
const safe = p => p.catch(() => []);

export async function onRequest({ request, env }) {
  const admin = await requireAdmin(request, env);
  if (!admin.ok) return J({ success: false, error: admin.error }, admin.status);
  const url = new URL(request.url);
  try {
    if (request.method === "GET" && (url.searchParams.get("action") || "data") === "data") {
      await ensurePartnerTables(env).catch(()=>{}); await ensureSmsLogTable(env).catch(()=>{}); await ensureNewYearCoupon(env).catch(()=>{});
      const purged = await purgeExpiredUnverified(env);
      const [orders, payment_claims, sms_payments, page_views, profiles, banned_users,
        coupons, support_messages, verification_codes, ahymart_users, notifications] = await Promise.all([
        safe(db(env, "/orders?select=*&order=id.desc&limit=1000")),
        safe(db(env, "/payment_claims?select=*&order=created_at.desc&limit=500")),
        safe(db(env, "/sms_payments?select=*&order=created_at.desc&limit=200")),
        safe(db(env, "/page_views?select=visitor_id,session_id,page,referrer,created_at&order=created_at.desc&limit=10000")),
        safe(db(env, "/profiles?select=*&limit=1000")),
        safe(db(env, "/banned_users?select=*&order=created_at.desc")),
        safe(db(env, "/coupons?select=*&order=created_at.desc")),
        safe(db(env, "/support_messages?select=*&order=created_at.desc&limit=200")),
        safe(db(env, "/verification_codes?select=*&order=created_at.desc&limit=50")),
        safe(db(env, "/ahymart_users?select=id,name,email,whatsapp,verified,phone,district,thana,address,created_at&order=created_at.desc&limit=500")),
        safe(db(env, "/notifications?select=*&order=created_at.desc&limit=100")),
      ]);
      const sms_log = await safe(db(env, "/sms_log?select=*&order=created_at.desc&limit=300"));
      const [partners, commissions, withdraws, seller_interest] = await Promise.all([
        safe(db(env, "/partners?select=*&order=created_at.desc&limit=500")),
        safe(db(env, "/commissions?select=*&order=created_at.desc&limit=500")),
        safe(db(env, "/withdraws?select=*&order=created_at.desc&limit=500")),
        safe(db(env, "/seller_interest?select=*&order=created_at.desc&limit=500")),
      ]);
      return J({ success: true, email: admin.email, purged_unverified: purged, orders, payment_claims, sms_payments,
        page_views, profiles, banned_users, coupons, support_messages,
        verification_codes, ahymart_users, notifications, sms_log, partners, commissions, withdraws, seller_interest });
    }
    if (request.method === "GET" && url.searchParams.get("action") === "connections") {
      const probe = async (name, number, target) => {
        try {
          const r = await fetch(target, { signal: AbortSignal.timeout(8000) });
          const t = await r.text();
          let state = "offline", detail = "HTTP " + r.status;
          if (r.ok) {
            try { const j = JSON.parse(t); state = j.status === "open" ? "online" : (j.status || "online"); detail = "WhatsApp: " + (j.status || "open"); }
            catch { state = /Connected/i.test(t) ? "online" : /Pairing Code/i.test(t) ? "pairing" : /QR/i.test(t) ? "pairing" : "online"; detail = state === "online" ? "WhatsApp connected" : "Pairing code/QR lagbe"; }
          } else if (/offline/i.test(t)) detail = "App stopped/offline";
          return { name, number, state, detail, http: r.status };
        } catch (e) { return { name, number, state: "offline", detail: "Pouchano jayni: " + e.message, http: 0 }; }
      };
      const [shop, verify, smsRows] = await Promise.all([
        probe("WhatsApp Shop Bot", "+8801865185165", "https://ahymart-shop-bot-1d9e.qubblix.app/"),
        probe("WhatsApp Verify Bot", "+8801923297792", "https://ahymart-verify-bot-7fef.qubblix.app/"),
        safe(db(env, "/sms_payments?select=provider,amount,status,created_at&order=created_at.desc&limit=1")),
      ]);
      const last = smsRows && smsRows[0] ? smsRows[0] : null;
      return J({ success: true, checked_at: new Date().toISOString(), bots: [shop, verify],
        sms_forwarder: last
          ? { state: "received", last_sms_at: last.created_at, provider: last.provider, amount: last.amount, status: last.status }
          : { state: "none", detail: "Ekhono kono SMS webhook asheni" } });
    }
    if (request.method !== "POST") return J({ success: false }, 405);
    const b = await request.json().catch(() => ({}));
    const id = intId(b.id);
    switch (b.action) {
      case "coupon-create": {
        const code = str(b.code, 40).toUpperCase();
        const amount = parseInt(b.amount, 10);
        if (!code || ![50, 99, 100].includes(amount)) return J({ success: false, message: "coupon code/amount ভুল" }, 400);
        await db(env, "/coupons", { method: "POST", body: JSON.stringify({
          code, amount, active: true,
          expires_at: b.expires_at || null,
          max_uses: b.max_uses ? parseInt(b.max_uses, 10) : null }) });
        return J({ success: true });
      }
      case "coupon-set":
        if (!id) return J({ success: false }, 400);
        await db(env, "/coupons?id=eq." + id, { method: "PATCH", body: JSON.stringify({ active: !!b.active }) });
        return J({ success: true });
      case "claim-set": {
        if (!id || !["pending", "matched", "approved", "rejected", "cancelled"].includes(b.status))
          return J({ success: false }, 400);
        await db(env, "/payment_claims?id=eq." + id, { method: "PATCH",
          body: JSON.stringify({ status: b.status, updated_at: new Date().toISOString() }) });
        return J({ success: true });
      }
      case "order-status": {
        const status = str(b.status, 40);
        if (!id || !status) return J({ success: false }, 400);
        const ord = await safe(db(env, "/orders?id=eq." + id + "&select=order_number&limit=1"));
        await db(env, "/orders?id=eq." + id, { method: "PATCH",
          body: JSON.stringify({ status, updated_at: new Date().toISOString() }) });
        if (ord && ord[0]) await syncCommissionForOrder(env, ord[0].order_number, status);
        return J({ success: true });
      }
      case "order-delete": {
        if (!id) return J({ success: false }, 400);
        const rows = await safe(db(env, "/orders?id=eq." + id + "&select=payment_reference&limit=1"));
        const ref = rows && rows[0] && rows[0].payment_reference;
        if (ref) await safe(db(env, "/payment_claims?reference=eq." + encodeURIComponent(ref), { method: "DELETE" }));
        await db(env, "/orders?id=eq." + id, { method: "DELETE" });
        return J({ success: true });
      }
      case "ban": {
        const mobile = str(b.mobile, 20).replace(/\D/g, "") || null;
        const email = str(b.email, 120).toLowerCase() || null;
        if (!mobile && !email) return J({ success: false, message: "mobile/email দিন" }, 400);
        const conflict = mobile ? "mobile" : "email";
        await db(env, "/banned_users?on_conflict=" + conflict, { method: "POST",
          headers: { Prefer: "resolution=merge-duplicates" },
          body: JSON.stringify({ mobile, email, reason: str(b.reason, 200) || "admin ban", active: true }) });
        return J({ success: true });
      }
      case "unban":
        if (!id) return J({ success: false }, 400);
        await db(env, "/banned_users?id=eq." + id, { method: "PATCH", body: JSON.stringify({ active: false }) });
        return J({ success: true });
      case "support-reply":
        if (!id) return J({ success: false }, 400);
        await db(env, "/support_messages?id=eq." + id, { method: "PATCH", body: JSON.stringify({
          reply: str(b.reply, 2000), status: "replied", replied_at: new Date().toISOString() }) });
        return J({ success: true });
      case "support-delete":
        if (!id) return J({ success: false }, 400);
        await db(env, "/support_messages?id=eq." + id, { method: "DELETE" });
        return J({ success: true });
      case "notify": {
        const title = str(b.title, 200);
        if (!title) return J({ success: false }, 400);
        await db(env, "/notifications", { method: "POST",
          body: JSON.stringify({ user_id: null, title, body: str(b.body, 1000) }) });
        return J({ success: true });
      }
      case "partner-set": {
        await ensurePartnerTables(env);
        if (!id || !["approved", "rejected", "pending"].includes(b.status)) return J({ success: false }, 400);
        const patch = { status: b.status, updated_at: new Date().toISOString() };
        if (b.status === "approved") patch.ref_code = "AHY" + (1000 + id);
        await db(env, "/partners?id=eq." + id, { method: "PATCH", body: JSON.stringify(patch) });
        return J({ success: true, ref_code: patch.ref_code || null });
      }
      case "withdraw-set": {
        await ensurePartnerTables(env);
        if (!id || !["approved", "paid", "rejected", "pending"].includes(b.status)) return J({ success: false }, 400);
        await db(env, "/withdraws?id=eq." + id, { method: "PATCH",
          body: JSON.stringify({ status: b.status, updated_at: new Date().toISOString() }) });
        return J({ success: true });
      }
      case "commission-set": {
        await ensurePartnerTables(env);
        if (!id || !["pending", "confirmed", "cancelled"].includes(b.status)) return J({ success: false }, 400);
        await db(env, "/commissions?id=eq." + id, { method: "PATCH",
          body: JSON.stringify({ status: b.status, updated_at: new Date().toISOString() }) });
        return J({ success: true });
      }
      default:
        return J({ success: false, message: "unknown action" }, 400);
    }
  } catch (e) {
    return J({ success: false, message: e.message }, 500);
  }
}
