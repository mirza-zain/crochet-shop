"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/icons";
import type { Product } from "@/lib/products";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(product, size, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2500);
  }

  return (
    <div className="mt-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
            Size
          </span>
          <span className="text-xs text-cocoa">Relaxed, hand-crocheted fit</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2.5" role="group" aria-label="Choose a size">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSize(option)}
              aria-pressed={size === option}
              className={`min-w-[76px] rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                size === option
                  ? "border-espresso bg-espresso text-cream"
                  : "border-line bg-paper text-espresso hover:border-terracotta"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-5">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">
          Quantity
        </span>
        <div className="inline-flex items-center rounded-full border border-line bg-paper">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:text-terracotta"
            aria-label="Decrease quantity"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold text-espresso">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="flex h-10 w-10 items-center justify-center rounded-full text-espresso hover:text-terracotta"
            aria-label="Increase quantity"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-terracotta-dark transition-colors"
      >
        {justAdded ? (
          <>
            <CheckIcon className="h-4 w-4" /> Added to your bag
          </>
        ) : (
          "Add to bag"
        )}
      </button>

      <p className="mt-3 text-center text-xs text-cocoa">
        Handmade in small batches &middot; Ships in 2–4 business days
      </p>
    </div>
  );
}
