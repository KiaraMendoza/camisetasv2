import Link from "next/link";
import { getProducts } from "@/lib/medusa";
import ProductCard from "@/components/products/ProductCard";

export const revalidate = 60;

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Premium T-Shirts</h1>
          <p className="text-xl text-muted-foreground mb-8">
            High-quality, comfortable t-shirts for every style
          </p>
          <Link
            href="/products"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:opacity-90"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.products?.slice(0, 4).map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-block border border-primary text-primary px-6 py-2 rounded-md font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-2">
            Free Shipping on Orders Over $50
          </h2>
          <p className="text-lg">Limited time offer. Shop now!</p>
        </div>
      </section>
    </div>
  );
}
