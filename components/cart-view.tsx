"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ArrowRightIcon, CheckIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { STANDARD_SHIPPING, formatPrice } from "@/lib/products";
import type { PromoCode } from "@/lib/db";

export function CartView({ promoCodes }: { promoCodes: PromoCode[] }) {
  const { items, ready, subtotal, itemCount, updateQuantity, removeItem } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  const promo = appliedCode
    ? promoCodes.find((item) => item.code === appliedCode)
    : undefined;
  const discount = promo ? Math.round((subtotal * promo.percentOff) / 100) : 0;
  const shipping = STANDARD_SHIPPING;
  const total = Math.max(0, subtotal - discount) + shipping;

  function applyPromo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (promoCodes.some((item) => item.code === code)) {
      setAppliedCode(code);
      setPromoError("");
      setPromoInput("");
    } else {
      setPromoError("That code isn't valid.");
    }
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl bg-sand/60" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <Image
          src="/caps/handcrafted-cream-kufi.svg"
          alt=""
          width={200}
          height={200}
          className="rounded-full"
        />
        <h1 className="mt-6 font-display text-3xl font-semibold text-espresso sm:text-4xl">
          Your bag is empty
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-cocoa">
          There&apos;s a handcrafted kufi with your name on it. Pick your favorite shade
          from our launch collection.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
        >
          Shop kufis <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Almost yours
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
            Your shopping bag
          </h1>
          <p className="mt-1 text-sm text-cocoa">
            {itemCount} {itemCount === 1 ? "kufi" : "kufis"} stitched just for you
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
        >
          Continue shopping <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-9 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div>
          <div className="rounded-[22px] border border-line bg-paper p-4 sm:p-6">
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-1 last:pb-1 sm:gap-6">
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-32 sm:w-32"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-display text-lg font-semibold text-espresso hover:text-terracotta"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-cocoa">
                          {item.shadeName} &middot; Size {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="rounded-full p-1.5 text-cocoa/70 hover:bg-sand hover:text-terracotta"
                        aria-label={`Remove ${item.name}`}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <div className="inline-flex items-center rounded-full border border-line bg-cream">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-espresso hover:text-terracotta"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold text-espresso">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-espresso hover:text-terracotta"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-lg font-semibold text-espresso">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="rounded-[22px] border border-line bg-paper p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold text-espresso">Order summary</h2>

          <form onSubmit={applyPromo} className="mt-5">
            <label htmlFor="promo-code" className="text-xs font-semibold text-cocoa">
              Have a promo code?
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(event) => {
                  setPromoInput(event.target.value);
                  if (promoError) setPromoError("");
                }}
                placeholder="STITCH10"
                className="min-w-0 flex-1 rounded-full border border-line bg-cream px-4 py-2.5 text-sm uppercase text-espresso placeholder:normal-case placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full border border-espresso/25 px-4 py-2.5 text-xs font-semibold text-espresso hover:border-espresso transition-colors"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="mt-2 text-xs text-terracotta">{promoError}</p>}
            {appliedCode && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-sage">
                <CheckIcon className="h-3.5 w-3.5" />
                {appliedCode} applied
                <button
                  type="button"
                  onClick={() => setAppliedCode(null)}
                  className="ml-1 underline hover:text-terracotta"
                >
                  Remove
                </button>
              </p>
            )}
          </form>

          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa">Subtotal</dt>
              <dd className="font-medium text-espresso">{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sage">
                <dt>Discount ({appliedCode})</dt>
                <dd className="font-medium">&minus;{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-cocoa">Shipping</dt>
              <dd className="font-medium text-espresso">
                {formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="font-semibold text-espresso">Estimated total</dt>
              <dd className="font-display text-2xl font-semibold text-espresso">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>

          <Link
            href={`/checkout${appliedCode ? `?code=${encodeURIComponent(appliedCode)}` : ""}`}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
          >
            Proceed to checkout <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-center text-xs text-cocoa">
            Secure demo checkout &middot; No payment will be charged
          </p>
        </aside>
      </div>
    </div>
  );
}
