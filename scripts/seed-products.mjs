// Seeds the products table with the four launch-collection kufis.
// Usage: DATABASE_URL="postgresql://..." node scripts/seed-products.mjs
import { neon } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("Set DATABASE_URL first.");
  process.exit(1);
}

const sql = neon(DATABASE_URL);

const products = [
  {
    slug: "handcrafted-cream-kufi",
    name: "Handcrafted Cream Kufi",
    shade_id: "ivory-cream",
    price: 1800,
    compare_at_price: null,
    tag: "BESTSELLER",
    tagline: "Our classic breathable everyday prayer cap",
    description:
      "The cap that started it all. Crocheted by hand in a soft ivory cotton with an airy open stitch that stays comfortable through long days, prayers, and everything in between. A ribbed hem keeps the fit snug without ever feeling tight.",
    details: [
      "Hand-crocheted in small batches",
      "Lightweight, breathable organic cotton",
      "Airy open weave for all-day comfort",
      "Ribbed hem for a secure, gentle fit",
      "S/M fits 56–58 cm · L/XL fits 59–61 cm",
    ],
    care: "Hand wash cold with mild soap. Reshape and lay flat to dry. Do not bleach or tumble dry.",
    rating: 4.9,
    review_count: 86,
    image: "/caps/handcrafted-cream-kufi.svg",
    featured: true,
  },
  {
    slug: "midnight-black-kufi",
    name: "Midnight Black Kufi",
    shade_id: "midnight-black",
    price: 1900,
    compare_at_price: null,
    tag: "NEW",
    tagline: "Sleek, versatile, and hand-stitched for comfort",
    description:
      "A quiet classic in deep charcoal black. Hand-stitched with the same breathable cotton yarn and relaxed open weave, it pairs effortlessly with everything and holds its shape wear after wear.",
    details: [
      "Hand-crocheted in small batches",
      "Soft, breathable organic cotton",
      "Deep charcoal shade that goes with everything",
      "Comfortable ribbed band that stays in place",
      "S/M fits 56–58 cm · L/XL fits 59–61 cm",
    ],
    care: "Hand wash cold with mild soap. Reshape and lay flat in the shade to dry.",
    rating: 4.8,
    review_count: 42,
    image: "/caps/midnight-black-kufi.svg",
    featured: true,
  },
  {
    slug: "olive-sage-kufi",
    name: "Olive Sage Kufi",
    shade_id: "olive-sage",
    price: 2200,
    compare_at_price: null,
    tag: "LIMITED BATCH",
    tagline: "Soft earthy tone with an airy open weave",
    description:
      "A muted, earthy green dyed in a small seasonal run. The cotton–linen yarn gives it a wonderfully light handfeel and a slightly textured weave that gets softer with every wear.",
    details: [
      "Limited seasonal batch",
      "Breathable cotton–linen blend",
      "Airy open stitch for warm days",
      "Earthy sage shade with subtle variation",
      "S/M fits 56–58 cm · L/XL fits 59–61 cm",
    ],
    care: "Hand wash cool. Reshape and dry flat away from direct sunlight.",
    rating: 5.0,
    review_count: 29,
    image: "/caps/olive-sage-kufi.svg",
    featured: true,
  },
  {
    slug: "warm-sand-kufi",
    name: "Warm Sand Kufi",
    shade_id: "warm-sand",
    price: 1850,
    compare_at_price: null,
    tag: null,
    tagline: "Neutral, lightweight, and easy to pair",
    description:
      "A warm, sun-washed neutral made for everyday wear. Light as air and gently stretchy, the Warm Sand Kufi slips on easily and complements both crisp whites and deep earth tones.",
    details: [
      "Hand-crocheted in small batches",
      "Lightweight organic cotton yarn",
      "Soft sand-beige neutral",
      "Snug, comfortable ribbed finish",
      "S/M fits 56–58 cm · L/XL fits 59–61 cm",
    ],
    care: "Hand wash cold with mild soap. Reshape and lay flat to dry.",
    rating: 4.9,
    review_count: 51,
    image: "/caps/warm-sand-kufi.svg",
    featured: true,
  },
];

for (const p of products) {
  await sql`
    INSERT INTO products (slug, name, shade_id, price, compare_at_price, tag, tagline, description, details, care, rating, review_count, image, featured)
    VALUES (
      ${p.slug},
      ${p.name},
      ${p.shade_id},
      ${p.price},
      ${p.compare_at_price},
      ${p.tag},
      ${p.tagline},
      ${p.description},
      ${p.details},
      ${p.care},
      ${p.rating},
      ${p.review_count},
      ${p.image},
      ${p.featured}
    )
    ON CONFLICT (slug) DO NOTHING
  `;
}
console.log("Products seeded.");
