import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchasePanel } from "@/components/product-purchase-panel";
import { ArrowRightIcon, CheckIcon, PlusIcon, StarIcon } from "@/components/icons";
import {
  formatPrice,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Kufi not found" };
  return {
    title: product.name,
    description: `${product.tagline}. ${product.description}`,
  };
}

async function ProductDetails({
  params,
}: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 3);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-cocoa">
          <Link href="/" className="hover:text-terracotta">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-terracotta">Shop kufis</Link>
          <span>/</span>
          <Link
            href={`/shop?shade=${product.shadeId}`}
            className="hover:text-terracotta"
          >
            {product.shadeName}
          </Link>
          <span>/</span>
          <span className="font-medium text-espresso">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery product={product} />

          <div className="lg:pt-2">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <Link
                href={`/shop?shade=${product.shadeId}`}
                className="font-semibold uppercase tracking-[0.16em] text-terracotta hover:text-terracotta-dark"
              >
                {product.shadeName}
              </Link>
              <span className="text-line">|</span>
              <span className="inline-flex items-center gap-1 text-cocoa">
                <StarIcon className="h-3.5 w-3.5 text-terracotta" />
                <span className="font-semibold text-espresso">{product.rating.toFixed(1)}</span>
                ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-cocoa sm:text-base">{product.tagline}</p>

            <div className="mt-5">
              <span className="font-display text-3xl font-semibold text-espresso">
                {formatPrice(product.price)}
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-cocoa sm:text-base">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-paper/70 px-4 py-3.5">
              <span
                className="h-9 w-9 shrink-0 rounded-full border-2 border-paper shadow-sm"
                style={{ backgroundColor: product.shadeHex }}
              />
              <div className="text-sm">
                <p className="font-medium text-espresso">Shade: {product.shadeName}</p>
                <p className="text-xs text-cocoa">{product.yarn}</p>
              </div>
            </div>

            <ProductPurchasePanel product={product} />

            <div className="mt-8 divide-y divide-line border-y border-line">
              <details open className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-espresso">
                  Details &amp; fit
                  <span className="text-terracotta transition-transform group-open:rotate-45">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <ul className="mt-3 space-y-2 text-sm text-cocoa">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </details>
              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-espresso">
                  Yarn &amp; care
                  <span className="text-terracotta transition-transform group-open:rotate-45">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cocoa">
                  <span className="font-medium text-espresso">{product.yarn}.</span>{" "}
                  {product.care}
                </p>
              </details>
              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-espresso">
                  Shipping &amp; returns
                  <span className="text-terracotta transition-transform group-open:rotate-45">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cocoa">
                  Each kufi is packed plastic-free and ships within 2–4 business days.
                  Standard shipping is Rs. 250. Unworn
                  kufis can be returned within 30 days — just email us and we&apos;ll send
                  prepaid instructions.
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Explore other shades
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
                Same fit, different mood
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
            >
              Shop all shades <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProductFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="aspect-square animate-pulse rounded-[28px] bg-sand" />
        <div className="space-y-4 animate-pulse">
          <div className="h-4 w-24 rounded bg-sand" />
          <div className="h-12 w-3/4 rounded bg-sand" />
          <div className="h-4 w-full rounded bg-sand/70" />
          <div className="h-14 w-64 rounded bg-sand" />
        </div>
      </div>
    </div>
  );
}

export default function ProductPage(props: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductDetails params={props.params} />
    </Suspense>
  );
}
