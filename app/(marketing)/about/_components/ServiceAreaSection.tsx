import { MapPin } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import type { ServiceArea } from "@/config/types";

interface ServiceAreaSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  serviceArea: ServiceArea;
}

export function ServiceAreaSection({ eyebrow, title, description, serviceArea }: ServiceAreaSectionProps) {
  return (
    <Section id="service-area" className="scroll-mt-24 bg-secondary/30">
      <Container className="flex flex-col gap-10">
        <RevealOnScroll className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          {eyebrow ? <p className="text-sm font-medium text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          {description ? <p className="text-base text-muted-foreground sm:text-lg">{description}</p> : null}
        </RevealOnScroll>

        <StaggerGroup className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {serviceArea.cities.map((city) => (
            <div
              key={city}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground"
            >
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
              {city}
            </div>
          ))}
        </StaggerGroup>

        <p className="text-center text-sm text-muted-foreground">{serviceArea.radius}</p>
      </Container>
    </Section>
  );
}
