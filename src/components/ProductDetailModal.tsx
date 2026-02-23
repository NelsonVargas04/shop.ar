"use client";

import { Product } from "@/lib/types";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { Star, ShoppingCart, Heart, X, Check } from "lucide-react";
import { useCart } from "@/features/cart/hooks";
import { useState, useEffect } from "react";
import { showToast } from "./ui/Toast";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  // Reset quantity when modal opens with new product
  useEffect(() => {
    if (product) {
      setQuantity(1);
    }
  }, [product]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const discount =
    product.originalPrice && product.originalPrice > 0
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    showToast(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to your cart successfully!`, "success");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border border-orange-500/30 rounded-2xl shadow-2xl animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-700/80 hover:bg-slate-600 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="relative h-64 md:h-auto bg-gradient-to-br from-slate-700 to-slate-800">
            <img
              src={product.image || "https://via.placeholder.com/400x300"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {discount > 0 && (
                <Badge variant="danger" className="bg-red-600 text-white text-sm font-bold px-4 py-1.5">
                  -{discount}% OFF
                </Badge>
              )}
              {product.stock < 10 && product.stock > 0 && (
                <Badge variant="warning" className="bg-yellow-600 text-white text-sm px-4 py-1.5">
                  Low Stock
                </Badge>
              )}
              {product.stock === 0 && (
                <Badge variant="danger" className="bg-slate-600 text-white text-sm px-4 py-1.5">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="absolute bottom-4 right-4 p-3 bg-slate-900/70 backdrop-blur rounded-full hover:bg-orange-500 transition-colors"
            >
              <Heart
                className={`w-6 h-6 transition-all ${
                  isFavorite
                    ? "text-red-500 fill-red-500"
                    : "text-white"
                }`}
              />
            </button>
          </div>

          {/* Details Section */}
          <div className="p-6 md:p-8 flex flex-col">
            {/* Category */}
            <p className="text-sm text-orange-400 font-bold uppercase tracking-wider mb-2">
              {product.category}
            </p>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              {product.name}
            </h2>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(product.rating || 0)
                          ? "text-orange-500 fill-orange-500"
                          : "text-slate-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-400">
                  {product.rating.toFixed(1)} ({product.reviews || 0} reviews)
                </span>
              </div>
            )}

            {/* Description */}
            <p className="text-gray-300 mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* SKU */}
            <p className="text-sm text-gray-500 mb-4">
              SKU: <span className="text-gray-400">{product.sku}</span>
            </p>

            {/* Price */}
            <div className="mb-6 pb-6 border-b border-slate-700/50">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-white">
                  ${product.price.toLocaleString("es-AR")}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ${product.originalPrice.toLocaleString("es-AR")}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {product.stock > 0
                  ? `${product.stock} units available`
                  : "Currently unavailable"}
              </p>
            </div>

            {/* Quantity Selector & Add to Cart */}
            {product.stock > 0 ? (
              <div className="mt-auto">
                <div className="mb-4">
                  <label className="text-sm text-gray-400 mb-2 block">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4 bg-slate-700/50 rounded-xl p-3 border border-slate-600/50 w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors text-xl font-bold"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.min(
                            product.stock,
                            Math.max(1, parseInt(e.target.value) || 1)
                          )
                        )
                      }
                      className="w-16 text-center text-white bg-transparent text-lg font-bold outline-none"
                    />
                    <button
                      onClick={() =>
                        setQuantity(Math.min(product.stock, quantity + 1))
                      }
                      className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-600 rounded-lg transition-colors text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  className="w-full font-bold py-4 flex items-center justify-center gap-3 transition-all duration-300 rounded-xl bg-gradient-primary hover:shadow-glow"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart - ${(product.price * quantity).toLocaleString("es-AR")}
                </Button>
              </div>
            ) : (
              <Button
                disabled
                className="w-full bg-slate-700 text-slate-400 font-bold py-4 cursor-not-allowed rounded-xl mt-auto"
              >
                Out of Stock
              </Button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0;
            transform: scale(0.95);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
