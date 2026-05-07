"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const variantStyles = {
  primary: "bg-dark text-off-white hover:bg-dark/90",
  secondary: "bg-soft-purple text-dark hover:bg-soft-purple/90",
  outline: "bg-transparent text-dark hover:bg-dark/5",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: -2, y: -2 }}
      whileTap={{ scale: 0.98, x: 2, y: 2 }}
      className={`
        brutal-btn
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
