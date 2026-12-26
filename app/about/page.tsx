import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, YarnMark } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Meet breezeweave: a small studio hand-crocheting breathable kufis from natural yarns in limited batches.",
};

const faqs = [
  {
    q: "How do I find the right size?",
    a: "Our kufis are crocheted with a gentle stretch and a snug ribbed hem. S/M fits 56–58 cm and L/XL fits 59–61 cm. If you're between sizes, size up for a slightly relaxed fit or down for a closer hold.",
  },
  {
    q: "Will a hand-crocheted kufi itch?",
    a: "Never by design. We use soft organic cotton and a breathable cotton–linen blend, chosen for comfort through long days. Every yarn is tested by hand before it makes it into the studio.",
  },
  {
    q: "How long does shipping take?",
    a: "Orders ship within 2–4 business days, packed plastic-free in recycled paper. Standard shipping is Rs. 250. You'll get tracking as soon as your parcel is on its way.",
  },
  {
    q: "What's your return policy?",
    a: "If your kufi isn't quite right, unworn pieces can be returned within 30 days of delivery. Send us a note with your order number and we'll help you out.",
  },
  {
    q: "How do I care for my kufi?",
    a: "Hand wash cool with a mild soap, reshape gently, and dry flat. Each product page has yarn-specific care notes too. Never wring or tumble dry — a little patience keeps your stitches happy for years.",
  },
  {
    q: "Are more shapes coming soon?",
    a: "Yes! We're starting with our signature kufi in four everyday shades, and new shapes like beanies and bucket hats are coming soon. Join the studio list in the footer for first looks at new batches.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-sand/50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-paper text-terracotta shadow-sm">
            <YarnMark className="h-7 w-7" />
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Our story
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
            Made slowly, worn often.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cocoa">
            breezeweave began with one crochet hook, a ball of soft cotton yarn, and
            the idea that a kufi should feel light, breathable, and effortlessly comfortable.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-sand">
            <Image
              src="/caps/handcrafted-cream-kufi.svg"
              alt="Handcrafted Cream Kufi crocheted in breathable organic cotton"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              The little studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
              One hook, natural yarn, and a lot of patience.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-cocoa sm:text-base">
              We make every kufi in small batches from our sunlit studio — no factories,
              no rush orders, no shortcuts. Crocheting by hand means each stitch has a
              little give, the ribbed hem sits just right, and no two pieces are exactly alike.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cocoa sm:text-base">
              We chose organic cotton and a cotton–linen blend that are soft from day one
              and get even better with wear. Four everyday shades, one thoughtful shape,
              meant to live in your wardrobe for many seasons.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <p className="font-display text-2xl font-semibold text-terracotta">100%</p>
                <p className="text-xs text-cocoa">Hand-crocheted</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-terracotta">4</p>
                <p className="text-xs text-cocoa">Everyday shades</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="craft" className="border-y border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              How it&apos;s made
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              From yarn ball to your doorstep
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Thoughtful yarn",
                text: "Breathable organic cotton and cotton–linen blends, picked for softness and longevity.",
                image: "/caps/warm-sand-kufi.svg",
              },
              {
                title: "Slow stitches",
                text: "Each kufi is worked row by row in small runs, with an airy open weave that moves with you.",
                image: "/caps/olive-sage-kufi.svg",
              },
              {
                title: "Hand-finished",
                text: "Ends are woven in, the hem is ribbed, and every kufi is checked before being wrapped in recycled paper.",
                image: "/caps/midnight-black-kufi.svg",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[22px] border border-line bg-cream/60"
              >
                <div className="relative aspect-[16/10] bg-sand">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-paper font-display text-sm font-semibold text-terracotta">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="shipping" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[28px] border border-line bg-sand/50 p-7 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Good to know
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-espresso">
              Shipping &amp; returns
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cocoa">
              {[
                "Handmade orders ship within 2–4 business days",
                "Standard shipping Rs. 250",
                "Plastic-free, gift-ready packaging",
                "30-day returns on unworn kufis",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-line bg-paper p-6">
            <h3 className="font-display text-xl font-semibold text-espresso">
              Need a hand choosing a shade?
            </h3>
            <p className="mt-2 text-sm text-cocoa">
              Explore our four everyday shades — from classic Ivory Cream to earthy Olive
              Sage — and find the kufi that feels like you.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
            >
              Shop all kufis <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Frequently asked
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Questions &amp; answers
            </h2>
          </div>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-espresso">
                  {faq.q}
                  <span className="shrink-0 font-sans text-2xl font-light text-terracotta transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cocoa">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
