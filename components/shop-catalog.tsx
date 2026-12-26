import { CatalogBrowser } from "@/components/catalog-browser";
import { products, shades, type ShadeId } from "@/lib/products";

function parseShade(value: string | string[] | undefined): ShadeId | "all" {
  const raw = Array.isArray(value) ? value[0] : value;
  if (shades.some((shade) => shade.id === raw)) {
    return raw as ShadeId | "all";
  }
  return "all";
}

export async function ShopCatalog({
  searchParams,
}: Pick<PageProps<"/shop">, "searchParams">) {
  const params = await searchParams;
  const shade = parseShade(params.shade);
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;

  return (
    <CatalogBrowser
      products={products}
      initialShade={shade}
      initialQuery={rawQuery ?? ""}
    />
  );
}
