import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { CTASection } from "@/features/marketing/components/CTASection";
import { ServiceCard } from "@/features/services/components/ServiceCard";
import { servicesConfig } from "@/config/services.config";
import { siteConfig } from "@/config/site.config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description: `Plumbing services offered by ${siteConfig.businessName} across the Halifax area — drain cleaning, water heaters, leak detection, repiping, and more.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Plumbing services for every room in the house"
        description="Licensed, insured plumbers handling everything from routine repairs to full installs — with upfront pricing and a written guarantee on every job."
      />

      <Section>
        <Container>
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesConfig.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <CTASection
        title="Don't see exactly what you need?"
        description="Give us a call — most plumbing issues fall under one of these services, and we're happy to point you in the right direction either way."
        primaryCta={{ label: "Request a free estimate", href: "/contact" }}
        phone={{ label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref }}
      />
    </>
  );
}
