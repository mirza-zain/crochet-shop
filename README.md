# breezeweave

Handcrafted crochet kufi storefront built with Next.js 16, plus a studio page for uploading photos to Cloudinary and storing their secure URLs in Neon Postgres.

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in your Neon and Cloudinary credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The photo upload studio lives at [http://localhost:3000/studio](http://localhost:3000/studio) (linked from the footer).

## Neon + Cloudinary setup

1. **Neon:** Create a project at [neon.tech](https://neon.tech), copy the Postgres connection string, and set `DATABASE_URL` in `.env.local`.
2. **Schema:** Run `db/schema.sql` once in the Neon SQL Editor (or `psql "$DATABASE_URL" -f db/schema.sql`). The app also creates the `studio_photos` table automatically on first use.
3. **Cloudinary:** Create an account at [cloudinary.com](https://cloudinary.com), copy your Cloud Name, API Key, and API Secret from the dashboard, and set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` in `.env.local`. Optionally set `CLOUDINARY_FOLDER` (default `breezeweave/studio`).
4. Restart `npm run dev` so Next.js loads the new environment variables.

### Upload flow

- `components/studio-upload-form.tsx` submits a `FormData` file to the `uploadStudioPhoto` Server Action (`app/studio/actions.ts`).
- `lib/cloudinary.ts` signs the upload server-side with `CLOUDINARY_API_SECRET` and sends it to Cloudinary's `/image/upload` endpoint, returning `secure_url` and `public_id`.
- `lib/studio-photos.ts` inserts the Cloudinary URL and metadata into Neon's `studio_photos` table.
- `/studio` displays the saved photos from Neon via `next/image` (Cloudinary CDN allowed in `next.config.ts` `images.remotePatterns`).

### Promo codes
Promo codes are stored in the Neon `promo_codes` table and managed on the `/studio` page: add a code with its percent discount, or delete a code. The cart and checkout show a "Have a promo code?" input that validates against the stored codes and applies the discount before shipping is added. A code carried over from the cart arrives on checkout via `?code=...`. Deleting a promo code removes it from Neon only; the order's discount is computed at checkout time.

## Admin access
The `/studio` page is admin-only. Create the admin account with:

```bash
DATABASE_URL="postgresql://..." node scripts/create-admin.mjs
```

This creates the user with email `admin@breezeweave.com` and password `Breezeweave123` (role `admin`). Any other visitor (no session cookie, or a `client`-role user) is redirected to `/`.

To access `/studio`, the browser needs the session cookie `breezeweave-user` set to the admin user's id (httpOnly). A temporary signup page used to set this cookie during setup has been removed; set the cookie manually if needed.
- Deleting a photo removes it from both Cloudinary and Neon.

`.env.local` is gitignored. Never commit real credentials or prefix secret keys with `NEXT_PUBLIC_`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
