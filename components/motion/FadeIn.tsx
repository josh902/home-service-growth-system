"use client";

import { motion, useReducedMotion } from "motion/react";

import { easeEntrance, fade, fadeUp } from "@/components/motion/motion-variants";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/** Animates in on mount — for above-the-fold content already in the viewport on load. */
export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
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
