// Servicios de Productos
import { apiClient } from "@/services/api-client";
import { Product, ApiResponse, PaginatedResponse } from "@/lib/types";

export const productService = {
  // Obtener todos los productos
  getAll: async (
    page: number = 1,
    pageSize: number = 12,
    category?: string,
    search?: string
  ) => {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...(category && { category }),
      ...(search && { search }),
    });

    const response = await apiClient.get<PaginatedResponse<Product>>(
      `/products?${params}`
    );
    return response.data;
  },

  // Obtener producto por ID
  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Product>>(
      `/products/${id}`
    );
    return response.data;
  },

  // Obtener productos destacados
  getFeatured: async (limit: number = 6) => {
    const response = await apiClient.get<ApiResponse<Product[]>>(
      `/products/featured?limit=${limit}`
    );
    return response.data;
  },

  // Buscar productos
  search: async (query: string) => {
    const response = await apiClient.get<PaginatedResponse<Product>>(
      `/products/search?q=${query}`
    );
    return response.data;
  },

  // Obtener categorías
  getCategories: async () => {
    const response = await apiClient.get<ApiResponse<string[]>>(
      "/products/categories"
    );
    return response.data;
  },
};
