import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/features/marketing/components/CTASection";
import { TestimonialGrid } from "@/features/marketing/components/TestimonialGrid";
import { TrustBar } from "@/features/marketing/components/TrustBar";
import { siteConfig } from "@/config/site.config";
import { testimonialsConfig } from "@/config/testimonials.config";
import { buildMetadata } from "@/lib/seo";

import { AboutStory } from "./_components/AboutStory";
import { ServiceAreaSection } from "./_components/ServiceAreaSection";
import {
  aboutCta,
  aboutStory,
  aboutTestimonialsIntro,
  aboutTrustItems,
  serviceAreaContent,
} from "./_content";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: `Meet ${siteConfig.businessName} — a locally owned, licensed plumbing company serving the greater Halifax area since 2014.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={`The team behind ${siteConfig.businessName}`}
        description="Locally owned, licensed, and built on referrals — here's what that actually means for the people who call us."
      />

      <AboutStory {...aboutStory} />
      <TrustBar items={aboutTrustItems} />

      <ServiceAreaSection {...serviceAreaContent} serviceArea={siteConfig.serviceArea} />

      <TestimonialGrid {...aboutTestimonialsIntro} testimonials={testimonialsConfig.slice(2, 6)} columns={2} />

      <CTASection
        {...aboutCta}
        phone={{ label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref }}
      />
    </>
  );
}
