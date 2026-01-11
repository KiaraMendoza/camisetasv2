import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const thumbnail = product.thumbnail || product.images?.[0]?.url;
  const price = product.variants?.[0]?.prices?.[0];

  return (
    <Link href={`/products/${product.handle}`} className="group">
      <div className="aspect-square relative overflow-hidden rounded-lg bg-muted mb-4">
        {thumbnail && (
          <Image
            src={thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
      <h3 className="font-semibold mb-1 group-hover:underline">
        {product.title}
      </h3>
      {product.subtitle && (
        <p className="text-sm text-muted-foreground mb-2">{product.subtitle}</p>
      )}
      {price && (
        <p className="font-bold">
          {formatPrice(price.amount, price.currency_code)}
        </p>
      )}
    </Link>
  );
}
