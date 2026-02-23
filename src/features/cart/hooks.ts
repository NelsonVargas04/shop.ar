import { useCartStore } from "./store";

export const useCart = () => {
  const {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
  } = useCartStore();

  return {
    cart,
    items: cart.items,
    total: cart.total,
    subtotal: cart.subtotal,
    tax: cart.tax,
    shipping: cart.shipping,
    itemCount: getCartItemCount(),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotal,
    isEmpty: cart.items.length === 0,
  };
};
