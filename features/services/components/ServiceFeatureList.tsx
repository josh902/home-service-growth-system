import { CheckCircle2 } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";

interface ServiceFeatureListProps {
  title?: string;
  features: string[];
}

export function ServiceFeatureList({ title = "What's included", features }: ServiceFeatureListProps) {
  return (
    <Section>
      <Container className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold text-balance sm:text-3xl">{title}</h2>
        <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm text-foreground">{feature}</p>
            </div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
