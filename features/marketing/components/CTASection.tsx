import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTASectionCta {
  label: string;
  href: string;
}

interface CTASectionProps {
  title: string;
  description?: string;
  primaryCta: CTASectionCta;
  phone?: { label: string; href: string };
  tone?: "default" | "inverted";
}

export function CTASection({ title, description, primaryCta, phone, tone = "default" }: CTASectionProps) {
  const inverted = tone === "inverted";

  return (
    <Section className={cn(inverted && "bg-primary text-primary-foreground")}>
      <Container>
        <RevealOnScroll
          className={cn(
            "flex flex-col items-center gap-6 rounded-3xl border px-8 py-16 text-center shadow-sm sm:px-16 sm:py-20",
            inverted ? "border-transparent bg-transparent shadow-none" : "border-border bg-secondary/50"
          )}
        >
          <h2 className="max-w-2xl text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">{title}</h2>
          {description ? (
            <p
              className={cn(
                "max-w-xl text-base sm:text-lg",
                inverted ? "text-primary-foreground/80" : "text-muted-foreground"
              )}
            >
              {description}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href={primaryCta.href} />}
              size="lg"
              variant={inverted ? "secondary" : "default"}
            >
              {primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Button>
            {phone ? (
              <Button
                render={<a href={phone.href} />}
                size="lg"
                variant="outline"
                className={cn(inverted && "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10")}
              >
                <Phone aria-hidden="true" />
                {phone.label}
              </Button>
            ) : null}
          </div>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
