"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  rotate?: boolean;
}

export default function FloatingElement({
  children,
  className = "",
  delay = 0,
  duration = 6,
  rotate = true,
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotate: rotate ? [0, 3, 0, -3, 0] : 0,
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
