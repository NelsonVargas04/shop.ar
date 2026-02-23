import { z } from "zod";

// Validación de Producto
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "El nombre es requerido"),
  description: z.string(),
  price: z.number().positive("El precio debe ser positivo"),
  originalPrice: z.number().optional(),
  image: z.string().url("La imagen debe ser una URL válida"),
  category: z.string(),
  stock: z.number().int().nonnegative(),
  rating: z.number().min(0).max(5).optional(),
  reviews: z.number().int().nonnegative().optional(),
  sku: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Validación de Carrito
export const CartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
  price: z.number().positive(),
});

export const CartSchema = z.object({
  items: z.array(CartItemSchema),
  total: z.number().nonnegative(),
  subtotal: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  shipping: z.number().nonnegative(),
});

// Validación de Dirección
export const AddressSchema = z.object({
  street: z.string().min(1, "La calle es requerida"),
  city: z.string().min(1, "La ciudad es requerida"),
  state: z.string().min(1, "El estado es requerido"),
  postalCode: z.string().min(1, "El código postal es requerido"),
  country: z.string().min(1, "El país es requerido"),
  phone: z.string().min(1, "El teléfono es requerido"),
});

// Validación de Pedido
export const OrderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  items: z.array(CartItemSchema),
  total: z.number().positive(),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
  shippingAddress: AddressSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Validación de Checkout (formulario)
export const CheckoutFormSchema = z.object({
  email: z.string().email("Email inválido"),
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  address: AddressSchema,
  paymentMethod: z.enum(["credit_card", "mercado_pago", "transfer"]),
});

export type CheckoutFormData = z.infer<typeof CheckoutFormSchema>;
