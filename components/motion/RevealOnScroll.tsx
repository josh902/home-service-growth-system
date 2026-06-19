"use client";

import { motion, useReducedMotion } from "motion/react";

import { easeEntrance, fade, fadeUp } from "@/components/motion/motion-variants";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/** Animates in the first time it scrolls into view — for below-the-fold sections. */
export function RevealOnScroll({ children, className, delay = 0 }: RevealOnScrollProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={shouldReduceMotion ? fade : fadeUp}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.5,
        ease: easeEntrance,
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
