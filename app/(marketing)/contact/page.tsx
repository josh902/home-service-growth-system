import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { FAQAccordion } from "@/features/marketing/components/FAQAccordion";
import { siteConfig } from "@/config/site.config";
import { faqConfig } from "@/config/faq.config";
import { buildMetadata } from "@/lib/seo";

import { ContactInfoPanel } from "./_components/ContactInfoPanel";
import { LeadFormPanel } from "./_components/LeadFormPanel";
import { contactFaqIntro, contactIntro } from "./_content";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: `Request a free estimate or send ${siteConfig.businessName} a question — we respond within one business day.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader {...contactIntro} />

      <Section>
        <Container className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <ContactInfoPanel contact={siteConfig.contact} />
          <LeadFormPanel />
        </Container>
      </Section>

      <FAQAccordion {...contactFaqIntro} faqs={faqConfig} />
    </>
  );
}
