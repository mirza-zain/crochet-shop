import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ArrowRightIcon, CheckIcon, StarIcon, YarnMark } from "@/components/icons";
import { formatPrice, products, shades } from "@/lib/products";

const shadeCards = shades.filter((shade) => shade.id !== "all");
const reviewQuotes = [
  {
    quote:
      "The Cream Kufi is so light and breathable — I wear it every day and it still looks brand new.",
    name: "Ayesha M.",
    product: "Handcrafted Cream Kufi",
  },
  {
    quote:
      "You can feel the handwork in every stitch. The fit is snug without ever feeling tight.",
    name: "Bilal K.",
    product: "Midnight Black Kufi",
  },
  {
    quote:
      "Ordered the Olive Sage as a gift and came back for the Warm Sand the next week.",
    name: "Sana R.",
    product: "Olive Sage Kufi",
  },
];

export default function Home() {
  return (
    <>
      {/* Collection header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-sand/70 to-cream">
        <div className="dot-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="animate-rise-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-paper/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              <YarnMark className="h-4 w-4" />
              The launch collection
            </span>
            <h1 className="mt-6 font-display text-[2.85rem] font-semibold leading-[1.06] tracking-tight text-espresso sm:text-6xl lg:text-[4.1rem]">
              Handcrafted <span className="italic text-terracotta">Kufis</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cocoa sm:text-lg">
              Our signature breathable crochet cap, stitched by hand in a palette of
              everyday shades. Pick your favorite color.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#collection"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-terracotta-dark transition-colors"
              >
                Shop the collection <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-espresso/25 bg-paper/60 px-7 py-3.5 text-sm font-semibold text-espresso hover:border-espresso transition-colors"
              >
                Our story
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6 text-xs font-medium text-cocoa">
              <span className="inline-flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-sage" /> Hand-crocheted
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-sage" /> Breathable cotton
              </span>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-sand shadow-xl">
              <Image
                src="/hero.jpeg"
                alt="Handcrafted Kufi hero"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
              <div className="absolute -left-2 bottom-[16%] rotate-[-5deg] rounded-2xl border border-line bg-paper px-4 py-3 shadow-lg sm:left-0">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta/15">
                    <YarnMark className="h-5 w-5 text-terracotta" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-espresso">Made by hand</p>
                    <p className="text-[11px] text-cocoa">One stitch at a time</p>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { title: "Breathable yarn", text: "Soft organic cotton & cotton–linen blends." },
            { title: "Hand-crocheted", text: "Every stitch is made slowly by hand." },
            { title: "Everyday fit", text: "Gentle stretch with a snug ribbed hem." },
            { title: "Plastic-free packaging", text: "Wrapped in tissue and recyclable paper." },
          ].map((value) => (
            <div key={value.title} className="flex gap-3.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-espresso">{value.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-cocoa">{value.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 4 launch collection cards */}
      <section id="collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              The launch collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Handcrafted Kufis
            </h2>
            <p className="mt-2 max-w-lg text-sm text-cocoa">
              Our signature breathable crochet cap, stitched by hand in a palette of
              everyday shades. Pick your favorite color.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors"
          >
            Shop all kufis <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Shop by color */}
      <section id="shades" className="scroll-mt-24 border-y border-line/70 bg-sand/55">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Find your shade
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Shop by color
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cocoa sm:text-base">
              Same comfortable, hand-crocheted fit—available in classic neutrals and
              fresh seasonal tones. New shapes like beanies and bucket hats are coming soon.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shadeCards.map((shade) => {
              const sample = products.find((p) => p.shadeId === shade.id);
              return (
                <Link
                  key={shade.id}
                  href={`/shop?shade=${shade.id}`}
                  className="group overflow-hidden rounded-[22px] border border-line bg-paper transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    {sample && (
                      <Image
                        src={sample.image}
                        alt={`${shade.label} Kufi`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-espresso/20"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <h3 className="font-display text-lg font-semibold text-espresso group-hover:text-terracotta transition-colors">
                          {shade.label}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-cocoa">
                        From {formatPrice(Math.min(...products.map((p) => p.price)))}
                      </p>
                    </div>
                    <ArrowRightIcon className="h-4 w-4 text-terracotta transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Craft story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="aspect-[4/4.4] overflow-hidden rounded-[28px] border border-line bg-sand">
              <Image
                src="/caps/warm-sand-kufi.svg"
                alt="Warm Sand Kufi hand-crocheted in organic cotton"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 max-w-[230px] rounded-2xl border border-line bg-paper px-5 py-4 shadow-lg sm:right-[-16px]">
              <div className="flex gap-0.5 text-terracotta">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <p className="mt-2 font-display text-sm font-medium italic leading-relaxed text-espresso">
                &ldquo;So light and breathable — I wear it every single day.&rdquo;
              </p>
              <p className="mt-1.5 text-[11px] text-cocoa">— Ayesha M., verified buyer</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Our craft
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-4xl">
              One comfortable shape, stitched with patience.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cocoa sm:text-base">
              We kept the launch collection focused: one thoughtfully proportioned kufi,
              crocheted by hand in an airy open weave and offered in four everyday shades.
              Nothing extra, just a cap you&apos;ll reach for day after day.
            </p>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {[
                {
                  step: "01",
                  title: "Choose the yarn",
                  text: "Breathable organic cotton and cotton–linen blends soft enough for all-day wear.",
                },
                {
                  step: "02",
                  title: "Stitch by stitch",
                  text: "Each kufi is crocheted to shape in small batches with an airy, flexible weave.",
                },
                {
                  step: "03",
                  title: "Finish & inspect",
                  text: "Hems are ribbed, ends woven in by hand, and every piece gets a final check.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-5 py-5">
                  <span className="font-display text-2xl font-semibold text-terracotta/60">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-cocoa">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-espresso/25 px-6 py-3 text-sm font-semibold text-espresso hover:border-espresso transition-colors"
            >
              Read our story <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Kind words
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Worn &amp; loved
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviewQuotes.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col rounded-[22px] border border-line bg-cream/60 p-6"
              >
                <div className="flex gap-0.5 text-terracotta">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-display text-base leading-relaxed text-espresso">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-4 text-xs">
                  <span className="font-semibold text-espresso">{review.name}</span>
                  <span className="text-cocoa"> &middot; {review.product}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="dot-texture relative overflow-hidden rounded-[30px] bg-terracotta px-6 py-14 text-center text-cream sm:px-12">
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Find the shade that feels like you.
            </h2>
            <p className="mt-3 text-sm text-cream/85 sm:text-base">
              Handcrafted kufis, ready to be wrapped up and sent your way. New shapes coming soon.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-terracotta hover:bg-cream transition-colors"
            >
              Explore the collection <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
