/* AhyMart Messenger Aira webhook — callback https://ahymart.com/api/messenger-webhook
   Cloudflare Pages secrets (never in code):
     FB_VERIFY_TOKEN, FB_APP_SECRET, FB_PAGE_ACCESS_TOKEN
   Reuses website shopkeeper handler (./chat.js) directly — same catalog,
   prices, policies, persona. Per-PSID fake IP so chat rate limit is
   per-customer, not shared across all Messenger users. */
import { onRequestPost as chatPost } from "./chat.js";

const GRAPH = "https://graph.facebook.com/v21.0/me/messages";
const HUMAN_RE = /মানুষ|human|agent|কাস্টমার কেয়ার|customer care|অভিযোগ|complaint|রিপোর্ট|report/i;

export function stripMarkers(text) {
  return String(text || "")
    .replace(/\[\[PRODUCT:(\d+)\]\]/g, "\n👉 https://ahymart.com/product?id=$1")
    .replace(/\[\[(OPEN|CART|CHECKOUT)(:\d+)?\]\]/g, "\n👉 অর্ডার: https://ahymart.com")
    .replace(/\[\[SEARCH:[^\]]*\]\]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 1900);
}

async function validSignature(request, rawBody, appSecret) {
  if (!appSecret) return false;
  const header = request.headers.get("x-hub-signature-256") || "";
  const expected = header.replace(/^sha256=/, "");
  if (!/^[0-9a-f]{64}$/i.test(expected)) return false;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(appSecret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  let diff = 0;
  for (let i = 0; i < 64; i++) diff |= hex.charCodeAt(i) ^ expected.toLowerCase().charCodeAt(i);
  return diff === 0;
}

async function sendText(env, psid, text) {
  if (!env.FB_PAGE_ACCESS_TOKEN) return false;
  const r = await fetch(`${GRAPH}?access_token=${encodeURIComponent(env.FB_PAGE_ACCESS_TOKEN)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: "RESPONSE",
      message: { text },
    }),
  });
  return r.ok;
}

async function shopkeeperReply(env, psid, message) {
  try {
    const req = new Request("https://ahymart.com/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "cf-connecting-ip": `messenger-${psid}`,
      },
      body: JSON.stringify({ message }),
    });
    const r = await chatPost({ request: req, env });
    const d = await r.json().catch(() => null);
    if (d?.reply) return stripMarkers(d.reply);
  } catch { /* fall through */ }
  return "আসসালামু আলাইকুম 😊 আমি আইরা, AhyMart-এর সেলসওম্যান। পণ্য দেখতে ও অর্ডার করতে: https://ahymart.com — ডেলিভারি ঢাকায় ৳70, বাইরে ৳120।";
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  if (mode === "subscribe" && env.FB_VERIFY_TOKEN && token === env.FB_VERIFY_TOKEN && challenge)
    return new Response(challenge, { status: 200 });
  return new Response("Forbidden", { status: 403 });
}

export async function onRequestPost({ request, env }) {
  const raw = await request.text();
  if (!(await validSignature(request, raw, env.FB_APP_SECRET)))
    return new Response("Bad signature", { status: 403 });
  let body;
  try { body = JSON.parse(raw); } catch { return new Response("OK", { status: 200 }); }
  if (body.object !== "page") return new Response("OK", { status: 200 });

  for (const entry of body.entry || []) {
    for (const event of entry.messaging || []) {
      const psid = event.sender?.id;
      const text = event.message?.text?.trim();
      if (!psid || !text || event.message?.is_echo) continue;
      const reply = HUMAN_RE.test(text)
        ? "ঠিক আছে 😊 আপনার বার্তাটা টিমের কাছে পৌঁছে দিচ্ছি, মানুষ এসে উত্তর দেবেন। ততক্ষণ পণ্য দেখতে: https://ahymart.com"
        : await shopkeeperReply(env, psid, text.slice(0, 500));
      await sendText(env, psid, reply);
    }
  }
  return new Response("EVENT_RECEIVED", { status: 200 });
}
