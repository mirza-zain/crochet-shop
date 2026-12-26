import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { listPromoCodes } from "@/lib/db";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review your handcrafted crochet kufi before checkout.",
};

async function CartContent() {
  // Wait for a real request so Neon is queried at request time, not during prerender.
  await connection();
  const promoCodes = await listPromoCodes();
  return <CartView promoCodes={promoCodes} />;
}

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-64 animate-pulse rounded-3xl bg-sand/60" />
        </div>
      }
    >
      <CartContent />
    </Suspense>
  );
}
