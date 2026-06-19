import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CTASection } from "@/features/marketing/components/CTASection";
import { FAQAccordion } from "@/features/marketing/components/FAQAccordion";
import { RelatedServices } from "@/features/services/components/RelatedServices";
import { ServiceDetailHeader } from "@/features/services/components/ServiceDetailHeader";
import { ServiceFeatureList } from "@/features/services/components/ServiceFeatureList";
import { getAllServiceSlugs, getService } from "@/features/services/lib/get-service";
import { getRelatedServices } from "@/features/services/lib/get-related-services";
import { siteConfig } from "@/config/site.config";
import { buildMetadata } from "@/lib/seo";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return buildMetadata({
    title: service.name,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    image: { url: service.heroImage.src, alt: service.heroImage.alt },
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);

  return (
    <>
      <ServiceDetailHeader service={service} />
      <ServiceFeatureList features={service.features} />
      {service.faqs?.length ? (
        <FAQAccordion eyebrow="Common questions" title={`${service.name} FAQs`} faqs={service.faqs} />
      ) : null}
      <RelatedServices services={relatedServices} />
      <CTASection
        title={`Ready to get your ${service.name.toLowerCase()} sorted?`}
        description="Get a straightforward, upfront estimate from a licensed local plumber — no obligation, no pressure."
        primaryCta={{ label: "Request a free estimate", href: "/contact" }}
        phone={{ label: siteConfig.contact.phone, href: siteConfig.contact.phoneHref }}
      />
    </>
  );
}
