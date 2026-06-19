import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { servicesConfig } from "@/config/services.config";
import type { TestimonialEntry } from "@/config/types";

const serviceNameBySlug = Object.fromEntries(
  servicesConfig.map((s) => [s.slug, s.name])
);

function formatTestimonialDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-CA", { month: "short", year: "numeric" });
}

interface TestimonialGridProps {
  eyebrow?: string;
  title: string;
  description?: string;
  testimonials: TestimonialEntry[];
  columns?: 2 | 3;
}

export function TestimonialGrid({
  eyebrow,
  title,
  description,
  testimonials,
  columns = 3,
}: TestimonialGridProps) {
  return (
    <Section>
      <Container className="flex flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          {eyebrow ? <p className="font-heading text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          {description ? <p className="text-base text-muted-foreground sm:text-lg">{description}</p> : null}
        </div>

        <StaggerGroup className={cn("grid gap-6", columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: TestimonialEntry }) {
  const serviceName = testimonial.serviceSlug
    ? serviceNameBySlug[testimonial.serviceSlug]
    : undefined;

  return (
    <figure className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:shadow-md before:opacity-0 before:transition-opacity before:duration-200 hover:before:opacity-100">
      <Quote aria-hidden="true" className="absolute -top-3 -right-3 size-24 text-primary/[0.06]" />
      <div className="relative flex gap-0.5 text-accent" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            className={cn("size-4", index < testimonial.rating ? "fill-current" : "text-muted-foreground/30")}
          />
        ))}
      </div>
      <blockquote className="relative flex-1 text-[0.9375rem] leading-relaxed text-foreground/90">&ldquo;{testimonial.quote}&rdquo;</blockquote>
      <figcaption className="relative flex items-center gap-3">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {testimonial.authorName.charAt(0)}
        </span>
        <div className="text-sm text-muted-foreground">
          <span className="block font-medium text-foreground">{testimonial.authorName}</span>
          <span>
            {testimonial.authorLocation}
            {testimonial.date ? ` · ${formatTestimonialDate(testimonial.date)}` : null}
          </span>
          {serviceName ? (
            <span className="block text-xs text-primary/70">{serviceName}</span>
          ) : null}
        </div>
      </figcaption>
      {serviceName ? (
        <Link
          href="/contact"
          className="relative inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        >
          Get a quote for {serviceName.toLowerCase()}
          <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      ) : null}
    </figure>
  );
}
