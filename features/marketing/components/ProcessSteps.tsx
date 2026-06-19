import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";

export interface ProcessStep {
  title: string;
  description: string;
}

interface ProcessStepsProps {
  eyebrow?: string;
  title: string;
  description?: string;
  steps: ProcessStep[];
}

export function ProcessSteps({ eyebrow, title, description, steps }: ProcessStepsProps) {
  return (
    <Section className="bg-secondary/30">
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          {eyebrow ? <p className="font-heading text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          {description ? <p className="text-base text-muted-foreground sm:text-lg">{description}</p> : null}
        </div>

        <StaggerGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-2">
              <span className="font-heading text-7xl leading-none font-semibold tracking-tight text-primary/10 sm:text-8xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="-mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
