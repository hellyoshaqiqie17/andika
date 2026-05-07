"use client";

import { motion } from "framer-motion";

interface SectionNumberProps {
  number: string;
  color?: "purple" | "mint" | "yellow" | "pink";
}

const colorStyles = {
  purple: "bg-soft-purple",
  mint: "bg-mint-green",
  yellow: "bg-lemon-yellow",
  pink: "bg-pink-pastel",
};

export default function SectionNumber({
  number,
  color = "purple",
}: SectionNumberProps) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`section-number ${colorStyles[color]}`}
    >
      {number}
    </motion.div>
  );
}
