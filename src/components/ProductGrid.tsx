"use client";

import { useState } from "react";
import { Container } from "./ui/Container";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";
import { Pagination } from "./Pagination";
import { Product } from "@/lib/types";
import { useToast } from "./ui/Toast";

interface ProductGridProps {
  products: Product[];
  title?: string;
  loading?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export function ProductGrid({
  products,
  title = "All Products",
  loading = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toasts, ToastContainer } = useToast();
  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-950">
        <Container>
          <h2 className="text-3xl font-black text-white mb-8">{title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="bg-slate-800/50 rounded-lg h-96 animate-pulse border border-slate-700/50"
              />
            ))}
          </div>
        </Container>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <Container>
          <div className="text-center">
            <p className="text-gray-400 text-lg">
              No products available
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-950">
      <Container>
        <div className="mb-12">
          <h2 className="text-3xl font-black text-white mb-2">{title}</h2>
          <p className="text-gray-500 text-sm">
            {products.length} {products.length === 1 ? "producto" : "productos"} disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product}
              onClick={() => {
                setSelectedProduct(product);
                setIsModalOpen(true);
              }}
            />
          ))}
        </div>

        {onPageChange && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        )}
      </Container>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
      />

      {/* Toast Notifications */}
      <ToastContainer />
    </section>
  );
}
