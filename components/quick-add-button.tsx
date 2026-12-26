"use client";

import { useCart } from "@/components/cart-provider";
import { PlusIcon } from "@/components/icons";
import type { Product } from "@/lib/products";

export function QuickAddButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(product, product.sizes[0], 1)}
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-espresso hover:border-terracotta hover:bg-terracotta hover:text-white transition-colors"
      aria-label={`Quick add ${product.name} to bag`}
    >
      <PlusIcon className="h-3.5 w-3.5" />
      Quick add
    </button>
  );
}
