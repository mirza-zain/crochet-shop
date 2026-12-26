import { listPromoCodes } from "@/lib/db";
import { PromoCodeForm } from "@/components/promo-code-form";
import { PromoCodeList } from "@/components/promo-code-list";

export async function PromoCodesSection() {
  const codes = await listPromoCodes();

  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-espresso">
        Promo codes
      </h2>
      <p className="mt-1 text-sm text-cocoa">
        Add a code and the percent discount it gives.
      </p>
      <PromoCodeForm />
      <PromoCodeList codes={codes} />
    </section>
  );
}
