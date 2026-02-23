"use client";

import { Product } from "@/lib/types";
import { Badge } from "./ui/Badge";
import { Star, Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const discount =
    product.originalPrice && product.originalPrice > 0
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

  return (
    <div
      onClick={onClick}
      className="flex flex-col h-full rounded-lg overflow-hidden transition-all duration-300 cursor-pointer border border-slate-700/50 hover:border-orange-500/50 bg-slate-800/30 hover:bg-slate-800/50"
    >
      {/* Image Container */}
      <div className="relative h-56 sm:h-64 bg-gradient-to-br from-slate-800 to-slate-700 overflow-hidden flex-shrink-0">
          <img
            src={product.image || "https://via.placeholder.com/400x300"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Image Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {discount > 0 && (
              <Badge variant="danger" className="bg-red-600 text-white text-xs font-bold px-3 py-1">
                -{discount}%
              </Badge>
            )}
            {product.stock < 10 && product.stock > 0 && (
              <Badge
                variant="warning"
                className="bg-yellow-600 text-white text-xs px-3 py-1"
              >
                Low stock
              </Badge>
            )}
            {product.stock === 0 && (
              <Badge variant="danger" className="bg-slate-700 text-white text-xs px-3 py-1">
                Out of stock
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-4 right-4 p-2.5 bg-slate-950/70 backdrop-blur rounded-full hover:bg-orange-500 transition-colors duration-300 group/fav"
          >
            <Heart
              className={`w-5 h-5 transition-all ${
                isFavorite
                  ? "text-red-500 fill-red-500"
                  : "text-gray-300 group-hover/fav:text-white"
              }`}
            />
          </button>
        </div>

      {/* Content */}
      <div className="p-5 flex flex-col h-full">
        {/* Category Tag */}
        <p className="text-xs text-orange-400 font-bold uppercase tracking-wider mb-2">
          {product.category}
        </p>

        {/* Title */}
        <h3 className="text-sm font-bold text-white mb-3 line-clamp-2 group-hover:text-orange-400 transition duration-300 cursor-pointer">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.round(product.rating || 0)
                      ? "text-orange-500 fill-orange-500"
                      : "text-slate-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              ({product.reviews || 0})
            </span>
          </div>
        )}

        {/* Price Section */}
        <div className="mt-auto pt-3 border-t border-slate-700/50">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white">
              ${product.price.toLocaleString("es-AR")}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toLocaleString("es-AR")}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {product.stock > 0
              ? `${product.stock} available`
              : "Out of stock"}
          </p>
        </div>
      </div>
    </div>
  );
}
