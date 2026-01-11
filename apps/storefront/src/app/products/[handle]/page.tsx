import { getProductByHandle, getProducts } from "@/lib/medusa";
import { getProductContent } from "@/lib/strapi";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import ProductContent from "@/components/products/ProductContent";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = await getProducts();
  return (
    products?.products?.map((product: any) => ({
      handle: product.handle,
    })) || []
  );
}

export async function generateMetadata({
  params,
}: {
  params: { handle: string };
}) {
  const product = await getProductByHandle(params.handle);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.title} | T-Shirt Store`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = await getProductByHandle(params.handle);

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ProductGallery images={product.images || []} />
        <ProductInfo product={product} />
      </div>

      {product.description && (
        <div className="max-w-4xl mx-auto mt-12">
          <h2 className="text-2xl font-bold mb-4">Product Details</h2>
          <div className="prose max-w-none">
            <p className="text-muted-foreground">{product.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
