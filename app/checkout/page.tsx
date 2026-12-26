import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { listPromoCodes } from "@/lib/db";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order for handcrafted crochet kufi.",
};

async function CheckoutContent({
  searchParams,
}: Pick<PageProps<"/checkout">, "searchParams">) {
  const params = await searchParams;
  const raw = Array.isArray(params.code) ? params.code[0] : params.code;
  // Wait for a real request so Neon is queried at request time, not during prerender.
  await connection();
  const promoCodes = await listPromoCodes();
  return (
    <CheckoutForm promoCodes={promoCodes} initialPromoCode={raw ?? ""} />
  );
}

export default function CheckoutPage(props: PageProps<"/checkout">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="h-80 animate-pulse rounded-3xl bg-sand/60" />
        </div>
      }
    >
      <CheckoutContent searchParams={props.searchParams} />
    </Suspense>
  );
}
