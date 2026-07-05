"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Animation delay in seconds. */
  delay?: number;
  /** Slide direction. */
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

/** Fade + slide into view on scroll. Respects prefers-reduced-motion. */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const reduce = useReducedMotion();

  const offset = 32;
  const initial = reduce
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: direction === "up" ? offset : direction === "down" ? -offset : 0,
        x: direction === "left" ? offset : direction === "right" ? -offset : 0,
      };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
