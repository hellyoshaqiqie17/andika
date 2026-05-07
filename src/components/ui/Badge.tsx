"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  color?: "purple" | "mint" | "yellow" | "pink";
  className?: string;
}

const colorStyles = {
  purple: "bg-soft-purple",
  mint: "bg-mint-green",
  yellow: "bg-lemon-yellow",
  pink: "bg-pink-pastel",
};

export default function Badge({
  children,
  color = "purple",
  className = "",
}: BadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, rotate: -2 }}
      className={`
        sticker
        ${colorStyles[color]}
        ${className}
      `}
    >
      {children}
    </motion.span>
  );
}
