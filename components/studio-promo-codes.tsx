import { connection } from "next/server";
import { listPromoCodes } from "@/lib/db";
import { PromoCodeForm } from "@/components/promo-code-form";
import { PromoCodeList } from "@/components/promo-code-list";

export async function StudioPromoCodes() {
  // Wait for a real request so Neon is queried at request time, not during prerender.
  await connection();

  const codes = await listPromoCodes();

  return (
    <section className="rounded-[24px] border border-line bg-paper p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        Promo codes
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-espresso">
        Promo codes
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cocoa">
        Add a code and the percent discount it gives. Codes are stored in Neon and
        used in the cart and checkout.
      </p>
      <PromoCodeForm />
      <PromoCodeList codes={codes} />
    </section>
  );
}

export function StudioPromoCodesFallback() {
  return (
    <section className="animate-pulse rounded-[24px] border border-line bg-paper p-6 sm:p-8">
      <div className="h-4 w-28 rounded bg-sand" />
      <div className="mt-2 h-7 w-40 rounded bg-sand" />
      <div className="mt-4 h-10 w-full rounded bg-sand/70" />
    </section>
  );
}
