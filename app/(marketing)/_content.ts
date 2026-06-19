import type { ProcessStep } from "@/features/marketing/components/ProcessSteps";
import type { TrustItem, TrustRating } from "@/features/marketing/components/TrustBar";

export const heroContent = {
  eyebrow: "Licensed & insured · serving Halifax, NS",
  headline: "Plumbing problems fixed fast — by people who actually pick up the phone.",
  subheadline:
    "From a dripping faucet to a burst pipe at midnight, NovaFlow sends a licensed plumber to your door with upfront pricing and no surprise charges.",
  primaryCta: { label: "Get my free estimate", href: "/contact" },
  secondaryCta: { label: "Browse our services", href: "/services" },
  media: {
    src: "/brand/images/placeholder.svg",
    alt: "A licensed NovaFlow plumber kneeling beside his tool bag, working on copper pipework under a kitchen sink",
  },
  badge: { icon: "Star", value: "4.9 / 5", label: "200+ verified Halifax reviews" },
};

export const trustRating: TrustRating = {
  value: "4.9 / 5",
  label: "Average rating",
  description: "From 200+ reviews on Google",
};

export const trustItems: TrustItem[] = [
  { icon: "ShieldCheck", label: "Licensed & insured", description: "Every technician, every visit", detail: "NS License #MP-2847" },
  { icon: "Clock", label: "Same-day service", description: "Most calls returned within 1 hour" },
  { icon: "Award", label: "Workmanship guarantee", description: "1-year written warranty on all labor" },
  { icon: "ThumbsUp", label: "2,300+ jobs completed", description: "Serving Halifax since 2018" },
];

export const servicesIntro = {
  eyebrow: "What we do",
  title: "Plumbing services for every room in the house",
  description:
    "From routine repairs to full-scale installs, our licensed plumbers handle it with upfront pricing and a written guarantee.",
};

export const processContent = {
  eyebrow: "How it works",
  title: "Getting it fixed is simple",
  description: "No runaround, no guesswork — just a clear path from your call to a finished job.",
  steps: [
    {
      title: "Call or request online",
      description: "Tell us what's going on and we'll get a licensed plumber on the calendar — often the same day.",
    },
    {
      title: "We diagnose it right",
      description: "Camera inspection and proper diagnostics find the real problem, not just the symptom.",
    },
    {
      title: "Upfront price, then we fix it",
      description: "You approve the price before any work starts. No surprise charges when the job is done.",
    },
    {
      title: "Guaranteed follow-up",
      description: "Every repair is backed by a written workmanship guarantee — if it's not right, we make it right.",
    },
  ] satisfies ProcessStep[],
};

export const testimonialsIntro = {
  eyebrow: "What homeowners say",
  title: "Trusted by homeowners across the Halifax area",
  description: "Real feedback from real customers — pulled from our verified review profiles.",
};

export const faqIntro = {
  eyebrow: "Common questions",
  title: "Answers before you call",
  description: "Can't find what you're looking for? Call (902) 555-0142 — a real person answers, not a call center.",
};

export const ctaContent = {
  title: "Still dealing with it? Get it fixed today.",
  description: "Call (902) 555-0142 or request online — no obligation, no pressure.",
  primaryCta: { label: "Get my free estimate", href: "/contact" },
};
