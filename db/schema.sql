-- Run once in the Neon SQL Editor, or: psql "$DATABASE_URL" -f db/schema.sql
-- Stores the Cloudinary URL (and metadata) for every photo uploaded from /studio.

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
