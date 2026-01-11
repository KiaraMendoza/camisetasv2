"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { getCart, updateLineItem, removeLineItem } from "@/lib/medusa";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function CartView() {
  const router = useRouter();
  const { cartId } = useCartStore();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (cartId) {
      loadCart();
    } else {
      setLoading(false);
    }
  }, [cartId]);

  const loadCart = async () => {
    if (!cartId) return;
    try {
      const data = await getCart(cartId);
      setCart(data);
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (lineItemId: string, quantity: number) => {
    if (!cartId || quantity < 1) return;
    try {
      const updatedCart = await updateLineItem(cartId, lineItemId, quantity);
      setCart(updatedCart);
    } catch (error) {
      toast.error("Failed to update quantity");
    }
  };

  const handleRemoveItem = async (lineItemId: string) => {
    if (!cartId) return;
    try {
      const updatedCart = await removeLineItem(cartId, lineItemId);
      setCart(updatedCart);
      toast.success("Item removed");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading cart...</div>;
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg mb-4">Your cart is empty</p>
        <Link
          href="/products"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md hover:opacity-90"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        {cart.items.map((item: any) => (
          <div key={item.id} className="flex gap-4 border rounded-lg p-4">
            <div className="w-24 h-24 relative flex-shrink-0 bg-muted rounded-md overflow-hidden">
              {item.thumbnail && (
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              )}
            </div>

            <div className="flex-1">
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">
                {item.variant?.title}
              </p>
              <p className="font-bold">
                {formatPrice(item.unit_price, cart.region?.currency_code)}
              </p>
            </div>

            <div className="flex flex-col items-end justify-between">
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="text-destructive hover:opacity-80"
              >
                <Trash2 className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 border rounded-md">
                <button
                  onClick={() =>
                    handleUpdateQuantity(item.id, item.quantity - 1)
                  }
                  className="p-2 hover:bg-muted"
                  disabled={item.quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-3 font-medium">{item.quantity}</span>
                <button
                  onClick={() =>
                    handleUpdateQuantity(item.id, item.quantity + 1)
                  }
                  className="p-2 hover:bg-muted"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-1">
        <div className="border rounded-lg p-6 sticky top-4">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                {formatPrice(cart.subtotal, cart.region?.currency_code)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                {cart.shipping_total > 0
                  ? formatPrice(cart.shipping_total, cart.region?.currency_code)
                  : "Free"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>
                {formatPrice(cart.tax_total || 0, cart.region?.currency_code)}
              </span>
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(cart.total, cart.region?.currency_code)}</span>
            </div>
          </div>

          <button
            onClick={() => router.push("/checkout")}
            className="w-full bg-primary text-primary-foreground py-3 rounded-md font-semibold hover:opacity-90"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
