import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Cart, CartItem, Product } from "@/lib/types";
import { calculateCartTotal } from "@/lib/utils";

interface CartStore {
  cart: Cart;
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

const initialCart: Cart = {
  items: [],
  total: 0,
  subtotal: 0,
  tax: 0,
  shipping: 0,
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: initialCart,

      addItem: (product: Product, quantity: number) => {
        set((state) => {
          const existingItem = state.cart.items.find(
            (item) => item.productId === product.id
          );

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.cart.items.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            newItems = [
              ...state.cart.items,
              {
                productId: product.id,
                quantity,
                price: product.price,
                // Store full product details
                name: product.name,
                image: product.image,
                category: product.category,
              },
            ];
          }

          return { cart: calculateCartTotal(newItems) };
        });
      },

      removeItem: (productId: string) => {
        set((state) => {
          const newItems = state.cart.items.filter(
            (item) => item.productId !== productId
          );
          return { cart: calculateCartTotal(newItems) };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            const newItems = state.cart.items.filter(
              (item) => item.productId !== productId
            );
            return { cart: calculateCartTotal(newItems) };
          }

          const newItems = state.cart.items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          );
          return { cart: calculateCartTotal(newItems) };
        });
      },

      clearCart: () => {
        set({ cart: initialCart });
      },

      getCartTotal: () => {
        return get().cart.total;
      },

      getCartItemCount: () => {
        return get().cart.items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "cart-storage",
    }
  )
);
