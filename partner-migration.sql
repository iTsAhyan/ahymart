-- AhyMart Partner Program tables (D1 ahymart-shop).
-- Code also auto-creates these (CREATE TABLE IF NOT EXISTS) on first
-- /api/partner or admin data call, so running this manually is optional.
CREATE TABLE IF NOT EXISTS partners (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, name TEXT, email TEXT, phone TEXT, ref_code TEXT UNIQUE, status TEXT DEFAULT 'pending', why TEXT, where_share TEXT, profile_link TEXT, pay_method TEXT, pay_number TEXT, created_at TEXT, updated_at TEXT);
CREATE TABLE IF NOT EXISTS commissions (id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER, ref_code TEXT, order_number TEXT, product_name TEXT, qty INTEGER DEFAULT 1, amount INTEGER, status TEXT DEFAULT 'pending', created_at TEXT, updated_at TEXT);
CREATE TABLE IF NOT EXISTS withdraws (id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER, amount INTEGER, pay_method TEXT, pay_number TEXT, status TEXT DEFAULT 'pending', created_at TEXT, updated_at TEXT);
