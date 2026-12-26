"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { placeOrder } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { ArrowRightIcon, CheckIcon, LockIcon } from "@/components/icons";
import { STANDARD_SHIPPING, formatPrice } from "@/lib/products";
import type { PromoCode } from "@/lib/db";
import type { CheckoutFormValues } from "@/lib/checkout";

const initialValues: CheckoutFormValues = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  region: "",
  postalCode: "",
  country: "United States",
  giftNote: "",
};

export function CheckoutForm({
  promoCodes,
  initialPromoCode = "",
}: {
  promoCodes: PromoCode[];
  initialPromoCode?: string;
}) {
  const router = useRouter();
  const { items, ready, subtotal, clearCart, closeDrawer } = useCart();
  const [values, setValues] = useState<CheckoutFormValues>(initialValues);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [isPending, startTransition] = useTransition();
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(
    promoCodes.some((item) => item.code === initialPromoCode.trim().toUpperCase())
      ? initialPromoCode.trim().toUpperCase()
      : null
  );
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

  function setField(name: keyof CheckoutFormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (!values.firstName.trim()) errors.firstName = "First name is required.";
    if (!values.lastName.trim()) errors.lastName = "Last name is required.";
    if (!values.address.trim()) errors.address = "Street address is required.";
    if (!values.city.trim()) errors.city = "City is required.";
    if (!values.region.trim()) errors.region = "State or region is required.";
    if (!values.postalCode.trim()) errors.postalCode = "Postal code is required.";
    if (cardNumber.replace(/\D/g, "").length < 12) {
      errors.cardNumber = "Enter a demo card number (at least 12 digits).";
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry.trim())) {
      errors.expiry = "Use MM/YY format.";
    }
    if (!/^\d{3,4}$/.test(cvc.trim())) {
      errors.cvc = "Enter 3 or 4 digits.";
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError("Please check the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setFormError("");

    startTransition(async () => {
      const result = await placeOrder({
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
        })),
        promoCode: appliedCode ?? undefined,
        form: values,
      });

      if (!result.ok) {
        setFormError(result.message);
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        return;
      }

      try {
        window.sessionStorage.setItem(
          "breezeweave-last-order",
          JSON.stringify(result.order)
        );
      } catch {
        // Confirmation still works within this navigation if storage is unavailable.
      }
      clearCart();
      closeDrawer();
      router.push("/order-confirmation");
    });
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="h-80 animate-pulse rounded-3xl bg-sand/60" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-espresso sm:text-4xl">
          Nothing to check out yet
        </h1>
        <p className="mt-3 text-sm text-cocoa">
          Add a handcrafted kufi to your bag first, then come back here.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
        >
          Shop kufis <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-espresso placeholder:text-cocoa/50 focus:border-terracotta focus:outline-none";
  const labelClass = "block text-xs font-semibold text-espresso";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Almost done
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
          Checkout
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-9 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start"
      >
        <div className="space-y-7">
          <section className="rounded-[22px] border border-line bg-paper p-6">
            <h2 className="font-display text-xl font-semibold text-espresso">
              1. Contact details
            </h2>
            <div className="mt-5">
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
              {fieldErrors.email && (
                <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.email}</p>
              )}
              <p className="mt-2 text-xs text-cocoa">
                We&apos;ll send your order confirmation and shipping updates here.
              </p>
            </div>
          </section>

          <section className="rounded-[22px] border border-line bg-paper p-6">
            <h2 className="font-display text-xl font-semibold text-espresso">
              2. Shipping address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClass}>
                  First name
                </label>
                <input
                  id="firstName"
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(e) => setField("firstName", e.target.value)}
                  className={inputClass}
                />
                {fieldErrors.firstName && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.firstName}</p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className={labelClass}>
                  Last name
                </label>
                <input
                  id="lastName"
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(e) => setField("lastName", e.target.value)}
                  className={inputClass}
                />
                {fieldErrors.lastName && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.lastName}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="address" className={labelClass}>
                  Street address
                </label>
                <input
                  id="address"
                  autoComplete="street-address"
                  value={values.address}
                  onChange={(e) => setField("address", e.target.value)}
                  placeholder="123 Cozy Lane"
                  className={inputClass}
                />
                {fieldErrors.address && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.address}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="apartment" className={labelClass}>
                  Apartment, suite, etc. <span className="font-normal text-cocoa">(optional)</span>
                </label>
                <input
                  id="apartment"
                  value={values.apartment}
                  onChange={(e) => setField("apartment", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="city" className={labelClass}>
                  City
                </label>
                <input
                  id="city"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(e) => setField("city", e.target.value)}
                  className={inputClass}
                />
                {fieldErrors.city && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.city}</p>
                )}
              </div>
              <div>
                <label htmlFor="region" className={labelClass}>
                  State / region
                </label>
                <input
                  id="region"
                  autoComplete="address-level1"
                  value={values.region}
                  onChange={(e) => setField("region", e.target.value)}
                  className={inputClass}
                />
                {fieldErrors.region && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.region}</p>
                )}
              </div>
              <div>
                <label htmlFor="postalCode" className={labelClass}>
                  Postal code
                </label>
                <input
                  id="postalCode"
                  autoComplete="postal-code"
                  value={values.postalCode}
                  onChange={(e) => setField("postalCode", e.target.value)}
                  className={inputClass}
                />
                {fieldErrors.postalCode && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.postalCode}</p>
                )}
              </div>
              <div>
                <label htmlFor="country" className={labelClass}>
                  Country
                </label>
                <select
                  id="country"
                  autoComplete="country-name"
                  value={values.country}
                  onChange={(e) => setField("country", e.target.value)}
                  className={inputClass}
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="giftNote" className={labelClass}>
                  Gift note <span className="font-normal text-cocoa">(optional)</span>
                </label>
                <textarea
                  id="giftNote"
                  rows={2}
                  value={values.giftNote}
                  onChange={(e) => setField("giftNote", e.target.value)}
                  placeholder="A little handwritten note on recycled paper…"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          <section className="rounded-[22px] border border-line bg-paper p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-espresso">
                3. Payment
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-[11px] font-semibold text-cocoa">
                <LockIcon className="h-3.5 w-3.5" /> Demo only
              </span>
            </div>
            <p className="mt-1.5 text-xs text-cocoa">
              This is a sample storefront — no real payment is processed or charged.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cardNumber" className={labelClass}>
                  Card number
                </label>
                <input
                  id="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className={inputClass}
                />
                {fieldErrors.cardNumber && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.cardNumber}</p>
                )}
              </div>
              <div>
                <label htmlFor="expiry" className={labelClass}>
                  Expiry (MM/YY)
                </label>
                <input
                  id="expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="12/28"
                  className={inputClass}
                />
                {fieldErrors.expiry && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.expiry}</p>
                )}
              </div>
              <div>
                <label htmlFor="cvc" className={labelClass}>
                  Security code
                </label>
                <input
                  id="cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  placeholder="123"
                  className={inputClass}
                />
                {fieldErrors.cvc && (
                  <p className="mt-1.5 text-xs text-terracotta">{fieldErrors.cvc}</p>
                )}
              </div>
            </div>
          </section>

          {formError && (
            <p className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-terracotta-dark">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-terracotta-dark disabled:opacity-60 transition-colors sm:hidden"
          >
            {isPending ? "Placing your order…" : `Place order · ${formatPrice(total)}`}
          </button>
        </div>

        <aside className="rounded-[22px] border border-line bg-paper p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold text-espresso">Your order</h2>
          <ul className="mt-5 divide-y divide-line">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3.5 py-3.5 first:pt-0">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-espresso text-[10px] font-semibold text-cream">
                    {item.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-semibold text-espresso">
                    {item.name}
                  </p>
                  <p className="text-xs text-cocoa">
                    {item.shadeName} · {item.size}
                  </p>
                </div>
                <span className="text-sm font-medium text-espresso">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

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

          <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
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
              <dt className="font-semibold text-espresso">Total</dt>
              <dd className="font-display text-2xl font-semibold text-espresso">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={isPending}
            className="mt-6 hidden w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-terracotta-dark disabled:opacity-60 transition-colors sm:flex"
          >
            {isPending ? "Placing your order…" : `Place order · ${formatPrice(total)}`}
          </button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-cocoa">
            <CheckIcon className="h-3.5 w-3.5 text-sage" /> Plastic-free packaging, always
          </p>
          <Link
            href="/cart"
            className="mt-3 block text-center text-xs font-medium text-terracotta hover:underline"
          >
            Edit your bag
          </Link>
        </aside>
      </form>
    </div>
  );
}
