"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRightIcon, CheckIcon, YarnMark } from "@/components/icons";
import { formatPrice } from "@/lib/products";
import type { OrderConfirmation } from "@/lib/checkout";

const STORAGE_KEY = "breezeweave-last-order";
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedOrder: OrderConfirmation | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getOrderSnapshot(): OrderConfirmation | null {
  if (typeof window === "undefined") return null;
  let raw: string | null;
  try {
    raw = window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cachedOrder;
  cachedRaw = raw;
  try {
    cachedOrder = raw ? (JSON.parse(raw) as OrderConfirmation) : null;
  } catch {
    cachedOrder = null;
  }
  return cachedOrder;
}

function getServerOrderSnapshot(): OrderConfirmation | null {
  return null;
}

export function OrderConfirmationView() {
  const order = useSyncExternalStore(
    subscribe,
    getOrderSnapshot,
    getServerOrderSnapshot
  );

  if (!order) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
        <YarnMark className="h-14 w-14 text-terracotta" />
        <h1 className="mt-5 font-display text-3xl font-semibold text-espresso">
          No recent order to show
        </h1>
        <p className="mt-3 text-sm text-cocoa">
          Once you place an order, your confirmation will appear right here.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
        >
          Browse kufis <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-[28px] border border-line bg-paper p-7 sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage">
          <CheckIcon className="h-7 w-7" />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Order confirmed
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
          Thank you, {order.fullName.split(" ")[0]}!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cocoa">
          Your handcrafted kufis are being wrapped up with care. We&apos;ve sent a confirmation
          to <span className="font-medium text-espresso">{order.email}</span> and will
          email you again when they&apos;re on their way.
        </p>

        <div className="mt-7 grid gap-4 rounded-2xl bg-sand/50 p-5 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cocoa">
              Order number
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-espresso">
              {order.orderNumber}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cocoa">
              Shipping to
            </p>
            <p className="mt-1 text-sm font-medium text-espresso">{order.fullName}</p>
            <p className="text-xs text-cocoa">{order.addressLine}</p>
            <p className="text-xs text-cocoa">{order.cityLine}</p>
          </div>
          {order.giftNote && (
            <div className="sm:col-span-2 border-t border-line pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cocoa">
                Your gift note
              </p>
              <p className="mt-1 text-sm italic text-espresso">&ldquo;{order.giftNote}&rdquo;</p>
            </div>
          )}
        </div>

        <div className="mt-7">
          <h2 className="font-display text-lg font-semibold text-espresso">
            Kufis in this order
          </h2>
          <ul className="mt-3 divide-y divide-line">
            {order.lines.map((line) => (
              <li key={`${line.productId}-${line.size}`} className="flex gap-4 py-3.5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image src={line.image} alt={line.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${line.slug}`}
                    className="font-display text-sm font-semibold text-espresso hover:text-terracotta"
                  >
                    {line.name}
                  </Link>
                  <p className="text-xs text-cocoa">
                    {line.shadeName} &middot; Size {line.size} &middot; Qty {line.quantity}
                  </p>
                </div>
                <span className="text-sm font-medium text-espresso">
                  {formatPrice(line.unitPrice * line.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-cocoa">Subtotal</dt>
            <dd className="text-espresso">{formatPrice(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-sage">
              <dt>Discount ({order.promoCode})</dt>
              <dd>&minus;{formatPrice(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-cocoa">Shipping</dt>
            <dd className="text-espresso">
              {formatPrice(order.shipping)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-line pt-3">
            <dt className="font-semibold text-espresso">Total</dt>
            <dd className="font-display text-2xl font-semibold text-espresso">
              {formatPrice(order.total)}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
          >
            Keep exploring <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-espresso/25 px-6 py-3.5 text-sm font-semibold text-espresso hover:border-espresso transition-colors"
          >
            How we make your kufi
          </Link>
        </div>
      </div>
    </div>
  );
}
