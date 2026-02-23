import { useState, useCallback } from "react";
import { productService } from "./services";
import { Product, PaginatedResponse } from "@/lib/types";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 12,
    total: 0,
    totalPages: 0,
  });

  const fetchProducts = useCallback(
    async (
      page: number = 1,
      pageSize: number = 12,
      category?: string,
      search?: string
    ) => {
      setLoading(true);
      setError(null);
      try {
        const data = await productService.getAll(page, pageSize, category, search);
        if (data) {
          setProducts(data.data || []);
          setPagination({
            page: data.page || 1,
            pageSize: data.pageSize || pageSize,
            total: data.total || 0,
            totalPages: data.totalPages || 0,
          });
        } else {
          setError("Error al obtener productos");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchByCategory = useCallback(
    async (category: string, page: number = 1) => {
      await fetchProducts(page, 12, category);
    },
    [fetchProducts]
  );

  const searchProducts = useCallback(
    async (query: string) => {
      await fetchProducts(1, 12, undefined, query);
    },
    [fetchProducts]
  );

  return {
    products,
    loading,
    error,
    pagination,
    fetchProducts,
    fetchByCategory,
    searchProducts,
  };
};
