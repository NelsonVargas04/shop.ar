"use client";

import { useEffect, useState } from "react";
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/features/cart/hooks";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import Link from "next/link";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// We need to get product details somehow - we'll use a simple approach
// In a real app, you'd have product data in the cart or fetch it
export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, total, subtotal, tax, shipping, updateQuantity, removeItem, itemCount } = useCart();
  const [mounted, setMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle close with animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300); // Wait for animation to complete
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen && !isClosing) return null;

  // Get product details from cart items - no longer need mock data

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
        onClick={handleClose}
      />

      {/* Sidebar - slides from right, half screen width */}
      <div className={`absolute right-0 top-0 h-full w-full md:w-[480px] bg-gradient-to-b from-slate-900 to-slate-950 border-l border-orange-500/30 shadow-2xl ${isClosing ? 'animate-slideOut' : 'animate-slideIn'} overflow-hidden flex flex-col`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-orange-500/20 bg-slate-900/50">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-black text-white">Your Cart</h2>
            {mounted && itemCount > 0 && (
              <Badge variant="default" className="bg-orange-500 text-white">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Badge>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!mounted ? (
            // Loading state
            <div className="flex items-center justify-center h-40">
              <div className="animate-pulse text-gray-500">Loading cart...</div>
            </div>
          ) : items.length === 0 ? (
            // Empty cart
            <div className="flex flex-col items-center justify-center h-60 text-center">
              <ShoppingCart className="w-16 h-16 text-slate-700 mb-4" />
              <p className="text-gray-400 text-lg mb-2">Your cart is empty</p>
              <p className="text-gray-500 text-sm">Add some products to get started</p>
            </div>
          ) : (
            // Cart items
            items.map((item) => {
              return (
                <div
                  key={item.productId}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex gap-4 hover:border-orange-500/30 transition-colors"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-sm truncate">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1">
                      {item.category}
                    </p>
                    <p className="text-orange-400 font-bold mt-2">
                      ${item.price.toLocaleString("es-AR")}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="p-1.5 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2 bg-slate-700/50 rounded-lg p-1.5 border border-slate-600/50">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-600 rounded transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-white text-sm font-bold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-600 rounded transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {mounted && items.length > 0 && (
          <div className="p-6 border-t border-orange-500/20 bg-slate-900/50 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-white font-bold text-lg">
                ${subtotal.toLocaleString("es-AR")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Tax (21%)</span>
              <span className="text-white font-medium">
                ${tax.toLocaleString("es-AR")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Shipping</span>
              <span className={shipping === 0 ? "text-green-500 font-medium" : "text-orange-400 font-medium"}>
                {shipping === 0 ? "Free" : `${shipping}`}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-700">
              <span className="text-white font-bold text-lg">Total</span>
              <span className="text-orange-400 font-black text-2xl">
                ${total.toLocaleString("es-AR")}
              </span>
            </div>

            {/* Checkout Button */}
            <Link href="/checkout">
              <Button
                className="w-full bg-gradient-primary hover:shadow-glow text-white font-bold py-4 flex items-center justify-center gap-2 transition-all duration-300 rounded-xl text-lg"
              >
                Checkout
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>

            <button
              onClick={handleClose}
              className="w-full text-center text-gray-500 hover:text-white text-sm py-2 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideOut {
          from { transform: translateX(0); }
          to { transform: translateX(100%); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-fadeOut {
          animation: fadeOut 0.2s ease-out forwards;
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        .animate-slideOut {
          animation: slideOut 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
