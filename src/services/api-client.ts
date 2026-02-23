import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

// API de escuelajs.co para productos
const ESCUELAJS_API_URL = "https://api.escuelajs.co/api/v1";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Interceptor para requests
    this.client.interceptors.request.use((config) => {
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Interceptor para responses
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Manejar expiración de token
          if (typeof window !== "undefined") {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig) {
    return this.client.get<T>(url, config);
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.client.post<T>(url, data, config);
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.client.put<T>(url, data, config);
  }

  async delete<T>(url: string, config?: AxiosRequestConfig) {
    return this.client.delete<T>(url, config);
  }

  async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
    return this.client.patch<T>(url, data, config);
  }

  // Métodos para Escuelajs API (productos públicos)
  async getEscuelajsProducts(limit: number = 20, offset: number = 0) {
    try {
      const response = await axios.get(
        `${ESCUELAJS_API_URL}/products?limit=${limit}&offset=${offset}`
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching products from Escuelajs:", error);
      throw error;
    }
  }

  async getEscuelajsCategories() {
    try {
      const response = await axios.get(`${ESCUELAJS_API_URL}/categories`);
      return response.data;
    } catch (error) {
      console.error("Error fetching categories from Escuelajs:", error);
      throw error;
    }
  }

  async getEscuelajsProductById(id: number) {
    try {
      const response = await axios.get(`${ESCUELAJS_API_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching product from Escuelajs:", error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
