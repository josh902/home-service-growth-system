import type { ServiceEntry } from "@/config/types";

export const servicesConfig: ServiceEntry[] = [
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    shortDescription: "Fast, thorough clearing for slow or blocked drains — no guesswork, no return visits.",
    longDescription:
      "Slow drains and recurring clogs are usually a symptom of a bigger buildup further down the line. We use camera inspection and professional-grade hydro-jetting to clear the full length of the pipe — not just the visible blockage — so the problem doesn't come back in three weeks.",
    icon: "Droplets",
    heroImage: {
      src: "/brand/images/service-drain.jpg",
      alt: "A NovaFlow technician feeding a drain auger into a residential floor drain to clear a stubborn clog",
    },
    features: [
      "Camera inspection to find the real cause",
      "Hydro-jetting for full-line clearing",
      "Safe for older and newer pipe materials",
      "Upfront pricing before any work begins",
    ],
    relatedSlugs: ["pipe-repair", "leak-detection"],
    isFeatured: true,
  },
  {
    slug: "water-heater-repair",
    name: "Water Heater Repair & Installation",
    shortDescription: "Tank and tankless service, repair, and replacement — sized and installed right.",
    longDescription:
      "From a pilot light that won't stay lit to a full tank replacement, we service every major brand of tank and tankless water heater. When it's time to replace, we'll size the right unit for your household and handle permitting, removal, and installation in a single visit.",
    icon: "Flame",
    heroImage: {
      src: "/brand/images/service-water-heater.jpg",
      alt: "A NovaFlow technician installing a residential tank water heater in a home utility room",
    },
    features: [
      "Tank and tankless systems, gas and electric",
      "Same-week installation in most cases",
      "Honest repair-vs-replace recommendations",
      "Manufacturer-backed warranty on new units",
    ],
    relatedSlugs: ["leak-detection", "fixture-installation"],
    isFeatured: true,
  },
  {
    slug: "leak-detection",
    name: "Leak Detection & Repair",
    shortDescription: "Pinpoint hidden leaks before they become water damage and mold.",
    longDescription:
      "A rising water bill or a damp spot on the ceiling can mean a slow leak hiding behind a wall or under a slab. Our acoustic and thermal-imaging detection finds the source without tearing your home apart, so we fix exactly what's wrong — and nothing else.",
    icon: "Search",
    heroImage: {
      src: "/brand/images/service-leak-detection.png",
      alt: "A NovaFlow technician using a leak-detection device to pinpoint a hidden leak behind drywall",
    },
    features: [
      "Non-invasive acoustic & thermal detection",
      "Slab leak and wall leak specialists",
      "Minimal-access repair techniques",
      "Documentation provided for insurance claims",
    ],
    relatedSlugs: ["pipe-repair", "drain-cleaning"],
    isFeatured: true,
  },
  {
    slug: "pipe-repair",
    name: "Pipe Repair & Repiping",
    shortDescription: "Spot repairs to full repipes — built to last, not just to pass inspection.",
    longDescription:
      "Corroded galvanized pipe, recurring pinhole leaks, or visible rust in your water are all signs your plumbing is reaching the end of its life. We handle everything from a single section repair to a full whole-home repipe, with minimal disruption to your walls and floors.",
    icon: "Wrench",
    heroImage: {
      src: "/brand/images/pipe-repair.jpg",
      alt: "A NovaFlow technician soldering a copper pipe joint during a repair under a kitchen sink",
    },
    features: [
      "Spot repairs and full repipe options",
      "Copper, PEX, and code-compliant materials",
      "Wall and floor patching included",
      "Multi-year workmanship guarantee",
    ],
    relatedSlugs: ["leak-detection", "drain-cleaning"],
  },
  {
    slug: "fixture-installation",
    name: "Fixture & Appliance Installation",
    shortDescription: "Faucets, toilets, sinks, garbage disposals, and washing-machine hookups — done cleanly.",
    longDescription:
      "Whether you're remodeling a bathroom or just replacing a leaky faucet, proper fixture installation is what separates a clean, leak-free finish from a callback waiting to happen. We install what you've purchased or help you choose fixtures that fit your space and budget.",
    icon: "ShowerHead",
    heroImage: {
      src: "/brand/images/placeholder.svg",
      alt: "A NovaFlow technician installing a new bathroom faucet at a vanity sink",
    },
    features: [
      "Faucets, toilets, sinks & disposals",
      "Washing machine & dishwasher hookups",
      "Fixture sourcing assistance available",
      "Old fixture removal & haul-away included",
    ],
    relatedSlugs: ["water-heater-repair", "pipe-repair"],
  },
  {
    slug: "emergency-plumbing",
    name: "Emergency Plumbing",
    shortDescription: "Burst pipes, major leaks, sewage backups — same-day response, every day of the week.",
    longDescription:
      "Plumbing emergencies don't wait for business hours, and neither do we. A burst pipe or sewage backup can cause thousands in damage in the time it takes to find a plumber — our team is equipped to respond fast, stop the damage, and start the repair the same day.",
    icon: "AlertTriangle",
    heroImage: {
      src: "/brand/images/service-emergency-plumbing.png",
      alt: "A NovaFlow technician shutting off a water supply valve during a late-night emergency call",
    },
    features: [
      "Same-day emergency response",
      "Burst pipe & active leak mitigation",
      "Sewage backup cleanup & repair",
      "Direct line to a real person — not a call center",
    ],
    relatedSlugs: ["leak-detection", "pipe-repair"],
    isFeatured: true,
  },
];
