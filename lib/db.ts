import { neon } from "@neondatabase/serverless";
import type { CloudinaryUploadResult } from "@/lib/cloudinary";

export type StudioPhoto = {
  id: string;
  publicId: string;
  secureUrl: string;
  title: string;
  caption: string;
  format: string | null;
  width: number | null;
  height: number | null;
  bytes: number | null;
  createdAt: string;
};

export type NewStudioPhoto = CloudinaryUploadResult & {
  title: string;
  caption: string;
};

export type PromoCode = {
  code: string;
  percentOff: number;
};

export type NewPromoCode = {
  code: string;
  percentOff: number;
};

let schemaReady: Promise<void> | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getSql() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new Error(
      "Neon is not configured. Add DATABASE_URL to .env.local (see .env.example)."
    );
  }
  return neon(connectionString);
}

/** Creates the required tables on first use so a fresh Neon database works out of the box. */
export async function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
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
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS studio_photos_created_at_idx
        ON studio_photos (created_at DESC)
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS promo_codes (
          code TEXT PRIMARY KEY,
          percent_off INTEGER NOT NULL CHECK (percent_off >= 0 AND percent_off <= 90)
        )
      `;
    })().catch((error: unknown) => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

function mapRow(row: Record<string, unknown>): StudioPhoto {
  return {
    id: String(row.id),
    publicId: String(row.public_id),
    secureUrl: String(row.secure_url),
    title: String(row.title ?? ""),
    caption: String(row.caption ?? ""),
    format: row.format == null ? null : String(row.format),
    width: row.width == null ? null : Number(row.width),
    height: row.height == null ? null : Number(row.height),
    bytes: row.bytes == null ? null : Number(row.bytes),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? ""),
  };
}

export async function listStudioPhotos(): Promise<StudioPhoto[]> {
  if (!isDatabaseConfigured()) return [];
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, public_id, secure_url, title, caption, format, width, height, bytes, created_at
    FROM studio_photos
    ORDER BY created_at DESC
    LIMIT 60
  `) as unknown as Record<string, unknown>[];
  return rows.map(mapRow);
}

export async function saveStudioPhoto(photo: NewStudioPhoto): Promise<StudioPhoto> {
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO studio_photos (public_id, secure_url, title, caption, format, width, height, bytes)
    VALUES (
      ${photo.publicId},
      ${photo.secureUrl},
      ${photo.title},
      ${photo.caption},
      ${photo.format},
      ${photo.width},
      ${photo.height},
      ${photo.bytes}
    )
    RETURNING id, public_id, secure_url, title, caption, format, width, height, bytes, created_at
  `) as unknown as Record<string, unknown>[];
  return mapRow(rows[0]);
}

export async function deleteStudioPhotoRecord(id: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM studio_photos WHERE id = ${id}::uuid`;
}

export async function listPromoCodes(): Promise<PromoCode[]> {
  if (!isDatabaseConfigured()) return [];
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT code, percent_off FROM promo_codes ORDER BY code
  `) as unknown as Record<string, unknown>[];
  return rows.map((row) => ({
    code: String(row.code),
    percentOff: Number(row.percent_off),
  }));
}

export async function savePromoCode(input: NewPromoCode): Promise<PromoCode> {
  if (!isDatabaseConfigured()) {
    throw new Error("Neon is not configured. Add DATABASE_URL to .env.local.");
  }
  const code = input.code.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{2,20}$/.test(code)) {
    throw new Error("Promo code must be 2–20 characters (letters, numbers, _ or -).");
  }
  if (!Number.isInteger(input.percentOff) || input.percentOff < 1 || input.percentOff > 90) {
    throw new Error("Percent off must be an integer between 1 and 90.");
  }

  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO promo_codes (code, percent_off)
    VALUES (${code}, ${input.percentOff})
    ON CONFLICT (code) DO UPDATE SET percent_off = EXCLUDED.percent_off
    RETURNING code, percent_off
  `) as unknown as Record<string, unknown>[];
  return { code: String(rows[0].code), percentOff: Number(rows[0].percent_off) };
}

export async function deletePromoCode(code: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM promo_codes WHERE code = ${code.trim().toUpperCase()}`;
}
