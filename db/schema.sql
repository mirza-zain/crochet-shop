-- Run once in the Neon SQL Editor, or: psql "$DATABASE_URL" -f db/schema.sql
-- Stores the Cloudinary URL (and metadata) for every photo uploaded from /admin.

CREATE TABLE IF NOT EXISTS studio_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id TEXT NOT NULL UNIQUE,
  secure_url TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  format TEXT,
  width INTEGER,
  height INTEGER,
  bytes INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS studio_photos_created_at_idx
  ON studio_photos (created_at DESC);

CREATE TABLE IF NOT EXISTS promo_codes (
  code TEXT PRIMARY KEY,
  percent_off INTEGER NOT NULL CHECK (percent_off >= 0 AND percent_off <= 90)
);

-- Admin accounts for the admin panel. role is 'admin' for access, otherwise 'client'.
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Products (kept in sync with the storefront catalog).
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  shade_id TEXT NOT NULL,
  price INTEGER NOT NULL,
  compare_at_price INTEGER,
  tag TEXT,
  tagline TEXT,
  description TEXT,
  details TEXT[],
  care TEXT,
  rating REAL,
  review_count INTEGER,
  image TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Orders from the demo checkout.
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  address_line TEXT,
  city_line TEXT,
  gift_note TEXT,
  lines JSONB NOT NULL,
  subtotal INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  promo_code TEXT,
  shipping INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Site settings (currently just the standard shipping cost).
CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  shipping_cost INTEGER NOT NULL DEFAULT 250
);
