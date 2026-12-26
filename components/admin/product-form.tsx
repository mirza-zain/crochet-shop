import { saveProduct } from "@/app/admin/actions";
import type { ProductRow } from "@/lib/db";

export function ProductForm({ product }: { product?: ProductRow }) {
  return (
    <form action={saveProduct} className="space-y-3 rounded-2xl border border-line bg-paper p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`slug-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Slug
          </label>
          <input
            id={`slug-${product?.slug ?? "new"}`}
            name="slug"
            defaultValue={product?.slug ?? ""}
            required
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor={`name-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Name
          </label>
          <input
            id={`name-${product?.slug ?? "new"}`}
            name="name"
            defaultValue={product?.name ?? ""}
            required
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`shade_id-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Shade ID
          </label>
          <input
            id={`shade_id-${product?.slug ?? "new"}`}
            name="shade_id"
            defaultValue={product?.shadeId ?? ""}
            required
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor={`price-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Price (Rs.)
          </label>
          <input
            id={`price-${product?.slug ?? "new"}`}
            name="price"
            type="number"
            min={0}
            defaultValue={product?.price ?? 0}
            required
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`compare_at_price-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Compare-at price (Rs., optional)
          </label>
          <input
            id={`compare_at_price-${product?.slug ?? "new"}`}
            name="compare_at_price"
            type="number"
            min={0}
            defaultValue={product?.compareAtPrice ?? ""}
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor={`tag-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Tag (optional)
          </label>
          <input
            id={`tag-${product?.slug ?? "new"}`}
            name="tag"
            defaultValue={product?.tag ?? ""}
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`tagline-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
          Tagline
        </label>
        <input
          id={`tagline-${product?.slug ?? "new"}`}
          name="tagline"
          defaultValue={product?.tagline ?? ""}
          className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
        />
      </div>

      <div>
        <label htmlFor={`description-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
          Description
        </label>
        <textarea
          id={`description-${product?.slug ?? "new"}`}
          name="description"
          rows={3}
          defaultValue={product?.description ?? ""}
          className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
        />
      </div>

      <div>
        <label htmlFor={`details-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
          Details (comma-separated)
        </label>
        <input
          id={`details-${product?.slug ?? "new"}`}
          name="details"
          defaultValue={(product?.details ?? []).join(", ")}
          className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
        />
      </div>

      <div>
        <label htmlFor={`care-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
          Care
        </label>
        <input
          id={`care-${product?.slug ?? "new"}`}
          name="care"
          defaultValue={product?.care ?? ""}
          className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`rating-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Rating (0–5)
          </label>
          <input
            id={`rating-${product?.slug ?? "new"}`}
            name="rating"
            type="number"
            min={0}
            max={5}
            step={0.1}
            defaultValue={product?.rating ?? 0}
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor={`review_count-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
            Review count
          </label>
          <input
            id={`review_count-${product?.slug ?? "new"}`}
            name="review_count"
            type="number"
            min={0}
            defaultValue={product?.reviewCount ?? 0}
            className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`image-${product?.slug ?? "new"}`} className="block text-xs font-medium text-espresso">
          Image path (e.g. /caps/foo.svg)
        </label>
        <input
          id={`image-${product?.slug ?? "new"}`}
          name="image"
          defaultValue={product?.image ?? ""}
          className="mt-1 w-full rounded-xl border border-line bg-cream/60 px-3 py-2 text-sm text-espresso"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-espresso">
        <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} />
        Featured
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-dark"
      >
        Save product
      </button>
    </form>
  );
}
