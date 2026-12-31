// Auto-delete unverified accounts pending for 7+ days (Ahyan's rule,
// 2026-12-31). Cloudflare Pages has no cron here, so this runs lazily on
// admin data load, login and registration. Idempotent; never throws.
//
// Guards: verified users, admin accounts and users with any order are
// never deleted. Related auth rows (verification codes, sessions,
// notifications) go with the account.
import { db } from "./_db.js";

export const UNVERIFIED_TTL_DAYS = 7;
const ADMIN_EMAILS = ["ahyanarfinofficial@gmail.com", "ahyancreationsltd@gmail.com"];

export async function purgeExpiredUnverified(env) {
  const result = { deleted: 0, keptWithOrders: 0 };
  try {
    const cutoff = Date.now() - UNVERIFIED_TTL_DAYS * 864e5;
    const users = await db(env,
      "/ahymart_users?verified=eq.false&select=id,email,whatsapp,phone,verified,created_at&limit=500")
      .catch(() => []);
    const expired = (users || []).filter(u => {
      if (!u || u.verified) return false;
      if (ADMIN_EMAILS.includes(String(u.email || "").toLowerCase())) return false;
      const t = new Date(u.created_at).getTime();
      return Number.isFinite(t) && t <= cutoff;
    });
    if (!expired.length) return result;

    // Order guard: match like the user dashboard does (user_id / email /
    // mobile / "account: <identifier>" note).
    const orders = await db(env,
      "/orders?select=user_id,user_email,mobile,note&limit=5000").catch(() => []);
    const hasOrder = u => {
      const ident = [u.email, u.whatsapp, u.phone].filter(Boolean).map(String);
      return (orders || []).some(o =>
        String(o.user_id || "") === String(u.id) ||
        (u.email && String(o.user_email || "").toLowerCase() === String(u.email).toLowerCase()) ||
        ident.some(x => o.mobile === x || String(o.note || "").includes("account: " + x)));
    };

    for (const u of expired) {
      if (hasOrder(u)) { result.keptWithOrders++; continue; }
      for (const ident of [u.email, u.whatsapp].filter(Boolean))
        await db(env, "/verification_codes?identifier=eq." + encodeURIComponent(ident),
          { method: "DELETE" }).catch(() => {});
      await db(env, "/ahymart_sessions?user_id=eq." + encodeURIComponent(u.id),
        { method: "DELETE" }).catch(() => {});
      await db(env, "/notifications?user_id=eq." + encodeURIComponent(u.id),
        { method: "DELETE" }).catch(() => {});
      const gone = await db(env, "/ahymart_users?id=eq." + encodeURIComponent(u.id),
        { method: "DELETE" }).catch(() => null);
      if (gone) result.deleted++;
    }
  } catch { /* purge must never break login/register/admin */ }
  return result;
}
