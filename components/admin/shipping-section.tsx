import { getShippingCost } from "@/lib/db";
import { setShippingCost } from "@/app/admin/actions";

export async function ShippingSection() {
  const cost = await getShippingCost();

  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-espresso">
        Shipping cost
      </h2>
      <p className="mt-1 text-sm text-cocoa">
        Standard shipping in Rs. for orders below the free-shipping threshold (currently removed).
      </p>
      <form action={setShippingCost} className="mt-4 flex items-end gap-2">
        <div>
          <label htmlFor="shipping-cost" className="block text-xs font-medium text-espresso">
            Cost (Rs.)
          </label>
          <input
            id="shipping-cost"
            name="cost"
            type="number"
            min={0}
            defaultValue={cost}
            className="ml-1 w-28 rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-terracotta-dark"
        >
          Save
        </button>
      </form>
    </section>
  );
}
