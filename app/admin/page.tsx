import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getUserById } from "@/lib/db";
import { ProductsSection } from "@/components/admin/products-section";
import { OrdersSection } from "@/components/admin/orders-section";
import { PromoCodesSection } from "@/components/admin/promo-codes-section";
import { ShippingSection } from "@/components/admin/shipping-section";

export const metadata: Metadata = {
  title: "Admin panel",
  description: "Manage products, orders, promo codes, and shipping cost.",
};

async function AdminContent() {
  // Admin gate: only users with the admin role can open the admin panel.
  const cookieStore = await cookies();
  const userId = cookieStore.get("breezeweave-user")?.value;
  if (!userId) redirect("/login");
  const user = await getUserById(userId);
  if (!user || user.role !== "admin") redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Admin
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
          Admin panel
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cocoa sm:text-base">
          Manage products, orders, promo codes, and the standard shipping cost.
        </p>
      </section>

      <div className="mt-10 space-y-16">
        <Suspense fallback={<SectionFallback />}>
          <ProductsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <OrdersSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <PromoCodesSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ShippingSection />
        </Suspense>
      </div>
    </div>
  );
}

function SectionFallback() {
  return <div className="h-64 animate-pulse rounded-2xl border border-line bg-paper" />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<SectionFallback />}>
      <AdminContent />
    </Suspense>
  );
}
