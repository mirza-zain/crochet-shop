import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop-catalog";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop handcrafted kufis",
  description:
    "Our signature breathable crochet kufi, stitched by hand in ivory cream, charcoal black, olive sage, and warm sand.",
};

function CatalogFallback() {
  return (
    <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="animate-pulse">
          <div className="aspect-square rounded-[22px] bg-sand" />
          <div className="mt-4 h-4 w-2/3 rounded bg-sand" />
          <div className="mt-2 h-3 w-1/2 rounded bg-sand/70" />
        </div>
      ))}
    </div>
  );
}

export default function ShopPage(props: PageProps<"/shop">) {
  return (
    <div>
      <section className="border-b border-line bg-sand/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            The launch collection
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
            Handcrafted Kufis
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cocoa sm:text-base">
            Our signature breathable crochet cap, stitched by hand in a palette of
            everyday shades. Pick your favorite color.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Suspense fallback={<CatalogFallback />}>
          <ShopCatalog searchParams={props.searchParams} />
        </Suspense>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Coming soon
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-espresso sm:text-3xl">
            More shapes on the way
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cocoa">
            Same comfortable, hand-crocheted fit—available in classic neutrals and fresh
            seasonal tones. New shapes like beanies and bucket hats are coming soon.
          </p>
        </div>
      </section>
    </div>
  );
}
