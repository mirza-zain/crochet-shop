import { setDefaultResultOrder } from "node:dns";
import { neon, neonConfig } from "@neondatabase/serverless";
import type { CloudinaryUploadResult } from "@/lib/cloudinary";

// Prefer IPv4 when connecting to Neon so networks without IPv6 don't stall.
setDefaultResultOrder("ipv4first");

const MAX_FETCH_RETRIES = 2;

neonConfig.fetchFunction = async (
  input: Parameters<typeof fetch>[0],
  init?: Parameters<typeof fetch>[1]
) => {
  let lastError: unknown;
  for (let attempt = 0; attempt <= MAX_FETCH_RETRIES; attempt++) {
    try {
      return await fetch(input, init);
    } catch (error) {
      lastError = error;
      if (attempt < MAX_FETCH_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
  }
  throw lastError;
};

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

export type AppUser = {
  id: string;
  email: string;
  password_hash?: string;
  role: "client" | "admin";
  createdAt: string;
};

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  shadeId: string;
  price: number;
  compareAtPrice: number | null;
  tag: string | null;
  tagline: string;
  description: string;
  details: string[];
  care: string;
  rating: number;
  reviewCount: number;
  image: string;
  featured: boolean;
  createdAt: string;
};

export type NewProduct = {
  slug: string;
  name: string;
  shadeId: string;
  price: number;
  compareAtPrice?: number | null;
  tag?: string | null;
  tagline: string;
  description: string;
  details?: string[];
  care: string;
  rating: number;
  reviewCount: number;
  image: string;
  featured?: boolean;
};

export type OrderRow = {
  id: string;
  orderNumber: string;
  email: string;
  fullName: string;
  addressLine: string | null;
  cityLine: string | null;
  giftNote: string | null;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
  createdAt: string;
};

export type OrderLine = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  shadeName: string;
  size: string;
  quantity: number;
  unitPrice: number;
};

export type OrderConfirmation = {
  orderNumber: string;
  email: string;
  fullName: string;
  addressLine: string[];
  cityLine: string[];
  giftNote: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
};

export type SettingsRow = {
  shippingCost: number;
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
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `;
      await sql`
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
        )
      `;
      await sql`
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
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS settings (
          id INTEGER PRIMARY KEY DEFAULT 1,
          shipping_cost INTEGER NOT NULL DEFAULT 250
        )
      `;
    })().catch((error: unknown) => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

function mapUserRow(row: Record<string, unknown>): AppUser {
  return {
    id: String(row.id),
    email: String(row.email),
    ...(row.password_hash != null
      ? { password_hash: String(row.password_hash) }
      : {}),
    role: String(row.role) as "client" | "admin",
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? ""),
  };
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function mapProductRow(row: Record<string, unknown>): ProductRow {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    shadeId: String(row.shade_id),
    price: Number(row.price),
    compareAtPrice: row.compare_at_price == null ? null : Number(row.compare_at_price),
    tag: row.tag == null ? null : String(row.tag),
    tagline: String(row.tagline ?? ""),
    description: String(row.description ?? ""),
    details: Array.isArray(row.details) ? (row.details as unknown[]).map((d) => String(d)) : [],
    care: String(row.care ?? ""),
    rating: Number(row.rating ?? 0),
    reviewCount: Number(row.review_count ?? 0),
    image: String(row.image ?? ""),
    featured: Boolean(row.featured ?? false),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? ""),
  };
}

export async function listUsers(): Promise<AppUser[]> {
  if (!isDatabaseConfigured()) return [];
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, email, role, created_at FROM users
  `) as unknown as Record<string, unknown>[];
  return rows.map(mapUserRow);
}

export async function getUserByEmail(email: string): Promise<AppUser | null> {
  if (!isDatabaseConfigured()) return null;
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, email, role, password_hash, created_at FROM users WHERE email = ${email.trim().toLowerCase()}
  `) as unknown as Record<string, unknown>[];
  if (rows.length === 0) return null;
  return mapUserRow(rows[0]);
}

export async function getUserById(id: string): Promise<AppUser | null> {
  if (!isDatabaseConfigured()) return null;
  if (!UUID_REGEX.test(id)) return null;
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, email, role, created_at FROM users WHERE id = ${id}::uuid
  `) as unknown as Record<string, unknown>[];
  if (rows.length === 0) return null;
  return mapUserRow(rows[0]);
}

export async function createUser(input: {
  email: string;
  passwordHash: string;
  role: "client" | "admin";
}): Promise<AppUser> {
  if (!isDatabaseConfigured()) {
    throw new Error("Neon is not configured. Add DATABASE_URL to .env.local.");
  }
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO users (email, password_hash, role)
    VALUES (${input.email.trim().toLowerCase()}, ${input.passwordHash}, ${input.role})
    RETURNING id, email, role, created_at
  `) as unknown as Record<string, unknown>[];
  return mapUserRow(rows[0]);
}

// ----- Products -----

export async function listProducts(): Promise<ProductRow[]> {
  if (!isDatabaseConfigured()) return [];
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, slug, name, shade_id, price, compare_at_price, tag, tagline, description,
           details, care, rating, review_count, image, featured, created_at
    FROM products
    ORDER BY slug
  `) as unknown as Record<string, unknown>[];
  return rows.map(mapProductRow);
}

export async function getProductBySlugFromDb(slug: string): Promise<ProductRow | null> {
  if (!isDatabaseConfigured()) return null;
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, slug, name, shade_id, price, compare_at_price, tag, tagline, description,
           details, care, rating, review_count, image, featured, created_at
    FROM products WHERE slug = ${slug}
  `) as unknown as Record<string, unknown>[];
  if (rows.length === 0) return null;
  return mapProductRow(rows[0]);
}



export async function saveProduct(input: NewProduct): Promise<ProductRow> {
  if (!isDatabaseConfigured()) {
    throw new Error("Neon is not configured. Add DATABASE_URL to .env.local.");
  }
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO products (
      slug, name, shade_id, price, compare_at_price, tag, tagline,
      description, details, care, rating, review_count, image, featured
    )
    VALUES (
      ${input.slug},
      ${input.name},
      ${input.shadeId},
      ${input.price},
      ${input.compareAtPrice ?? null},
      ${input.tag ?? null},
      ${input.tagline},
      ${input.description},
      ${input.details ?? []},
      ${input.care},
      ${input.rating},
      ${input.reviewCount},
      ${input.image},
      ${input.featured ?? false}
    )
    ON CONFLICT (slug) DO UPDATE SET
      name = EXCLUDED.name,
      shade_id = EXCLUDED.shade_id,
      price = EXCLUDED.price,
      compare_at_price = EXCLUDED.compare_at_price,
      tag = EXCLUDED.tag,
      tagline = EXCLUDED.tagline,
      description = EXCLUDED.description,
      details = EXCLUDED.details,
      care = EXCLUDED.care,
      rating = EXCLUDED.rating,
      review_count = EXCLUDED.review_count,
      image = EXCLUDED.image,
      featured = EXCLUDED.featured
    RETURNING id, slug, name, shade_id, price, compare_at_price, tag, tagline, description,
              details, care, rating, review_count, image, featured, created_at
  `) as unknown as Record<string, unknown>[];
  return mapProductRow(rows[0]);
}

export async function deleteProduct(id: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM products WHERE id = ${id}::uuid`;
}

// ----- Orders -----

export async function listOrders(): Promise<OrderRow[]> {
  if (!isDatabaseConfigured()) return [];
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, order_number, email, full_name, address_line, city_line, gift_note,
           lines, subtotal, discount, promo_code, shipping, total, created_at
    FROM orders
    ORDER BY created_at DESC
    LIMIT 100
  `) as unknown as Record<string, unknown>[];
  return rows.map((row) => {
    const lines = (row.lines as unknown as Record<string, unknown>[]).map((line) => ({
      productId: String(line.productId),
      slug: String(line.slug),
      name: String(line.name),
      image: String(line.image),
      shadeName: String(line.shadeName),
      size: String(line.size),
      quantity: Number(line.quantity),
      unitPrice: Number(line.unitPrice),
    }));
    return {
      id: String(row.id),
      orderNumber: String(row.order_number),
      email: String(row.email),
      fullName: String(row.full_name),
      addressLine: row.address_line == null ? null : String(row.address_line),
      cityLine: row.city_line == null ? null : String(row.city_line),
      giftNote: row.gift_note == null ? null : String(row.gift_note),
      lines,
      subtotal: Number(row.subtotal),
      discount: Number(row.discount ?? 0),
      promoCode: row.promo_code == null ? null : String(row.promo_code),
      shipping: Number(row.shipping),
      total: Number(row.total),
      createdAt:
        row.created_at instanceof Date
          ? row.created_at.toISOString()
          : String(row.created_at ?? ""),
    };
  });
}

export async function deleteOrder(id: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM orders WHERE id = ${id}::uuid`;
}

export async function saveOrder(order: Omit<OrderRow, "id"> & { id?: string }): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`
    INSERT INTO orders (order_number, email, full_name, address_line, city_line, gift_note, lines, subtotal, discount, promo_code, shipping, total)
    VALUES (
      ${order.orderNumber},
      ${order.email},
      ${order.fullName},
      ${order.addressLine},
      ${order.cityLine},
      ${order.giftNote},
      ${JSON.stringify(order.lines)}::jsonb,
      ${order.subtotal},
      ${order.discount},
      ${order.promoCode},
      ${order.shipping},
      ${order.total}
    )
  `;
}

// ----- Settings -----

export async function getShippingCost(): Promise<number> {
  if (!isDatabaseConfigured()) return 250;
  await ensureSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT shipping_cost FROM settings WHERE id = 1
  `) as unknown as Record<string, unknown>[];
  return rows.length > 0 ? Number(rows[0].shipping_cost) : 250;
}

export async function setShippingCost(cost: number): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await ensureSchema();
  const sql = getSql();
  await sql`
    INSERT INTO settings (id, shipping_cost) VALUES (1, ${cost})
    ON CONFLICT (id) DO UPDATE SET shipping_cost = EXCLUDED.shipping_cost
  `;
}
export async function savePromoCode(input: NewPromoCode): Promise<PromoCode> {
  if (!isDatabaseConfigured()) {
    throw new Error("Neon is not configured. Add DATABASE_URL to .env.local.");
  }
  await ensureSchema();
  const sql = getSql();
  const code = input.code.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{2,20}$/.test(code)) {
    throw new Error("Promo code must be 2–20 characters (letters, numbers, _ or -).");
  }
  if (!Number.isInteger(input.percentOff) || input.percentOff < 1 || input.percentOff > 90) {
    throw new Error("Percent off must be an integer between 1 and 90.");
  }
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
