"use client";

import Image from "next/image";
import { useState } from "react";
import { YarnMark } from "@/components/icons";
import type { Product } from "@/lib/products";

type View = "full" | "detail" | "yarn";

export function ProductGallery({ product }: { product: Product }) {
  const [view, setView] = useState<View>("full");

  const thumbnails: { id: View; label: string }[] = [
    { id: "full", label: "Full kufi" },
    { id: "detail", label: "Weave detail" },
    { id: "yarn", label: "Shade & yarn" },
  ];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-sand">
        {view === "yarn" ? (
          <div className="flex h-full flex-col items-center justify-center p-10 text-center">
            <YarnMark className="h-20 w-20 text-terracotta" />
            <span
              className="mt-7 h-20 w-20 rounded-full border-4 border-paper shadow-md"
              style={{ backgroundColor: product.shadeHex }}
            />
            <p className="mt-5 font-display text-2xl font-semibold text-espresso">
              {product.shadeName}
            </p>
            <p className="mt-1 text-sm text-cocoa">{product.yarn}</p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-cocoa/80">
              Natural fibers are gently variegated — no two hand-crocheted kufis are exactly alike.
            </p>
          </div>
        ) : (
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={product.image}
              alt={`${product.name} — ${view === "detail" ? "close-up weave detail" : "full view"}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover transition-transform duration-700 ${
                view === "detail" ? "scale-[1.85] translate-y-[8%]" : "scale-100"
              }`}
            />
          </div>
        )}
        {product.tag && view !== "yarn" && (
          <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-terracotta shadow-sm">
            {product.tag}
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {thumbnails.map((thumb) => {
          const active = view === thumb.id;
          return (
            <button
              key={thumb.id}
              type="button"
              onClick={() => setView(thumb.id)}
              aria-pressed={active}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl border-2 bg-sand transition-colors ${
                active ? "border-terracotta" : "border-transparent hover:border-line"
              }`}
            >
              {thumb.id === "yarn" ? (
                <span className="flex h-full items-center justify-center gap-2 text-xs font-medium text-espresso">
                  <span
                    className="h-5 w-5 rounded-full border border-espresso/15"
                    style={{ backgroundColor: product.shadeHex }}
                  />
                  Yarn
                </span>
              ) : (
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="160px"
                  className={`object-cover ${
                    thumb.id === "detail" ? "scale-[1.85] translate-y-[8%]" : ""
                  }`}
                />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-espresso/65 py-1 text-[11px] font-medium text-cream">
                {thumb.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
