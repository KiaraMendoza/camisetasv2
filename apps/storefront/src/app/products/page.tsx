import { getProducts } from "@/lib/medusa";
import ProductCard from "@/components/products/ProductCard";
import ProductFilters from "@/components/products/ProductFilters";

export const metadata = {
  title: "All Products | T-Shirt Store",
  description: "Browse our collection of premium t-shirts",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { size?: string; color?: string; sort?: string };
}) {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">All Products</h1>
        <p className="text-muted-foreground">
          Discover our collection of premium t-shirts
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <ProductFilters />
        </aside>

        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products?.products?.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {(!products?.products || products.products.length === 0) && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
