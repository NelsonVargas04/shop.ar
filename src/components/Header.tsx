"use client";

import { ShoppingCart, Search, Flame } from "lucide-react";
import { useCart } from "@/features/cart/hooks";
import { useState, useEffect } from "react";
import Link from "next/link";

interface HeaderProps {
  onCartClick?: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { itemCount } = useCart();
  const [searchValue, setSearchValue] = useState("");
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch with persisted cart
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-orange-500/20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 backdrop-blur-xl shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar - Promo */}
        <div className="border-b border-orange-500/10 py-2 text-center text-xs sm:text-sm">
          <p className="text-gray-400">
            🎁 <span className="text-orange-400 font-semibold">FREE SHIPPING</span> on orders over $100
          </p>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between gap-4 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition group">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/30 rounded-lg blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="text-xl font-black text-white">shop.ar</p>
              <p className="text-xs text-orange-400 font-semibold">ONLINE STORE</p>
            </div>
          </Link>

          {/* Search Bar - Mejorada */}
          <div className="flex-1 max-w-md mx-4 sm:mx-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-full blur-xl transition-all duration-300" />
              <div className="relative flex items-center">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="w-full bg-slate-800/50 border border-orange-500/30 rounded-full py-3 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all duration-300 hover:border-orange-500/50"
                />
              </div>
            </div>
          </div>

          {/* Cart Button - Opens Sidebar */}
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-2 bg-gradient-primary hover:shadow-glow text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 group cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Cart</span>
            {mounted && itemCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
