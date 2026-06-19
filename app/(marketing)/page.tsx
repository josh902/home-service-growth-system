import type { Metadata } from "next";

import { CTASection } from "@/features/marketing/components/CTASection";
import { FAQAccordion } from "@/features/marketing/components/FAQAccordion";
import { Hero } from "@/features/marketing/components/Hero";
import { ProcessSteps } from "@/features/marketing/components/ProcessSteps";
import { ServicesGrid } from "@/features/marketing/components/ServicesGrid";
import { TestimonialGrid } from "@/features/marketing/components/TestimonialGrid";
import { TrustBar } from "@/features/marketing/components/TrustBar";
import { faqConfig } from "@/config/faq.config";
import { servicesConfig } from "@/config/services.config";
import { siteConfig } from "@/config/site.config";
import { testimonialsConfig } from "@/config/testimonials.config";
import { buildMetadata } from "@/lib/seo";

import {
  ctaContent,
  faqIntro,
  heroContent,
  processContent,
  servicesIntro,
  testimonialsIntro,
  trustItems,
  trustRating,
} from "./_content";

const featuredServices = servicesConfig.filter((service) => service.isFeatured);

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.businessName} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero {...heroContent} />
      <TrustBar items={trustItems} rating={trustRating} />
      <ServicesGrid {...servicesIntro} services={featuredServices} viewAllHref="/services" />
      <ProcessSteps {...processContent} />
      <TestimonialGrid {...testimonialsIntro} testimonials={testimonialsConfig.slice(0, 3)} columns={3} />
      <FAQAccordion {...faqIntro} faqs={faqConfig} />
      <CTASection {...ctaContent} phone={{ label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref }} />
    </>
  );
}
