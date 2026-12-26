"use client";

import { useFormStatus } from "react-dom";
import { deletePromoCode } from "@/app/studio/actions";

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-cocoa transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-50"
    >
      {pending ? "…" : "Delete"}
    </button>
  );
}

export function PromoCodeList({
  codes,
}: {
  codes: { code: string; percentOff: number }[];
}) {
  if (codes.length === 0) {
    return (
      <p className="mt-4 text-sm text-cocoa">
        No promo codes yet. Add one above.
      </p>
    );
  }

  return (
    <ul className="mt-4 space-y-2.5">
      {codes.map((promo) => (
        <li
          key={promo.code}
          className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-cream/60 px-4 py-3 text-sm"
        >
          <span className="font-semibold text-espresso">{promo.code}</span>
          <span className="text-cocoa">
            {promo.percentOff}% off your order
          </span>
          <form action={deletePromoCode}>
            <input type="hidden" name="code" value={promo.code} />
            <DeleteButton />
          </form>
        </li>
      ))}
    </ul>
  );
}
