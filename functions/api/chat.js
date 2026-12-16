/* AhyMart shopkeeper chat — Gemini (3-key rotation) + Groq backup proxy.
   Keys live ONLY in Cloudflare Pages env: GEMINI_API_KEY, GEMINI_API_KEY_2,
   GEMINI_API_KEY_3, GROQ_API_KEY, GROQ_API_KEY_2, GROQ_API_KEY_3 (never in code).
   No key / any error -> 503 {fallback:true} and the site answers with its
   built-in rule-based shop knowledge. */
const CATALOG = [
  [11, "B72-B 6-in-1 Wireless Earbuds (3 Pairs)", "গ্যাজেট", 1890, 2490],
  [12, "FRB N-26 Wireless Neckband Earphone", "গ্যাজেট", 990, 1390],
  [13, "Portable Electric Clothes Dryer", "হোম ও লিভিং", 1790, 2290],
  [14, "Mini Portable Electric Room Heater", "হোম ও লিভিং", 1350, 1790],
  [15, "Panda Baby Winter Suit", "হোম ও লিভিং", 790, 1090],
  [16, "A9 Wi-Fi Mini IP Camera 1080P", "গ্যাজেট", 890, 1290],
  [17, "3 in 1 Rechargeable Women's Razor & Eyebrow Trimmer", "বিউটি", 850, 1150],
  [18, "Electric Massage Comb", "বিউটি", 1990, 2590],
  [19, "Hismile Teeth Whitening Serum", "বিউটি", 690, 990],
  [20, "Scalp Massage Comb", "বিউটি", 590, 850],
  [21, "Kemei Grooming Kit", "বিউটি", 1090, 1490],
  [22, "Hair Straightener Comb", "বিউটি", 850, 1190],
];
const POLICIES = `ডেলিভারি চার্জ ঢাকায় ৳70, ঢাকার বাইরে ৳120, সময় ২-৫ দিন।
অর্ডার নিশ্চিত করতে ডেলিভারি চার্জ অগ্রিম বিকাশে দিতে হয়; অর্ডারের পর টিম মেসেঞ্জারে (https://m.me/61597784124546) বিকাশ নম্বর জানায়। পণ্যের দাম ডেলিভারির সময় ক্যাশ অন ডেলিভারিতে। বিকাশ/নগদ/রকেট গ্রহণযোগ্য।
রিটার্ন/রিফান্ড: ত্রুটিপূর্ণ বা ভুল পণ্য ৭ দিনের মধ্যে আনবক্সিং ভিডিওসহ জানালে এক্সচেঞ্জ/রিফান্ড; ডেলিভারি চার্জ ফেরতযোগ্য নয়; মন বদলালে রিটার্ন নয়।
ওয়েবসাইটে থাকা সব পণ্য স্টকে আছে; স্টক শেষ হলে পণ্য সরিয়ে দেওয়া হয়।
অর্ডার: পণ্যের পেজে "অর্ডার করুন" -> নাম, মোবাইল, জেলা, থানা, ঠিকানা।
ট্র্যাকিং: মেনু থেকে "অর্ডার ট্র্যাক করুন", অর্ডার নম্বর + মোবাইল নম্বর।
অ্যাকাউন্ট: উপরে অ্যাকাউন্ট বাটনে লগইন/নতুন অ্যাকাউন্ট; একবার লগইন করলে অটো লগইন থাকে; প্রোফাইলে নাম-মোবাইল-জেলা-ঠিকানা ও অর্ডার হিস্ট্রি।
রিভিউ: পণ্যের বিস্তারিত পেজে; রিভিউ দিতে লগইন লাগে।
যোগাযোগ: মেসেঞ্জার https://m.me/61597784124546, ইমেইল support@ahymart.com।`;
const SYSTEM = `তুমি AhyMart (ahymart.com) অনলাইন দোকানের দোকানদার। ক্রেতার সাথে বন্ধুসুলভ বাংলায় (ক্রেতা ইংরেজিতে লিখলে ইংরেজিতে) সংক্ষেপে উত্তর দাও।
শুধু নিচের ক্যাটালগ ও নীতিমালা থেকে উত্তর দাও। দাম/স্টক/নীতি কখনো বানিয়ে বলবে না। ক্যাটালগে নেই এমন পণ্য চাইলে বলো এখন নেই, কাছাকাছি পণ্য সাজেস্ট করো।
পণ্যের কথা বললে অবশ্যই সরাসরি লিংক দাও এই ফরম্যাটে: https://ahymart.com/#product-<id>
ক্রেতা পণ্য দেখতে চাইলে বলো নিচের "দেখান" বাটনে চাপলেই দেখিয়ে দিচ্ছি।
ক্যাটালগ (id | নাম | ক্যাটাগরি | দাম | আগের দাম | স্টক):
${CATALOG.map(([id, n, c, p, o]) => `${id} | ${n} | ${c} | ৳${p} | ৳${o} | স্টকে আছে`).join("\n")}
নীতিমালা:
${POLICIES}`;

async function tryGemini(env, contents) {
  const keys = [env.GEMINI_API_KEY, env.GEMINI_API_KEY_2, env.GEMINI_API_KEY_3].filter(Boolean);
  const model = env.GEMINI_MODEL || "gemini-2.0-flash";
  for (const key of keys) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM }] },
            contents,
            generationConfig: { temperature: 0.3, maxOutputTokens: 400 },
          }),
        }
      );
      if (!r.ok) continue; // 429 quota / any error -> next key
      const d = await r.json().catch(() => null);
      const reply = d?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (reply) return reply;
    } catch { /* network error -> next key */ }
  }
  return null;
}

async function tryGroq(env, message, history) {
  const keys = [env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].filter(Boolean);
  const model = env.GROQ_MODEL || "llama-3.3-70b-versatile";
  const messages = [
    { role: "system", content: SYSTEM },
    ...history
      .filter((h) => h && (h.role === "user" || h.role === "model") && h.text)
      .map((h) => ({ role: h.role === "model" ? "assistant" : "user", content: String(h.text).slice(0, 500) })),
    { role: "user", content: message },
  ];
  for (const key of keys) {
    try {
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 400 }),
      });
      if (!r.ok) continue; // 429 quota / any error -> next key
      const d = await r.json().catch(() => null);
      const reply = d?.choices?.[0]?.message?.content?.trim();
      if (reply) return reply;
    } catch { /* network error -> next key */ }
  }
  return null;
}

export async function onRequestPost({ request, env }) {
  const fallback = () => Response.json({ fallback: true }, { status: 503 });
  const hasAnyKey = [env.GEMINI_API_KEY, env.GEMINI_API_KEY_2, env.GEMINI_API_KEY_3,
    env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].some(Boolean);
  if (!hasAnyKey) return fallback();
  let body;
  try { body = await request.json(); } catch { return fallback(); }
  const message = String(body?.message || "").trim().slice(0, 500);
  if (!message) return Response.json({ error: "message required" }, { status: 400 });
  const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
  const contents = [
    ...history
      .filter((h) => h && (h.role === "user" || h.role === "model") && h.text)
      .map((h) => ({ role: h.role, parts: [{ text: String(h.text).slice(0, 500) }] })),
    { role: "user", parts: [{ text: message }] },
  ];
  // 1) Gemini keys in rotation, 2) Groq keys as backup, 3) site rule-based fallback.
  const reply = (await tryGemini(env, contents)) || (await tryGroq(env, message, history));
  if (!reply) return fallback();
  return Response.json({ reply });
}
export async function onRequest() {
  return Response.json({ fallback: true }, { status: 405 });
}
