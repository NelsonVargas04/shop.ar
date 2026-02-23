import { Cart } from "./types";

// Calcular tax (IVA)
export const calculateTax = (subtotal: number): number => {
  return Math.round(subtotal * 0.21 * 100) / 100; // 21% de IVA
};

// Calcular shipping
export const calculateShipping = (total: number): number => {
  if (total === 0) return 0;
  if (total >= 100) return 0; // Envío gratis si es mayor o igual a 100
  return 5; // $5 de envío si es menor a 100
};

// Calcular total del carrito
export const calculateCartTotal = (items: Cart["items"]): Cart => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);
  const total = subtotal + tax + shipping;

  return {
    items,
    subtotal: Math.round(subtotal * 100) / 100,
    tax,
    shipping,
    total: Math.round(total * 100) / 100,
  };
};

// Formatear moneda
export const formatCurrency = (amount: number, currency: string = "ARS"): string => {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

// Formatear fecha
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

// Validar email
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
