// Admin auth: custom-auth session token (ahymart_sessions in D1) whose
// ahymart_users email is allowlisted. Used by /api/admin and the
// GET /api/admin-guard check. No Supabase Auth anymore.
import { db } from "./_db.js";
export const ADMIN_EMAILS = ["ahyanarfinofficial@gmail.com", "ahyancreationsltd@gmail.com"];
const ADMIN_HOSTS = ["ahyan.ahymart.com", "ahymart.com", "www.ahymart.com"];
function hostOf(value) {
  try { return value ? new URL(value).hostname : ""; } catch { return ""; }
}
export async function requireAdmin(request, env) {
  const originHost = hostOf(request.headers.get("Origin"));
  const refererHost = hostOf(request.headers.get("Referer") || request.headers.get("Referrer"));
  if ((originHost && !ADMIN_HOSTS.includes(originHost)) ||
      (refererHost && !ADMIN_HOSTS.includes(refererHost)))
    return { ok: false, status: 403, error: "forbidden" };
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return { ok: false, status: 401, error: "unauthorized" };
  try {
    const token = auth.slice(7).trim();
    const sess = await db(env, "/ahymart_sessions?token=eq." + encodeURIComponent(token) + "&limit=1");
    if (!sess || !sess[0] || new Date(sess[0].expires_at) < new Date())
      return { ok: false, status: 401, error: "unauthorized" };
    const users = await db(env, "/ahymart_users?id=eq." + encodeURIComponent(sess[0].user_id) + "&limit=1");
    const email = users && users[0] && (users[0].email || "").toLowerCase();
    if (!email) return { ok: false, status: 401, error: "unauthorized" };
    if (!ADMIN_EMAILS.includes(email)) return { ok: false, status: 403, error: "forbidden" };
    return { ok: true, email, user: users[0] };
  } catch (e) {
    return { ok: false, status: 500, error: e.message };
  }
}
export async function onRequestGet({ request, env }) {
  const pageHost = new URL(request.url).hostname;
  if (pageHost !== "ahyan.ahymart.com" && !ADMIN_HOSTS.includes(pageHost))
    return Response.json({ success: false, error: "forbidden" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  const admin = await requireAdmin(request, env);
  if (!admin.ok)
    return Response.json({ success: false, error: admin.error }, { status: admin.status, headers: { "Cache-Control": "no-store" } });
  return Response.json({ success: true, email: admin.email }, { headers: { "Cache-Control": "no-store" } });
}
