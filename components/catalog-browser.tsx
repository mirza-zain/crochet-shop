"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { shades, type Product, type ShadeId } from "@/lib/products";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const sortLabels: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export function CatalogBrowser({
  products,
  initialShade = "all",
  initialQuery = "",
}: {
  products: Product[];
  initialShade?: ShadeId | "all";
  initialQuery?: string;
}) {
  const [shade, setShade] = useState<ShadeId | "all">(initialShade);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortOption>("featured");

  function updateUrl(nextShade: ShadeId | "all", nextQuery: string) {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (nextShade !== "all") params.set("shade", nextShade);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
  }

  function handleShade(next: ShadeId | "all") {
    setShade(next);
    updateUrl(next, query);
  }

  function handleQuery(next: string) {
    setQuery(next);
    updateUrl(shade, next);
  }

  const visibleProducts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesShade = shade === "all" || product.shadeId === shade;
      const matchesQuery =
        !needle ||
        [product.name, product.tagline, product.shadeName, product.yarn]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesShade && matchesQuery;
    });

    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    return sorted;
  }, [products, shade, query, sort]);

  const activeShade = shades.find((option) => option.id === shade);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-6">
        <div id="shades" className="flex scroll-mt-28 flex-wrap items-center gap-2">
          {shades.map((option) => {
            const active = option.id === shade;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleShade(option.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-espresso text-cream"
                    : "border border-line bg-paper text-espresso hover:border-terracotta hover:text-terracotta"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-espresso/20"
                  style={{ backgroundColor: option.hex }}
                />
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cocoa">
            Showing <span className="font-semibold text-espresso">{visibleProducts.length}</span>{" "}
            {visibleProducts.length === 1 ? "kufi" : "kufis"}
            {activeShade && shade !== "all" ? ` in ${activeShade.label}` : ""}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative">
              <span className="sr-only">Search shades</span>
              <input
                type="search"
                value={query}
                onChange={(event) => handleQuery(event.target.value)}
                placeholder="Search shades…"
                className="w-full rounded-full border border-line bg-paper px-4 py-2.5 text-sm text-espresso placeholder:text-cocoa/70 focus:border-terracotta focus:outline-none sm:w-56"
              />
            </label>
            <label className="relative">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="w-full appearance-none rounded-full border border-line bg-paper px-4 py-2.5 pr-9 text-sm font-medium text-espresso focus:border-terracotta focus:outline-none sm:w-auto"
              >
                {sortLabels.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa"
              >
                <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </label>
          </div>
        </div>
      </div>

      {visibleProducts.length > 0 ? (
        <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center rounded-[24px] border border-dashed border-line bg-paper/70 px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold text-espresso">
            No kufis found just yet
          </p>
          <p className="mt-2 max-w-sm text-sm text-cocoa">
            Try another shade or clear your filters to see the full launch collection.
          </p>
          <button
            type="button"
            onClick={() => {
              setShade("all");
              setQuery("");
              setSort("featured");
              updateUrl("all", "");
            }}
            className="mt-6 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
