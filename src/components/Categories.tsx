"use client";

import { Container } from "./ui/Container";
import { CategoryBadge } from "./ui/CategoryBadge";
import {
  Zap,
  Shirt,
  Sofa,
  Smartphone,
  Cpu,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";

// Category mapping with English labels
const CATEGORY_LABELS: { [key: string]: { label: string; icon: any } } = {
  kursi: { label: "Kursi", icon: Shirt },
  electronics: { label: "Electronics", icon: Cpu },
  clothes: { label: "Clothing", icon: Shirt },
  furniture: { label: "Furniture", icon: Sofa },
  shoes: { label: "Shoes", icon: Smartphone },
  miscellaneous: { label: "Other", icon: Zap },
};

interface CategoriesProps {
  onCategoryChange?: (categoryId: string) => void;
  categories?: string[];
}

export function Categories({ onCategoryChange, categories = [] }: CategoriesProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  // Build category list with "All" at the beginning
  const displayCategories = [
    { id: "all", label: "All", icon: ShoppingBag },
    ...categories.map((cat) => ({
      id: cat,
      label: CATEGORY_LABELS[cat.toLowerCase()]?.label || cat,
      icon: CATEGORY_LABELS[cat.toLowerCase()]?.icon || Zap,
    })),
  ];

  return (
    <section className="py-10 border-b border-slate-700/50 bg-gradient-to-b from-slate-950 to-slate-900/50">
      <Container>
        <div>
          <h2 className="text-2xl font-black text-white mb-8">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {displayCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <CategoryBadge
                  key={category.id}
                  isActive={activeCategory === category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  icon={<IconComponent className="w-4 h-4" />}
                  variant={
                    activeCategory === category.id ? "default" : "secondary"
                  }
                  size="default"
                >
                  {category.label}
                </CategoryBadge>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
