// Servicios de Ordenes
import { apiClient } from "@/services/api-client";
import { Order, ApiResponse } from "@/lib/types";

export const orderService = {
  // Crear una orden
  create: async (orderData: any) => {
    const response = await apiClient.post<ApiResponse<Order>>(
      "/orders",
      orderData
    );
    return response.data;
  },

  // Obtener orden por ID
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Order>>(
      `/orders/${id}`
    );
    return response.data;
  },

  // Obtener órdenes del usuario
  getUserOrders: async () => {
    const response = await apiClient.get<ApiResponse<Order[]>>(
      "/orders/my-orders"
    );
    return response.data;
  },

  // Actualizar estado de orden
  updateStatus: async (id: string, status: string) => {
    const response = await apiClient.patch<ApiResponse<Order>>(
      `/orders/${id}`,
      { status }
    );
    return response.data;
  },
};
