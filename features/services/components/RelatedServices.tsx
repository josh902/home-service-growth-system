import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { ServiceCard } from "@/features/services/components/ServiceCard";
import type { ServiceEntry } from "@/config/types";

interface RelatedServicesProps {
  services: ServiceEntry[];
}

export function RelatedServices({ services }: RelatedServicesProps) {
  if (services.length === 0) return null;

  return (
    <Section className="bg-secondary/30">
      <Container className="flex flex-col gap-10">
        <h2 className="text-2xl font-semibold text-balance sm:text-3xl">Related services</h2>
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
