import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartStore {
  cartId: string | null;
  setCartId: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartId: null,
      setCartId: (id: string) => set({ cartId: id }),
      clearCart: () => set({ cartId: null }),
    }),
    {
      name: "cart-storage",
    }
  )
);
