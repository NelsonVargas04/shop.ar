"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import { ReactNode } from "react";

const cardVariants = cva(
  "rounded-lg overflow-hidden transition-all duration-300",
  {
    variants: {
      variant: {
        default:
          "bg-gray-800 border border-gray-700 hover:border-gray-600 hover:shadow-xl hover:shadow-orange-500/20",
        elevated:
          "bg-gray-850 shadow-lg hover:shadow-2xl hover:shadow-orange-500/30",
        flat: "bg-gray-900 hover:bg-gray-800",
      },
      clickable: {
        true: "cursor-pointer hover:scale-105 transform",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      clickable: false,
    },
  }
);

interface CardProps extends VariantProps<typeof cardVariants> {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({
  variant,
  clickable,
  children,
  className,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(cardVariants({ variant, clickable }), className)}
    >
      {children}
    </div>
  );
}
