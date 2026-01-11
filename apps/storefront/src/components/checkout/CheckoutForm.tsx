"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";
// import { loadStripe } from "@stripe/stripe-js";
// import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useCartStore } from "@/lib/store";
import { getCart, completeCart } from "@/lib/medusa";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

export default function CheckoutForm() {
  const router = useRouter();
  const { cartId, clearCart } = useCartStore();
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  // const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal" | "phone">("phone");
  const phoneNumber = "+1 (555) 123-4567"; // Replace with actual phone number

  useEffect(() => {
    if (cartId) {
      loadCart();
    } else {
      router.push("/cart");
    }
  }, [cartId]);

  const loadCart = async () => {
    if (!cartId) return;
    try {
      const data = await getCart(cartId);
      setCart(data);
    } catch (error) {
      console.error("Error loading cart:", error);
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  /* STRIPE PAYMENT - Commented out for later use
  const handleStripeCheckout = async () => {
    if (!cartId) return;

    setLoading(true);
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error("Stripe failed to load");
      }

      toast.success("Redirecting to Stripe...");
    } catch (error) {
      console.error("Stripe error:", error);
      toast.error("Payment failed");
    } finally {
      setLoading(false);
    }
  };
  */

  /* PAYPAL PAYMENT - Commented out for later use
  const handlePayPalApprove = async (data: any) => {
    try {
      if (cartId) {
        await completeCart(cartId);
        clearCart();
        toast.success("Order completed!");
        router.push("/order-confirmation");
      }
    } catch (error) {
      console.error("PayPal error:", error);
      toast.error("Payment failed");
    }
  };
  */

  if (loading || !cart) {
    return <div className="text-center py-8">Loading checkout...</div>;
  }

  if (!cart.items || cart.items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-muted/40 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-2">
          {cart.items.map((item: any) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.title} x {item.quantity}
              </span>
              <span>{formatPrice(item.total, cart.region?.currency_code)}</span>
            </div>
          ))}
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatPrice(cart.total, cart.region?.currency_code)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* PAYMENT METHOD SELECTION - Commented out for later use
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">Payment Method</h2>
        <div className="space-y-3">
          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary">
            <input
              type="radio"
              name="payment"
              value="phone"
              checked={paymentMethod === "phone"}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              className="mr-3"
            />
            <div>
              <p className="font-semibold">Call to Order</p>
              <p className="text-sm text-muted-foreground">Complete your order by phone</p>
            </div>
          </label>

          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary">
            <input
              type="radio"
              name="payment"
              value="stripe"
              checked={paymentMethod === "stripe"}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              className="mr-3"
            />
            <div>
              <p className="font-semibold">Credit Card (Stripe)</p>
              <p className="text-sm text-muted-foreground">Pay with Visa, Mastercard, Amex</p>
            </div>
          </label>

          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary">
            <input
              type="radio"
              name="payment"
              value="paypal"
              checked={paymentMethod === "paypal"}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              className="mr-3"
            />
            <div>
              <p className="font-semibold">PayPal</p>
              <p className="text-sm text-muted-foreground">Pay with your PayPal account</p>
            </div>
          </label>
        </div>
      </div>
      */}

      {/* Phone Contact Section - Currently Active */}
      <div className="bg-primary/10 border border-primary rounded-lg p-8 text-center">
        <Phone className="h-16 w-16 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl font-bold mb-2">
          Complete Your Order by Phone
        </h2>
        <p className="text-muted-foreground mb-6">
          Call us to finalize your purchase and arrange payment
        </p>

        <a
          href={`tel:${phoneNumber.replace(/\D/g, "")}`}
          className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:opacity-90 transition-opacity text-xl mb-4"
        >
          <Phone className="inline-block mr-2 h-5 w-5" />
          {phoneNumber}
        </a>

        <p className="text-sm text-muted-foreground">
          Available Monday - Friday, 9am - 6pm
        </p>
      </div>

      {/* STRIPE CHECKOUT BUTTON - Commented out for later use
      {paymentMethod === "stripe" && (
        <button
          onClick={handleStripeCheckout}
          disabled={loading}
          className="w-full bg-primary text-primary-foreground py-4 rounded-md font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Pay with Stripe"}
        </button>
      )}
      */}

      {/* PAYPAL CHECKOUT - Commented out for later use
      {paymentMethod === "paypal" && (
        <PayPalScriptProvider
          options={{
            clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
            currency: cart.region?.currency_code?.toUpperCase() || "USD",
          }}
        >
          <PayPalButtons
            createOrder={(data, actions) => {
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      value: (cart.total / 100).toFixed(2),
                    },
                  },
                ],
              });
            }}
            onApprove={handlePayPalApprove}
            onError={(err) => {
              console.error("PayPal error:", err);
              toast.error("Payment failed");
            }}
          />
        </PayPalScriptProvider>
      )}
      */}

      <div className="mt-6 text-center text-sm text-muted-foreground">
        <p>Have your order details ready when you call</p>
      </div>
    </div>
  );
}
