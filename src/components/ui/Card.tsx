"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  color?: "purple" | "mint" | "yellow" | "pink" | "white";
  hover?: boolean;
}

const colorStyles = {
  purple: "bg-soft-purple",
  mint: "bg-mint-green",
  yellow: "bg-lemon-yellow",
  pink: "bg-pink-pastel",
  white: "bg-off-white",
};

export default function Card({
  children,
  className = "",
  color = "white",
  hover = true,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { x: -4, y: -4 } : {}}
      className={`
        brutal-card
        ${colorStyles[color]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
