// POST /api/coupon — validate/redeem discount coupon (server only).
import { db, hasBackend } from "./_db.js";
// Anon never reads coupons table (RLS admin-only); codes not enumerable here
// beyond yes/no for a guessed code, rate-limited per IP.
const ALLOWED_HOSTS = ["ahymart.com", "www.ahymart.com"];
// New Year coupon (Ahyan, 2026-12-31): AhyMart27 = ৳99 off every order,
// valid only 2027-01-01 Asia/Dhaka. Seeded into coupons table on first
// use/admin load so admin can see/deactivate it; never re-seeded if a row
// already exists (admin deactivation sticks).
export const NEW_YEAR_COUPON = {
  code: "AHYMART27", amount: 99, active: true,
  expires_at: "2027-01-01T17:59:59.000Z", // 2027-01-01 23:59:59 +06
  max_uses: null,
};
export async function ensureNewYearCoupon(env) {
  const rows = await db(env,
    `/coupons?code=eq.${NEW_YEAR_COUPON.code}&select=id,code,amount,active,expires_at,max_uses,used_count&limit=1`
  ).catch(() => []);
  if (Array.isArray(rows) && rows[0]) return rows[0];
  await db(env, "/coupons", { method: "POST", body: JSON.stringify(NEW_YEAR_COUPON) }).catch(() => []);
  const again = await db(env,
    `/coupons?code=eq.${NEW_YEAR_COUPON.code}&select=id,code,amount,active,expires_at,max_uses,used_count&limit=1`
  ).catch(() => []);
  return Array.isArray(again) ? again[0] : null;
}
const RATE = new Map();
function hostOf(v) { try { return v ? new URL(v).hostname : ""; } catch { return ""; } }
function rateLimited(request) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const now = Date.now();
  const hits = (RATE.get(ip) || []).filter((t) => now - t < 60000);
  if (hits.length >= 20) { RATE.set(ip, hits); return true; }
  hits.push(now); RATE.set(ip, hits);
  if (RATE.size > 5000) RATE.clear();
  return false;
}
export async function onRequestPost({ request, env }) {
  const oh = hostOf(request.headers.get("Origin")), rh = hostOf(request.headers.get("Referer"));
  if (!ALLOWED_HOSTS.includes(oh) && !ALLOWED_HOSTS.includes(rh))
    return Response.json({ valid: false, error: "forbidden" }, { status: 403 });
  if (rateLimited(request))
    return Response.json({ valid: false, message: "একটু পরে আবার চেষ্টা করুন।" }, { status: 429 });
  if (!hasBackend(env))
    return Response.json({ valid: false, error: "not configured" }, { status: 503 });
  let b; try { b = await request.json(); } catch { return Response.json({ valid: false }, { status: 400 }); }
  const action = b.action === "redeem" ? "redeem" : "validate";
  const code = String(b.code || "").trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,32}$/.test(code))
    return Response.json({ valid: false, message: "কুপন কোডটি সঠিক নয়।" }, { status: 400 });
  let c = null;
  if (code === NEW_YEAR_COUPON.code) c = await ensureNewYearCoupon(env);
  if (!c) {
    const rows = await db(env,
      `/coupons?code=eq.${encodeURIComponent(code)}&select=id,code,amount,active,expires_at,max_uses,used_count&limit=1`
    ).catch(() => []);
    c = Array.isArray(rows) ? rows[0] : null;
  }
  const invalid = (message) => Response.json({ valid: false, message });
  if (!c || !c.active) return invalid("কুপনটি সঠিক নয় বা বন্ধ আছে।");
  if (code === NEW_YEAR_COUPON.code && new Date() < new Date("2026-12-31T18:00:00.000Z"))
    return invalid("কুপনটি ১ জানুয়ারি থেকে চালু হবে।");
  if (c.expires_at && new Date(c.expires_at) < new Date()) return invalid("কুপনটির মেয়াদ শেষ হয়ে গেছে।");
  if (c.max_uses != null && c.used_count >= c.max_uses) return invalid("কুপনটির ব্যবহারের সীমা শেষ।");
  if (action === "validate")
    return Response.json({ valid: true, code: c.code, amount: c.amount });
  // redeem: optimistic increment (only if used_count unchanged) to avoid race over-use
  const updated = await db(env, `/coupons?id=eq.${c.id}&used_count=eq.${c.used_count}`, {
    method: "PATCH", body: JSON.stringify({ used_count: c.used_count + 1 }) }).catch(() => []);
  if (!Array.isArray(updated) || !updated.length)
    return invalid("কুপনটি এখন ব্যবহার করা যাচ্ছে না, আবার চেষ্টা করুন।");
  return Response.json({ valid: true, redeemed: true, code: c.code, amount: c.amount });
}
