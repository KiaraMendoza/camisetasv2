import { getProductById } from "@/lib/medusa";
import ProductCard from "@/components/products/ProductCard";

interface FeaturedProductsBlockProps {
  data: {
    title: string;
    subtitle?: string;
    medusaProductIds: string[];
    layout: "grid" | "carousel";
  };
}

export default async function FeaturedProductsBlock({
  data,
}: FeaturedProductsBlockProps) {
  const productIds = Array.isArray(data.medusaProductIds)
    ? data.medusaProductIds
    : [];

  const products = await Promise.all(
    productIds.map((id) => getProductById(id))
  );

  const validProducts = products.filter((p) => p !== null);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{data.title}</h2>
          {data.subtitle && (
            <p className="text-lg text-muted-foreground">{data.subtitle}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {validProducts.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
