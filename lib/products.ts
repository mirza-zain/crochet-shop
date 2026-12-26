export type ShadeId = "ivory-cream" | "midnight-black" | "olive-sage" | "warm-sand";

export type Product = {
  id: string;
  slug: string;
  name: string;
  shadeId: ShadeId;
  shadeName: string;
  shadeHex: string;
  tag?: string;
  tagline: string;
  price: number; // PKR rupees
  compareAtPrice?: number;
  yarn: string;
  sizes: string[];
  description: string;
  details: string[];
  care: string;
  rating: number;
  reviewCount: number;
  image: string;
  featured: boolean;
};

export const shades: {
  id: ShadeId | "all";
  label: string;
  hex: string;
  blurb: string;
}[] = [
  {
    id: "all",
    label: "All shades",
    hex: "#C05A3B",
    blurb: "Every color in our launch collection",
  },
  {
    id: "ivory-cream",
    label: "Ivory Cream",
    hex: "#F1E8D8",
    blurb: "Our classic breathable everyday prayer cap",
  },
  {
    id: "midnight-black",
    label: "Charcoal Black",
    hex: "#35363A",
    blurb: "Sleek, versatile, and hand-stitched for comfort",
  },
  {
    id: "olive-sage",
    label: "Sage Green",
    hex: "#7E8E72",
    blurb: "Soft earthy tone with an airy open weave",
  },
  {
    id: "warm-sand",
    label: "Sand Beige",
    hex: "#D9BE9C",
    blurb: "Neutral, lightweight, and easy to pair",
  },
];

export const products: Product[] = [
  {
    id: "kufi-01",
    slug: "handcrafted-cream-kufi",
    name: "Handcrafted Cream Kufi",
    shadeId: "ivory-cream",
    shadeName: "Ivory Cream",
    shadeHex: "#F1E8D8",
    tag: "BESTSELLER",
    tagline: "Our classic breathable everyday prayer cap",
    price: 1800,
    yarn: "100% breathable organic cotton",
    sizes: ["S/M", "L/XL"],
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
    reviewCount: 86,
    image: "/caps/handcrafted-cream-kufi.svg",
    featured: true,
  },
  {
    id: "kufi-02",
    slug: "midnight-black-kufi",
    name: "Midnight Black Kufi",
    shadeId: "midnight-black",
    shadeName: "Charcoal Black",
    shadeHex: "#35363A",
    tag: "NEW",
    tagline: "Sleek, versatile, and hand-stitched for comfort",
    price: 1900,
    yarn: "100% breathable organic cotton",
    sizes: ["S/M", "L/XL"],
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
    reviewCount: 42,
    image: "/caps/midnight-black-kufi.svg",
    featured: true,
  },
  {
    id: "kufi-03",
    slug: "olive-sage-kufi",
    name: "Olive Sage Kufi",
    shadeId: "olive-sage",
    shadeName: "Sage Green",
    shadeHex: "#7E8E72",
    tag: "LIMITED BATCH",
    tagline: "Soft earthy tone with an airy open weave",
    price: 2200,
    yarn: "Cotton–linen blend",
    sizes: ["S/M", "L/XL"],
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
    reviewCount: 29,
    image: "/caps/olive-sage-kufi.svg",
    featured: true,
  },
  {
    id: "kufi-04",
    slug: "warm-sand-kufi",
    name: "Warm Sand Kufi",
    shadeId: "warm-sand",
    shadeName: "Sand Beige",
    shadeHex: "#D9BE9C",
    tagline: "Neutral, lightweight, and easy to pair",
    price: 1850,
    yarn: "100% breathable organic cotton",
    sizes: ["S/M", "L/XL"],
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
    reviewCount: 51,
    image: "/caps/warm-sand-kufi.svg",
    featured: true,
  },
];

export const STANDARD_SHIPPING = 250; // Rs. 250
export function formatPrice(rupees: number): string {
  return `Rs. ${new Intl.NumberFormat("en-PK").format(rupees)}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products.filter((p) => p.id !== product.id).slice(0, limit);
}
