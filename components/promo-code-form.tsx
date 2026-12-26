"use client";

import { useActionState } from "react";
import { addPromoCode, type PromoCodeState } from "@/app/studio/actions";

const initialState: PromoCodeState = { status: "idle", message: "" };

export function PromoCodeForm() {
  const [state, formAction, pending] = useActionState(addPromoCode, initialState);

  return (
    <form action={formAction} className="mt-6 space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <label
            htmlFor="promo-code"
            className="block text-sm font-medium text-espresso"
          >
            Code
          </label>
          <input
            id="promo-code"
            name="code"
            type="text"
            required
            maxLength={20}
            placeholder="e.g. STITCH10"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="promo-percent"
            className="block text-sm font-medium text-espresso"
          >
            % off
          </label>
          <input
            id="promo-percent"
            name="percentOff"
            type="number"
            min={1}
            max={90}
            required
            className="mt-1.5 w-28 rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso focus:border-terracotta focus:outline-none"
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Saving…" : "Add promo code"}
      </button>
      {state.status !== "idle" && (
        <p
          role="status"
          className={
            state.status === "success"
              ? "text-sm text-sage"
              : "text-sm text-terracotta-dark"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
