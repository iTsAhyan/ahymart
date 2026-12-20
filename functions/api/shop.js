// /api/shop — public/customer endpoints backed by D1 (via _db.js).
// Replaces all direct browser->Supabase REST calls from app.js/index.html:
// payment claim insert, is_banned, reviews, page_views, own orders, profile.
import { db, isBanned } from "./_db.js";
const J = (o, s = 200) => Response.json(o, { status: s, headers: { "Cache-Control": "no-store" } });
const str = (v, n) => String(v == null ? "" : v).trim().slice(0, n);

async function sessionUser(env, request) {
  const t = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!t) return null;
  const s = await db(env, "/ahymart_sessions?token=eq." + encodeURIComponent(t) + "&limit=1").catch(() => []);
  if (!s || !s[0] || new Date(s[0].expires_at) < new Date()) return null;
  const u = await db(env, "/ahymart_users?id=eq." + encodeURIComponent(s[0].user_id) + "&limit=1").catch(() => []);
  return (u && u[0]) || null;
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const action = url.searchParams.get("action") || "";
  try {
    if (request.method === "GET" && action === "reviews") {
      const pid = parseInt(url.searchParams.get("product_id"), 10);
      if (!Number.isInteger(pid)) return J({ success: false, reviews: [] }, 400);
      const reviews = await db(env, "/reviews?select=id,name,rating,comment,created_at&product_id=eq." + pid + "&order=created_at.desc&limit=50");
      return J({ success: true, reviews: reviews || [] });
    }
    if (request.method === "GET" && action === "my-orders") {
      const u = await sessionUser(env, request);
      if (!u) return J({ success: false, orders: [] }, 401);
      const ident = [u.email, u.whatsapp, u.phone].filter(Boolean);
      const all = await db(env, "/orders?select=*&order=created_at.desc&limit=500").catch(() => []);
      const orders = (all || []).filter(o =>
        o.user_id === u.id || (u.email && o.user_email === u.email) ||
        ident.some(x => x && (o.mobile === x || (o.note || "").includes("account: " + x))));
      return J({ success: true, orders });
    }
    if (request.method !== "POST") return J({ success: false }, 405);
    const b = await request.json().catch(() => ({}));

    if (action === "claim") {
      // Checkout creates the pending claim; epay later adds provider/TrxID
      // via /api/payment-claim. Idempotent on reference.
      const ref = str(b.reference, 20).toUpperCase();
      const amount = parseInt(b.amount, 10);
      if (!/^AHY-[A-Z0-9]{6}$/.test(ref) || !Number.isInteger(amount) || amount <= 0)
        return J({ success: false, error: "bad input" }, 400);
      const cur = await db(env, "/payment_claims?reference=eq." + ref + "&select=id,status&limit=1").catch(() => []);
      if (cur && cur[0]) return J({ success: true, status: cur[0].status, existing: true });
      await db(env, "/payment_claims", { method: "POST", body: JSON.stringify({
        reference: ref,
        order_number: str(b.order_number, 60),
        customer_name: str(b.customer_name, 120),
        mobile: str(b.mobile, 20).replace(/[^\d+]/g, ""),
        whatsapp: str(b.whatsapp, 20).replace(/[^\d+]/g, "") || null,
        provider: ["bkash", "nagad", "rocket"].includes(b.provider) ? b.provider : "bkash",
        amount,
        amount_type: ["delivery", "full"].includes(b.amount_type) ? b.amount_type : "delivery",
        trxid: null, sender_phone: null, status: "pending",
      }) });
      return J({ success: true, status: "pending" });
    }
    if (action === "is-banned") {
      const banned = await isBanned(env, b.mobile, b.email);
      return J({ success: true, banned: banned === true }); // fail open like before
    }
    if (action === "page-view") {
      const visitor = str(b.visitor_id, 80), session = str(b.session_id, 80);
      if (!visitor || !session) return J({ success: false }, 400);
      await db(env, "/page_views", { method: "POST", body: JSON.stringify({
        visitor_id: visitor, session_id: session,
        page: str(b.page, 300), referrer: str(b.referrer, 300),
      }) });
      return J({ success: true });
    }
    if (action === "review") {
      const u = await sessionUser(env, request);
      if (!u) return J({ success: false, message: "রিভিউ দিতে আগে লগইন করুন" }, 401);
      const pid = parseInt(b.product_id, 10);
      const rating = parseInt(b.rating, 10);
      const name = str(b.name || u.name, 60);
      const comment = str(b.comment, 600);
      if (!Number.isInteger(pid) || !(rating >= 1 && rating <= 5) || name.length < 2 || comment.length < 3)
        return J({ success: false, message: "সব ঘর সঠিকভাবে পূরণ করুন" }, 400);
      const rows = await db(env, "/reviews", { method: "POST", body: JSON.stringify({ product_id: pid, name, rating, comment }) });
      return J({ success: true, review: rows && rows[0] });
    }
    if (action === "stock-notify") {
      // Real back-in-stock request: stored in support_messages so it shows
      // in the admin panel under Support & Notify (no new table needed).
      const pid = parseInt(b.product_id, 10);
      const pname = str(b.product_name, 160);
      const contact = str(b.contact, 120);
      const digits = contact.replace(/\D/g, "");
      const okPhone = /^(880)?01[3-9]\d{8}$/.test(digits);
      const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      if (!Number.isInteger(pid) || pid <= 0 || !pname || (!okPhone && !okEmail))
        return J({ success: false, message: "সঠিক মোবাইল নম্বর বা ইমেইল দিন" }, 400);
      const message = "🔔 Stock notify request — product #" + pid + ": " + pname +
        " (https://ahymart.com/product.html?id=" + pid + "). Stock এলে " + contact + "-এ জানাতে হবে।";
      const prev = await db(env, "/support_messages?number=eq." + encodeURIComponent(contact) +
        "&order=created_at.desc&limit=20").catch(() => []);
      if ((prev || []).some(m => m.type === "Stock Notify" && m.message === message))
        return J({ success: true, existing: true });
      const u = await sessionUser(env, request).catch(() => null);
      await db(env, "/support_messages", { method: "POST", body: JSON.stringify({
        user_id: u ? u.id : null,
        name: str((u && u.name) || "Stock Notify", 120),
        number: contact,
        whatsapp: okPhone ? contact : "",
        type: "Stock Notify",
        message,
      }) });
      return J({ success: true });
    }
    if (action === "profile-save") {
      const u = await sessionUser(env, request);
      if (!u) return J({ success: false }, 401);
      const row = {
        name: str(b.name || u.name, 120), phone: str(b.phone, 20),
        district: str(b.district, 80), thana: str(b.thana, 80),
        address: str(b.address, 500), updated_at: new Date().toISOString(),
      };
      const r = await db(env, "/ahymart_users?id=eq." + encodeURIComponent(u.id),
        { method: "PATCH", body: JSON.stringify(row) });
      // Keep legacy profiles row in sync for admin customer list.
      await db(env, "/profiles?on_conflict=id", { method: "POST",
        headers: { Prefer: "resolution=merge-duplicates" },
        body: JSON.stringify({ id: u.id, name: row.name, phone: row.phone, address: row.address,
          district: row.district, thana: row.thana, updated_at: row.updated_at }) }).catch(() => {});
      const saved = r && r[0];
      return J({ success: true, user: saved ? { id: saved.id, name: saved.name, email: saved.email,
        whatsapp: saved.whatsapp, phone: saved.phone, district: saved.district,
        thana: saved.thana || "", address: saved.address, verified: saved.verified } : null });
    }
    return J({ success: false, message: "unknown action" }, 400);
  } catch (e) {
    return J({ success: false, message: e.message }, 500);
  }
}
