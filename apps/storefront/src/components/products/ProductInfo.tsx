"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { addToCart, createCart, getCart } from "@/lib/medusa";
import { useCartStore } from "@/lib/store";
import toast from "react-hot-toast";

interface ProductInfoProps {
  product: any;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const router = useRouter();
  const { cartId, setCartId } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!selectedVariant) {
      toast.error("Please select a variant");
      return;
    }

    setLoading(true);
    try {
      let currentCartId = cartId;

      if (!currentCartId) {
        const newCart = await createCart();
        if (newCart) {
          currentCartId = newCart.id;
          setCartId(newCart.id);
        }
      }

      if (currentCartId) {
        await addToCart(currentCartId, selectedVariant.id, 1);
        toast.success("Added to cart!");
      }
    } catch (error) {
      toast.error("Failed to add to cart");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const price = selectedVariant?.prices?.[0];
  const sizeOption = product.options?.find((opt: any) => opt.title === "Size");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">{product.title}</h1>
        {product.subtitle && (
          <p className="text-lg text-muted-foreground">{product.subtitle}</p>
        )}
      </div>

      {price && (
        <p className="text-3xl font-bold">
          {formatPrice(price.amount, price.currency_code)}
        </p>
      )}

      {product.description && (
        <p className="text-muted-foreground">{product.description}</p>
      )}

      {sizeOption && (
        <div>
          <label className="block font-semibold mb-3">Size</label>
          <div className="flex flex-wrap gap-2">
            {sizeOption.values.map((value: any) => {
              const variant = product.variants.find((v: any) =>
                v.options?.some((o: any) => o.value === value.value)
              );
              return (
                <button
                  key={value.id}
                  onClick={() => setSelectedVariant(variant)}
                  disabled={!variant || variant.inventory_quantity === 0}
                  className={`px-4 py-2 border rounded-md ${
                    selectedVariant?.id === variant?.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input hover:border-primary"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {value.value}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        disabled={
          loading ||
          !selectedVariant ||
          selectedVariant.inventory_quantity === 0
        }
        className="w-full bg-primary text-primary-foreground py-4 rounded-md font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Adding..."
          : selectedVariant?.inventory_quantity === 0
          ? "Out of Stock"
          : "Add to Cart"}
      </button>

      <div className="border-t pt-6 space-y-4">
        <details className="group">
          <summary className="font-semibold cursor-pointer">
            Shipping & Returns
          </summary>
          <p className="mt-2 text-sm text-muted-foreground">
            Free shipping on orders over $50. Returns accepted within 30 days.
          </p>
        </details>
      </div>
    </div>
  );
}
