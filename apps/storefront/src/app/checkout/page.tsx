import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata = {
  title: "Checkout | T-Shirt Store",
  description: "Complete your purchase",
};

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
