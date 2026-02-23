"use client";

import { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-orange-500 text-white hover:bg-orange-600",
        outline: "border border-gray-600 text-gray-300 hover:bg-gray-800",
        ghost: "hover:bg-gray-800 text-gray-300",
        secondary: "bg-gray-800 text-gray-100 hover:bg-gray-700",
      },
      size: {
        default: "px-4 py-2 text-sm",
        sm: "px-3 py-1 text-xs",
        lg: "px-6 py-3 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface CategoryBadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  icon?: ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export function CategoryBadge({
  variant = "default",
  size,
  children,
  icon,
  isActive = false,
  onClick,
  className,
}: CategoryBadgeProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        badgeVariants({
          variant: isActive ? "default" : variant,
          size,
        }),
        className
      )}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
}
