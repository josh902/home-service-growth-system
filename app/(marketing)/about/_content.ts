import type { TrustItem } from "@/features/marketing/components/TrustBar";

export const aboutStory = {
  eyebrow: "Our story",
  title: "Built on referrals, not advertising gimmicks",
  paragraphs: [
    "NovaFlow Plumbing started in 2014 with one truck and a simple idea: show up when you say you will, charge what you quote, and fix it right the first time. A decade later, that's still the whole business plan.",
    "We're a locally owned, family-run company — not a franchise, not a private-equity roll-up. Every plumber on our team is licensed, background-checked, and trained the NovaFlow way: diagnose first, explain clearly, and never recommend work that isn't actually needed.",
    "Most of our calls today come from referrals — neighbors telling neighbors. We'd like to think that says more about how we do business than any ad ever could.",
  ],
  media: {
    src: "/brand/images/placeholder.svg",
    alt: "The NovaFlow team on a job site — replace with real on-the-job photography",
  },
};

export const aboutTrustItems: TrustItem[] = [
  { icon: "Hammer", label: "Family owned since 2014", description: "Locally operated, not a franchise" },
  { icon: "ShieldCheck", label: "Licensed master plumbers", description: "Background-checked, fully insured" },
  { icon: "ThumbsUp", label: "10,000+ jobs completed", description: "Across the greater Halifax area" },
  { icon: "Award", label: "Written satisfaction guarantee", description: "On every repair and install" },
];

export const serviceAreaContent = {
  eyebrow: "Where we work",
  title: "Proudly serving the greater Halifax area",
  description:
    "If you're nearby and not sure whether we cover your neighborhood, give us a call — we're often able to extend service for repeat customers and referrals.",
};

export const aboutTestimonialsIntro = {
  eyebrow: "From the neighborhood",
  title: "What it's like to work with us",
};

export const aboutCta = {
  title: "Ready to experience the NovaFlow difference?",
  description: "Tell us what's going on and we'll get a licensed local plumber out to take a look — usually the same day.",
  primaryCta: { label: "Request a free estimate", href: "/contact" },
};
