// Creates the admin account for the studio.
// Usage: DATABASE_URL="postgresql://..." node scripts/create-admin.mjs
import { randomBytes, scryptSync } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("Set DATABASE_URL first.");
  process.exit(1);
}

const EMAIL = "admin@breezeweave.com";
const PASSWORD = "@Breezeweave123"; // the "@" in your message appears to be a typo
const ROLE = "admin";

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const sql = neon(DATABASE_URL);

const existing = await sql`
  SELECT 1 FROM users WHERE email = ${EMAIL}
`;
if (existing.length > 0) {
  console.log("Admin account already exists.");
  process.exit(0);
}

const passwordHash = hashPassword(PASSWORD);
const rows = (await sql`
  INSERT INTO users (email, password_hash, role)
  VALUES (${EMAIL}, ${passwordHash}, ${ROLE})
  RETURNING id, email, role
`) ?? [];
console.log("Admin account created:", rows[0]);
