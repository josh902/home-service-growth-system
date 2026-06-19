import type { BrandConfig } from "@/config/types";

/**
 * The brand "seed" — every clone replaces this file (+ public/brand assets).
 * `colors` documents the OKLCH values the semantic tokens in app/globals.css
 * are hand-tuned from; change both together when re-skinning for a new brand.
 */
export const brandConfig: BrandConfig = {
  industry: "plumbing",
  logo: {
    src: "/brand/logo.png",
    width: 400,
    height: 400,
    alt: "NovaFlow Plumbing",
  },
  logoMark: {
    src: "/brand/logo-mark.png",
    width: 96,
    height: 96,
    alt: "NovaFlow Plumbing",
  },
  fonts: {
    display: "Plus Jakarta Sans",
    body: "Public Sans",
  },
  colors: {
    primary: "oklch(0.40 0.07 252)",
    accent: "oklch(0.74 0.12 58)",
  },
  imageryDirection:
    "Real on-the-job photography: technicians at work, branded vehicles, before/after shots. No stock photos of generic smiling people, no illustrations, no AI-generated art.",
};
