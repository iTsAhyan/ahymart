// AhyMart database adapter: Cloudflare D1 first, Supabase REST fallback.
//
// Backend selection (per request, from env):
//   1. env.DB                       — D1 binding (Pages: Settings > Functions
//                                     > D1 database bindings, variable name DB)
//   2. env.CF_ACCOUNT_ID + env.CF_D1_ID + env.CF_API_TOKEN
//                                   — D1 over the Cloudflare REST API
//   3. env.SUPABASE_SERVICE_ROLE_KEY (or opts.key)
//                                   — legacy Supabase PostgREST (fallback)
//
// Callers keep the old PostgREST-style paths, e.g.
//   db(env, "/orders?select=*&order=created_at.desc&limit=500")
//   db(env, "/ahymart_users?id=eq." + id, { method: "PATCH", body: JSON.stringify(row) })
// and always get back an array of row objects (return=representation),
// with booleans as true/false and JSON columns parsed — same as Supabase.
//
// Supported PostgREST subset (everything the current API code uses):
//   select=col,col | select=*        order=col.asc|col.desc
//   col=eq.value                     col=is.null
//   or=(col.eq.value,col.is.null)    limit=N
//   on_conflict=col (+ Prefer: resolution=merge-duplicates) for upserts
//   methods: GET, POST (object or array), PATCH, DELETE
// Table/column names are whitelisted below; all values are bound parameters.

const SB = "https://fungoqxjvmcpfqokqgaa.supabase.co";

// table -> { cols, bool, json, intId }
const TABLES = {
  ahymart_users: {
    cols: ["id", "name", "email", "whatsapp", "password_hash", "verified", "phone", "district", "thana", "address", "created_at", "updated_at"],
    bool: ["verified"],
  },
  verification_codes: {
    cols: ["id", "identifier", "channel", "purpose", "code", "resend_count", "used", "expires_at", "created_at"],
    bool: ["used"], intId: true,
  },
  ahymart_sessions: {
    cols: ["token", "user_id", "expires_at", "created_at"],
  },
  profiles: {
    cols: ["id", "name", "phone", "address", "district", "thana", "created_at", "updated_at"],
  },
  orders: {
    cols: ["id", "order_number", "customer", "mobile", "address", "district_id", "thana_id", "items", "total", "discount", "coupon", "status", "payment_method", "payment_reference", "user_id", "user_email", "note", "created_at", "updated_at"],
    json: ["items"], intId: true,
  },
  payment_claims: {
    cols: ["id", "reference", "order_number", "customer_name", "mobile", "whatsapp", "provider", "amount", "amount_type", "trxid", "sender_phone", "status", "matched_sms_id", "matched_at", "created_at", "updated_at"],
    intId: true,
  },
  sms_payments: {
    cols: ["id", "provider", "amount", "trxid", "reference", "sender_phone", "raw_sender", "raw_message", "status", "matched_claim_id", "created_at"],
    intId: true,
  },
  sms_log: {
    cols: ["id", "sender", "provider", "amount", "trxid", "reference", "status", "detail", "raw_message", "queue_pending", "created_at"],
    intId: true,
  },
  support_messages: {
    cols: ["id", "user_id", "name", "number", "whatsapp", "type", "message", "reply", "status", "created_at", "replied_at"],
    intId: true,
  },
  notifications: {
    cols: ["id", "user_id", "title", "body", "is_read", "created_at"],
    bool: ["is_read"], intId: true,
  },
  chat: {
    cols: ["id", "message", "reply", "via", "created_at"],
    intId: true,
  },
  reviews: {
    cols: ["id", "product_id", "name", "rating", "comment", "created_at"],
    intId: true,
  },
  coupons: {
    cols: ["id", "code", "amount", "active", "expires_at", "max_uses", "used_count", "created_at"],
    bool: ["active"], intId: true,
  },
  banned_users: {
    cols: ["id", "mobile", "email", "reason", "active", "created_at"],
    bool: ["active"], intId: true,
  },
  page_views: {
    cols: ["id", "visitor_id", "session_id", "page", "referrer", "created_at"],
    intId: true,
  },
  wa_auth: {
    cols: ["name", "data", "updated_at"],
  },
  partners: {
    cols: ["id", "user_id", "name", "email", "phone", "ref_code", "status", "why", "where_share", "profile_link", "pay_method", "pay_number", "whatsapp", "policy_accepted", "created_at", "updated_at"],
    intId: true,
  },
  commissions: {
    cols: ["id", "partner_id", "ref_code", "order_number", "product_name", "qty", "amount", "status", "created_at", "updated_at"],
    intId: true,
  },
  withdraws: {
    cols: ["id", "partner_id", "amount", "pay_method", "pay_number", "status", "created_at", "updated_at"],
    intId: true,
  },
  seller_interest: {
    cols: ["id", "name", "phone", "what_sell", "shop_name", "district", "status", "created_at"],
    intId: true,
  },
  aira_memory: {
    cols: ["id", "chat_id", "phone", "role", "message", "created_at"],
    intId: true,
  },
};

export async function ensureTables(env, sqls) {
  if (!hasD1(env)) return; // Supabase fallback: tables must pre-exist
  for (const sql of sqls) await runSql(env, sql, []);
}
export async function ensureSmsLogTable(env) {
  await ensureTables(env, [
    "CREATE TABLE IF NOT EXISTS sms_log (id INTEGER PRIMARY KEY AUTOINCREMENT, sender TEXT, provider TEXT, amount INTEGER, trxid TEXT, reference TEXT, status TEXT, detail TEXT, raw_message TEXT, queue_pending INTEGER, created_at TEXT)"
  ]);
}
export function hasD1(env) {
  return !!(env && (env.DB || (env.CF_ACCOUNT_ID && env.CF_D1_ID && env.CF_API_TOKEN)));
}
export function hasBackend(env, opts = {}) {
  return hasD1(env) || !!(env && (env.SUPABASE_SERVICE_ROLE_KEY || opts.key));
}

const nowIso = () => new Date().toISOString();

function meta(table) {
  const m = TABLES[table];
  if (!m) throw new Error("DB unknown table: " + table);
  return m;
}
function checkCol(table, col) {
  if (!meta(table).cols.includes(col)) throw new Error("DB unknown column: " + table + "." + col);
  return col;
}
// Value coming from a query string: "false"/"true" -> 0/1 for bool columns,
// numeric strings stay strings for TEXT columns (SQLite comparison of a TEXT
// column against a bound TEXT param is exact; INTEGER columns get numbers).
function filterValue(table, col, raw) {
  const m = meta(table);
  if ((m.bool || []).includes(col)) return raw === "true" || raw === "1" ? 1 : 0;
  if (/^-?\d+$/.test(raw) && (col === "id" || col.endsWith("_id") || ["amount", "total", "used_count", "max_uses", "resend_count", "rating", "product_id", "district_id", "thana_id", "discount"].includes(col)))
    return parseInt(raw, 10);
  return raw;
}
function writeValue(table, col, v) {
  const m = meta(table);
  if (v === undefined) return undefined;
  if (v === null) return null;
  if ((m.bool || []).includes(col)) return v ? 1 : 0;
  if ((m.json || []).includes(col)) return typeof v === "string" ? v : JSON.stringify(v);
  if (typeof v === "boolean") return v ? 1 : 0;
  if (typeof v === "object") return JSON.stringify(v);
  return v;
}
function readRow(table, row) {
  if (!row) return row;
  const m = meta(table);
  const out = { ...row };
  for (const c of m.bool || []) if (c in out && out[c] != null) out[c] = !!out[c];
  for (const c of m.json || []) {
    if (typeof out[c] === "string") { try { out[c] = JSON.parse(out[c]); } catch { /* keep raw */ } }
  }
  return out;
}

// ── SQL execution: D1 binding or D1 REST ────────────────────────────────────
async function runSql(env, sql, params = []) {
  if (env.DB) {
    const stmt = env.DB.prepare(sql);
    const bound = params.length ? stmt.bind(...params) : stmt;
    const res = await bound.all();
    return { rows: res.results || [], meta: res.meta || {} };
  }
  const r = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/d1/database/${env.CF_D1_ID}/query`,
    {
      method: "POST",
      headers: { Authorization: "Bearer " + env.CF_API_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify({ sql, params }),
    }
  );
  const d = await r.json().catch(() => null);
  const first = d && d.result && d.result[0];
  if (!r.ok || !d || d.success === false || !first || first.success === false) {
    const msg = (d && d.errors && d.errors[0] && d.errors[0].message) || ("D1 " + r.status);
    throw new Error("DB " + msg);
  }
  return { rows: first.results || [], meta: first.meta || {} };
}

// ── PostgREST path -> SQL ───────────────────────────────────────────────────
function parsePath(path) {
  const [rawTable, qs = ""] = String(path).replace(/^\//, "").split("?");
  const table = decodeURIComponent(rawTable);
  meta(table);
  const params = new URLSearchParams(qs);
  const filters = []; // {sql, values[]}
  let select = "*", order = "", limit = null, onConflict = null;
  for (const [key, value] of params.entries()) {
    if (key === "select") { select = value; continue; }
    if (key === "order") { order = value; continue; }
    if (key === "limit") { limit = Math.max(0, parseInt(value, 10) || 0); continue; }
    if (key === "on_conflict") { onConflict = value; continue; }
    if (key === "or") {
      const inner = value.replace(/^\(|\)$/g, "");
      const parts = inner.split(",").map((cond) => {
        const m = cond.match(/^([a-z_]+)\.(eq|is)\.(.*)$/);
        if (!m) throw new Error("DB unsupported or-condition: " + cond);
        checkCol(table, m[1]);
        if (m[2] === "is") return { sql: `"${m[1]}" IS NULL`, values: [] };
        return { sql: `"${m[1]}" = ?`, values: [filterValue(table, m[1], decodeURIComponent(m[3]))] };
      });
      filters.push({ sql: "(" + parts.map((p) => p.sql).join(" OR ") + ")", values: parts.flatMap((p) => p.values) });
      continue;
    }
    // col=eq.value | col=is.null
    checkCol(table, key);
    const m = value.match(/^(eq|is)\.(.*)$/s);
    if (!m) throw new Error("DB unsupported filter: " + key + "=" + value);
    if (m[1] === "is") {
      if (m[2] !== "null") throw new Error("DB unsupported is-filter: " + value);
      filters.push({ sql: `"${key}" IS NULL`, values: [] });
    } else {
      filters.push({ sql: `"${key}" = ?`, values: [filterValue(table, key, m[2])] });
    }
  }
  const where = filters.length ? " WHERE " + filters.map((f) => f.sql).join(" AND ") : "";
  const whereValues = filters.flatMap((f) => f.values);
  let cols = "*";
  if (select && select !== "*") {
    cols = select.split(",").map((c) => '"' + checkCol(table, c.trim()) + '"').join(", ");
  }
  let orderSql = "";
  if (order) {
    const [col, dir] = order.split(".");
    checkCol(table, col);
    orderSql = ` ORDER BY "${col}" ${dir === "desc" ? "DESC" : "ASC"}`;
  }
  return { table, cols, where, whereValues, orderSql, limit, onConflict };
}

async function d1Db(env, path, init = {}) {
  const method = (init.method || "GET").toUpperCase();
  const { table, cols, where, whereValues, orderSql, limit, onConflict } = parsePath(path);
  const m = meta(table);
  const prefer = (init.headers && (init.headers.Prefer || init.headers.prefer)) || "";
  const upsert = !!onConflict || /merge-duplicates/.test(prefer);

  if (method === "GET") {
    const sql = `SELECT ${cols} FROM "${table}"${where}${orderSql}` + (limit != null ? ` LIMIT ${limit}` : "");
    const { rows } = await runSql(env, sql, whereValues);
    return rows.map((r) => readRow(table, r));
  }

  if (method === "POST") {
    const body = typeof init.body === "string" ? JSON.parse(init.body || "{}") : (init.body || {});
    const input = Array.isArray(body) ? body : [body];
    const out = [];
    for (const raw of input) {
      const row = { ...raw };
      if (m.cols.includes("id") && row.id == null && !m.intId) row.id = crypto.randomUUID();
      if (m.cols.includes("created_at") && row.created_at == null) row.created_at = nowIso();
      if (m.cols.includes("updated_at") && row.updated_at == null && table === "ahymart_users") row.updated_at = nowIso();
      const keys = Object.keys(row).filter((k) => m.cols.includes(k) && row[k] !== undefined);
      if (!keys.length) throw new Error("DB empty insert: " + table);
      let sql = `INSERT INTO "${table}" (${keys.map((k) => '"' + k + '"').join(", ")}) VALUES (${keys.map(() => "?").join(", ")})`;
      if (upsert) {
        const conflict = onConflict || keys[0];
        checkCol(table, conflict);
        const updates = keys.filter((k) => k !== conflict);
        sql += updates.length
          ? ` ON CONFLICT("${conflict}") DO UPDATE SET ` + updates.map((k) => `"${k}" = excluded."${k}"`).join(", ")
          : ` ON CONFLICT("${conflict}") DO NOTHING`;
      }
      const { meta: sqlMeta } = await runSql(env, sql, keys.map((k) => writeValue(table, k, row[k])));
      // Read the stored row back (return=representation semantics).
      let back = null;
      if (row.id != null) back = await runSql(env, `SELECT * FROM "${table}" WHERE "id" = ? LIMIT 1`, [row.id]);
      else if (m.intId && sqlMeta && sqlMeta.last_row_id != null)
        back = await runSql(env, `SELECT * FROM "${table}" WHERE "id" = ? LIMIT 1`, [sqlMeta.last_row_id]);
      else if (table === "ahymart_sessions" && row.token != null)
        back = await runSql(env, `SELECT * FROM "${table}" WHERE "token" = ? LIMIT 1`, [row.token]);
      else if (upsert && onConflict && row[onConflict] != null)
        back = await runSql(env, `SELECT * FROM "${table}" WHERE "${onConflict}" = ? LIMIT 1`, [writeValue(table, onConflict, row[onConflict])]);
      out.push(readRow(table, (back && back.rows[0]) || row));
    }
    return out;
  }

  if (method === "PATCH") {
    const body = typeof init.body === "string" ? JSON.parse(init.body || "{}") : (init.body || {});
    const keys = Object.keys(body).filter((k) => m.cols.includes(k) && body[k] !== undefined);
    if (!keys.length) return [];
    const before = (await runSql(env, `SELECT * FROM "${table}"${where}`, whereValues)).rows;
    if (!before.length) return [];
    const sql = `UPDATE "${table}" SET ` + keys.map((k) => `"${k}" = ?`).join(", ") + where;
    await runSql(env, sql, [...keys.map((k) => writeValue(table, k, body[k])), ...whereValues]);
    // Read back by primary key: the PATCH filter itself may no longer match
    // after the update (e.g. coupon optimistic used_count=eq.<old>).
    const pk = m.cols.includes("id") ? "id" : m.cols.includes("token") ? "token" : null;
    if (!pk) return before.map((r) => readRow(table, { ...r, ...body }));
    const ids = before.map((r) => r[pk]);
    const after = (await runSql(
      env,
      `SELECT * FROM "${table}" WHERE "${pk}" IN (${ids.map(() => "?").join(", ")})`,
      ids
    )).rows;
    return after.map((r) => readRow(table, r));
  }

  if (method === "DELETE") {
    const before = (await runSql(env, `SELECT * FROM "${table}"${where}`, whereValues)).rows;
    await runSql(env, `DELETE FROM "${table}"${where}`, whereValues);
    return before.map((r) => readRow(table, r));
  }

  throw new Error("DB unsupported method: " + method);
}

// ── Public API ──────────────────────────────────────────────────────────────
// db(): rows array, throws on error (auth.js/support.js style).
export async function db(env, path, init = {}, opts = {}) {
  if (hasD1(env)) return d1Db(env, path, init);
  const k = env.SUPABASE_SERVICE_ROLE_KEY || opts.key;
  if (!k) throw new Error("DB not configured (no D1 binding, no SUPABASE_SERVICE_ROLE_KEY)");
  const r = await fetch(SB + "/rest/v1" + path, {
    ...init,
    headers: { apikey: k, Authorization: "Bearer " + k, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
  const d = await r.json().catch(() => null);
  if (!r.ok) throw new Error((d && d.message) || ("DB " + r.status));
  return d;
}

// dbResult(): { ok, status, data } — sms-webhook style, never throws.
export async function dbResult(env, path, init = {}, opts = {}) {
  try {
    const data = await db(env, path, init, opts);
    return { ok: true, status: 200, data };
  } catch (e) {
    return { ok: false, status: 500, data: null, error: e.message };
  }
}

// Ban check (was Supabase RPC is_banned). Returns true/false, or null when
// no backend is configured / the check failed (callers fail open, as before).
export async function isBanned(env, mobile, email, opts = {}) {
  const mob = String(mobile || "").replace(/\D/g, "");
  const mail = String(email || "").trim().toLowerCase();
  if (!mob && !mail) return false;
  try {
    if (hasD1(env)) {
      const conds = [], values = [];
      if (mob) { conds.push(`"mobile" = ?`); values.push(mob); }
      if (mail) { conds.push(`lower("email") = ?`); values.push(mail); }
      const { rows } = await runSql(
        env,
        `SELECT "id" FROM "banned_users" WHERE "active" = 1 AND (${conds.join(" OR ")}) LIMIT 1`,
        values
      );
      return rows.length > 0;
    }
    const k = env.SUPABASE_SERVICE_ROLE_KEY || opts.key;
    if (!k) return null;
    const r = await fetch(SB + "/rest/v1/rpc/is_banned", {
      method: "POST",
      headers: { apikey: k, Authorization: "Bearer " + k, "Content-Type": "application/json" },
      body: JSON.stringify({ p_mobile: mob, p_email: mail }),
    });
    if (!r.ok) return null;
    return (await r.json()) === true;
  } catch {
    return null;
  }
}
