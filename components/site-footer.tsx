import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { YarnMark } from "@/components/icons";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All kufis" },
      { href: "/shop?shade=ivory-cream", label: "Ivory Cream" },
      { href: "/shop?shade=midnight-black", label: "Charcoal Black" },
      { href: "/shop?shade=olive-sage", label: "Sage Green" },
      { href: "/shop?shade=warm-sand", label: "Sand Beige" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/about#craft", label: "How it's made" },
      { href: "/about#faq", label: "Care & FAQ" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/cart", label: "Your bag" },
      { href: "/checkout", label: "Checkout" },
      { href: "/about#shipping", label: "Shipping & returns" },
      { href: "/studio", label: "Photo studio" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-cream">
              <YarnMark className="h-8 w-8 text-[#F2C79C]" />
              <span className="font-display text-2xl font-semibold tracking-tight">
                breeze<span className="text-[#F2C79C] italic">weave</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              Handcrafted kufis crocheted slowly, with breathable natural yarns and a whole lot of warmth.
              Every stitch is finished by hand in our little studio.
            </p>
            <div className="mt-7">
              <p className="font-display text-lg font-medium">Notes from the studio</p>
              <p className="mt-1 mb-3 text-xs text-cream/60">
                First looks at new batches, yarn stories, and 10% off your first order.
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2C79C]">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/75 hover:text-cream transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 breezeweave. Crafted stitch by stitch.</p>
          <p>Organic yarns &middot; Small-batch made &middot; Plastic-free packaging</p>
        </div>
      </div>
    </footer>
  );
}
