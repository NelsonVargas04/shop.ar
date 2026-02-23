"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Categories } from "@/components/Categories";
import { ProductGrid } from "@/components/ProductGrid";
import { FeaturesSection } from "@/components/FeaturesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";
import { CartSidebar } from "@/components/CartSidebar";
import { Product } from "@/lib/types";
import { apiClient } from "@/services/api-client";

const PRODUCTS_PER_PAGE = 12;

// Función para normalizar nombres de categorías
export function normalizeCategoryName(category: string): string {
  // Categorías inválidas que vienen de la API
  const invalidCategories = [
    "change name",
    "change name mu",
    "cambiar nombre",
    "cambiar nombre mu",
  ];
  
  const lowerCategory = category.toLowerCase().trim();
  
  // Si es una categoría inválida, devolver "Clothes"
  if (invalidCategories.some(inv => lowerCategory.includes(inv))) {
    return "Clothes";
  }
  
  // Capitalizar primera letra
  return category.charAt(0).toUpperCase() + category.slice(1);
}

// Función para validar si una categoría es válida
export function isValidCategory(category: string): boolean {
  const lowerCategory = category.toLowerCase().trim();
  
  // Filtrar categorías que parecen errores de la API
  if (lowerCategory.includes("change name") || 
      lowerCategory.includes("cambiar nombre") ||
      lowerCategory.length < 2) {
    return false;
  }
  
  return true;
}

// Función para validar si un producto es legítimo
function isValidProduct(product: Product): boolean {
  // Filtrar productos sin nombre o con nombres muy cortos (probablemente basura)
  if (!product.name || product.name.length < 3) return false;

  // Filtrar si el nombre parece aleatorio (muchas consonantes seguidas, sin vocales)
  const consonantString = product.name.toLowerCase().replace(/[aeiouáéíóú\s]/g, "");
  if (consonantString.length > 6 && consonantString.length > product.name.length * 0.6) {
    return false;
  }

  // Filtrar si contiene palabras de prueba comunes
  const testWords = [
    "test",
    "pytest",
    "dummy",
    "fake",
    "placeholder",
    "asdasd",
    "asdadf",
    "jksdf",
    "qwert",
    "zxcvb",
  ];
  const nameL = product.name.toLowerCase();
  if (testWords.some((word) => nameL.includes(word))) return false;

  // Filtrar si no tiene descripción válida
  if (!product.description || product.description.length < 5) return false;

  // Filtrar si el precio es 0 o inválido
  if (product.price <= 0) return false;

  // Filtrar si la imagen no es válida
  if (!product.image || product.image.includes("placeholder.com")) return false;

  return true;
}
function mapEscuelajsProduct(apiProduct: {
  id: number;
  title: string;
  price: number;
  description: string;
  category: { id: number; name: string; image: string; slug: string };
  images: string[];
  creationAt: string;
  updatedAt: string;
}): Product {
  let categoryName = apiProduct.category.name;
  
  // Normalizar el nombre de la categoría
  if (!isValidCategory(categoryName)) {
    categoryName = "Clothes";
  } else {
    categoryName = normalizeCategoryName(categoryName);
  }
  
  return {
    id: apiProduct.id.toString(),
    name: apiProduct.title,
    description: apiProduct.description,
    price: Math.round(apiProduct.price),
    originalPrice: Math.round(apiProduct.price * 1.2),
    image: apiProduct.images[0] || "https://via.placeholder.com/400x300",
    category: categoryName,
    stock: Math.floor(Math.random() * 50) + 5,
    rating: Math.round((Math.random() * 2 + 3.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 500),
    sku: `SKU-${apiProduct.id}`,
    createdAt: new Date(apiProduct.creationAt),
    updatedAt: new Date(apiProduct.updatedAt),
  };
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const apiProducts = await apiClient.getEscuelajsProducts(50); // Obtener más para tener categorías variadas
        
        const mappedProducts = apiProducts.map(mapEscuelajsProduct);
        
        // Filtrar productos rotos o inválidos
        const validProducts = mappedProducts.filter(isValidProduct);
        
        // Obtener categorías únicas de los productos válidos
        const uniqueCategories = Array.from(
          new Set(validProducts.map((p: Product) => p.category))
        ) as string[];
        setCategories(uniqueCategories);
        
        setProducts(validProducts);
        setFilteredProducts(validProducts);
        setError(null);
      } catch (err) {
        console.error("Error loading products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1); // Reset to first page when category changes
    if (categoryId === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (p) => p.category.toLowerCase() === categoryId.toLowerCase()
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-visible">
      <Header onCartClick={() => setIsCartOpen(true)} />
      <HeroSection />
      <Categories 
        onCategoryChange={handleCategoryChange} 
        categories={categories}
      />
      {loading && (
        <div className="py-20 text-center">
          <p className="text-xl text-gray-400">Loading products...</p>
        </div>
      )}
      {error && (
        <div className="py-20 text-center">
          <p className="text-xl text-red-400">{error}</p>
        </div>
      )}
      {!loading && !error && (
        <>
          {(() => {
            const totalPages = Math.ceil(
              filteredProducts.length / PRODUCTS_PER_PAGE
            );
            const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
            const endIdx = startIdx + PRODUCTS_PER_PAGE;
            const paginatedProducts = filteredProducts.slice(startIdx, endIdx);

            return (
              <ProductGrid
                products={paginatedProducts}
                title={
                  selectedCategory === "all"
                    ? "All Products"
                    : `Products - ${selectedCategory}`
                }
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            );
          })()}
        </>
      )}
      <TestimonialsSection />
      <FeaturesSection />
      <Footer />

      {/* Cart Sidebar - rendered at page level to avoid clipping */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}
