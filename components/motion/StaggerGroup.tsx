"use client";

import { Children } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { easeEntrance, fade, fadeUp } from "@/components/motion/motion-variants";

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

/** Wraps a list/grid of items and reveals them in sequence as the group scrolls into view. */
export function StaggerGroup({ children, className, stagger = 0.08 }: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : stagger },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={container}
    >
      {Children.map(children, (child) => (
        <motion.div
          variants={shouldReduceMotion ? fade : fadeUp}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.4, ease: easeEntrance }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
