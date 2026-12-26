import { listProducts } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";
import { deleteProduct } from "@/app/admin/actions";

export async function ProductsSection() {
  const products = await listProducts();

  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-espresso">
        Products
      </h2>
      <p className="mt-1 text-sm text-cocoa">
        Edit a product and save to update it, or delete it.
      </p>

      {products.map((product) => (
        <div key={product.id} className="mt-8">
          <h3 className="font-display text-lg font-semibold text-espresso">
            {product.name}
          </h3>
          <ProductForm product={product} />
          <form action={deleteProduct} className="mt-2">
            <input type="hidden" name="id" value={product.id} />
            <button
              type="submit"
              className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Delete
            </button>
          </form>
        </div>
      ))}

      <div className="mt-8">
        <h3 className="font-display text-lg font-semibold text-espresso">
          New product
        </h3>
        <ProductForm />
      </div>
    </section>
  );
}
