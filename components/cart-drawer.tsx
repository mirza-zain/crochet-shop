"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ArrowRightIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const {
    items,
    ready,
    drawerOpen,
    closeDrawer,
    itemCount,
    subtotal,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button
        type="button"
        onClick={closeDrawer}
        className="absolute inset-0 bg-espresso/45 backdrop-blur-[2px] cursor-default"
        aria-label="Close shopping bag"
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-espresso">Your bag</h2>
            <p className="text-xs text-cocoa mt-0.5">
              {ready ? `${itemCount} ${itemCount === 1 ? "kufi" : "kufis"} ready to go` : "Loading your bag…"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-espresso hover:bg-sand transition-colors"
            aria-label="Close bag"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Image
                src="/caps/handcrafted-cream-kufi.svg"
                alt=""
                width={150}
                height={150}
                className="mb-4 rounded-full"
              />
              <h3 className="font-display text-xl font-semibold text-espresso">
                Your bag is feeling a little empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-cocoa">
                Every kufi is crocheted by hand in small batches. Pick your favorite shade.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
              >
                Explore kufis <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sand"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="block truncate font-display text-base font-semibold text-espresso hover:text-terracotta"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-cocoa">
                          {item.shadeName} &middot; Size {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-cocoa/70 hover:text-terracotta transition-colors p-1"
                        aria-label={`Remove ${item.name}`}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border border-line bg-cream">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-espresso hover:text-terracotta"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-espresso">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-espresso hover:text-terracotta"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-espresso">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-cream px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-cocoa">Subtotal</span>
              <span className="font-display text-xl font-semibold text-espresso">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-cocoa">Shipping calculated at checkout.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-full border border-espresso/25 px-4 py-3 text-sm font-semibold text-espresso hover:border-espresso transition-colors"
              >
                View bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-4 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
              >
                Checkout <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
