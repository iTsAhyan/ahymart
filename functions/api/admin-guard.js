// GET /api/admin-guard — verifies caller is the AhyMart admin.
// Only from ahyan.ahymart.com (Origin/Referer) with a valid Supabase JWT
// whose email is allowlisted. Admin data itself is protected by Supabase
// RLS; this is a second gate the admin page can check before loading data.
import { db, hasD1 } from "./_db.js";
const SB = "https://fungoqxjvmcpfqokqgaa.supabase.co"; // legacy Supabase Auth fallback
const ADMIN_EMAILS = ["ahyanarfinofficial@gmail.com", "ahyancreationsltd@gmail.com"];
function hostOf(value) {
  try { return value ? new URL(value).hostname : ""; } catch { return ""; }
}
export async function onRequestGet({ request, env }) {
  const originHost = hostOf(request.headers.get("Origin"));
  const refererHost = hostOf(request.headers.get("Referer") || request.headers.get("Referrer"));
  const pageHost = new URL(request.url).hostname;
  if (pageHost !== "ahyan.ahymart.com" ||
      (originHost && originHost !== "ahyan.ahymart.com") ||
      (refererHost && refererHost !== "ahyan.ahymart.com")) {
    return Response.json({ success: false, error: "forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) {
    return Response.json({ success: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  // D1 path: custom-auth session token (ahymart_sessions) for an admin email.
  if (hasD1(env)) {
    try {
      const token = auth.slice(7).trim();
      const sess = await db(env, "/ahymart_sessions?token=eq." + encodeURIComponent(token) + "&limit=1");
      if (sess && sess[0] && new Date(sess[0].expires_at) > new Date()) {
        const users = await db(env, "/ahymart_users?id=eq." + encodeURIComponent(sess[0].user_id) + "&limit=1");
        const email = users && users[0] && (users[0].email || "").toLowerCase();
        if (email && ADMIN_EMAILS.includes(email))
          return Response.json({ success: true, email }, { headers: { "Cache-Control": "no-store" } });
        if (email)
          return Response.json({ success: false, error: "forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
      }
    } catch { /* fall through to Supabase JWT check */ }
  }
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    return Response.json({ success: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const r = await fetch(`${SB}/auth/v1/user`, {
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: auth },
  });
  if (!r.ok) return Response.json({ success: false, error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const user = await r.json().catch(() => ({}));
  if (!ADMIN_EMAILS.includes((user.email || "").toLowerCase())) {
    return Response.json({ success: false, error: "forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json({ success: true, email: user.email }, { headers: { "Cache-Control": "no-store" } });
}
