import type { SiteConfig } from "@/config/types";

export const siteConfig: SiteConfig = {
  businessName: "NovaFlow Plumbing",
  legalName: "NovaFlow Plumbing LLC",
  tagline: "Fast, honest plumbing — done right the first time",
  description:
    "Licensed, insured plumbers serving Halifax and the surrounding area. Same-day service, upfront pricing, and work backed by a written guarantee.",
  url: "https://novaflowplumbing.com",
  locale: "en-CA",
  themeColor: "#2b4960",
  contact: {
    phone: "(902) 555-0142",
    phoneHref: "tel:+19025550142",
    email: "service@novaflowplumbing.com",
    address: {
      street: "182 Chain Lake Drive, Suite 110",
      city: "Halifax",
      state: "NS",
      zip: "B3S 1A1",
    },
    hours: [
      { days: "Mon – Fri", hours: "7:00 AM – 7:00 PM" },
      { days: "Saturday", hours: "8:00 AM – 4:00 PM" },
      { days: "Sunday", hours: "Emergency calls only" },
    ],
  },
  social: {
    facebook: "https://facebook.com/novaflowplumbing",
    instagram: "https://instagram.com/novaflowplumbing",
    google: "https://g.page/novaflowplumbing",
    yelp: "https://yelp.com/biz/novaflow-plumbing-halifax",
  },
  serviceArea: {
    cities: ["Halifax", "Bedford", "Dartmouth", "Sackville", "Timberlea", "Cole Harbour"],
    radius: "Proudly serving a 30-km radius around Halifax, NS",
  },
};
