import type { Variants } from "motion/react";

export const easeEntrance = [0.16, 1, 0.3, 1] as const;
export const easeExit = [0.4, 0, 0.2, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};
