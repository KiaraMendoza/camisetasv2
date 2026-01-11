import CartView from "@/components/cart/CartView";

export const metadata = {
  title: "Shopping Cart | T-Shirt Store",
  description: "Review your cart and proceed to checkout",
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
      <CartView />
    </div>
  );
}
