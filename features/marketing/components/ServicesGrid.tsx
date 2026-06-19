import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/features/services/components/ServiceCard";
import type { ServiceEntry } from "@/config/types";

interface ServicesGridProps {
  eyebrow?: string;
  title: string;
  description?: string;
  services: ServiceEntry[];
  viewAllHref?: string;
}

export function ServicesGrid({ eyebrow, title, description, services, viewAllHref }: ServicesGridProps) {
  return (
    <Section>
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            {eyebrow ? <p className="font-heading text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p> : null}
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
            {description ? <p className="text-base text-muted-foreground sm:text-lg">{description}</p> : null}
          </div>
          {viewAllHref ? (
            <Button render={<Link href={viewAllHref} />} variant="outline" className="shrink-0">
              View all services
              <ArrowRight aria-hidden="true" />
            </Button>
          ) : null}
        </div>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
