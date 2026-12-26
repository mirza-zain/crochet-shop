import Image from "next/image";
import Link from "next/link";
import { QuickAddButton } from "@/components/quick-add-button";
import { StarIcon } from "@/components/icons";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-[22px] bg-sand border border-line/70"
      >
        <Image
          src={product.image}
          alt={`${product.name} in ${product.shadeName}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {product.tag && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-terracotta shadow-sm">
            {product.tag}
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-cocoa">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-espresso/15"
              style={{ backgroundColor: product.shadeHex }}
            />
            {product.shadeName}
          </span>
          <span className="inline-flex items-center gap-1">
            <StarIcon className="h-3 w-3 text-terracotta" />
            {product.rating.toFixed(1)}
            <span className="text-cocoa/70">({product.reviewCount})</span>
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 font-display text-lg font-semibold leading-snug text-espresso group-hover:text-terracotta transition-colors"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-xs leading-relaxed text-cocoa">{product.tagline}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
          <span className="text-base font-semibold text-espresso">
            {formatPrice(product.price)}
          </span>
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}
