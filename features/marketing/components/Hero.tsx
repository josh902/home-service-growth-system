import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import type { ImageRef } from "@/config/types";
import { siteConfig } from "@/config/site.config";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface HeroCta {
  label: string;
  href: string;
}

interface HeroBadge {
  icon: string;
  value: string;
  label: string;
}

interface HeroProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
  media?: ImageRef;
  badge?: HeroBadge;
  layout?: "split" | "centered";
}

export function Hero({
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  media,
  badge,
  layout = "split",
}: HeroProps) {
  const isSplit = layout === "split" && Boolean(media);

  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/30 before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_80%_20%,oklch(0.85_0.02_252/0.08),transparent_70%)]">
      <Container
        className={cn(
          "grid items-center gap-12 py-20 sm:py-28",
          isSplit ? "lg:grid-cols-2" : "mx-auto max-w-3xl text-center"
        )}
      >
        <div className="flex flex-col gap-6">
          {eyebrow ? (
            <FadeIn>
              <span className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-accent/20 px-3 py-1 font-heading text-xs font-medium uppercase tracking-widest text-accent-foreground">
                {eyebrow}
              </span>
            </FadeIn>
          ) : null}
          <FadeIn delay={0.08}>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {headline}
            </h1>
          </FadeIn>
          {subheadline ? (
            <FadeIn delay={0.16}>
              <p className={cn("max-w-xl text-lg text-muted-foreground", !isSplit && "mx-auto")}>
                {subheadline}
              </p>
            </FadeIn>
          ) : null}
          <FadeIn delay={0.24}>
            <div className={cn("flex flex-wrap gap-3", !isSplit && "justify-center")}>
              <Button render={<Link href={primaryCta.href} />} size="lg">
                {primaryCta.label}
                <ArrowRight aria-hidden="true" />
              </Button>
              {secondaryCta ? (
                <Button render={<Link href={secondaryCta.href} />} variant="ghost" size="lg">
                  {secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-xs text-muted-foreground">
              No obligation · Most homeowners get a quote within 2 hours
            </p>
          </FadeIn>
          <FadeIn delay={0.34}>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone aria-hidden="true" className="size-4 text-primary" />
              <span>Or call:</span>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-medium text-foreground transition-colors duration-150 hover:text-primary"
              >
                {siteConfig.contact.phone}
              </a>
            </p>
          </FadeIn>
        </div>

        {isSplit && media ? <HeroMedia media={media} badge={badge} /> : null}
      </Container>
    </section>
  );
}

function HeroMedia({ media, badge }: { media: ImageRef; badge?: HeroBadge }) {
  const BadgeIcon = badge ? getIcon(badge.icon) : null;

  return (
    <FadeIn delay={0.1} className="relative">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      </div>
      {badge && BadgeIcon ? (
        <FadeIn delay={0.5} className="absolute -bottom-6 left-6 sm:-bottom-8 sm:left-8">
        <div className="flex items-center gap-3 rounded-2xl bg-background/80 py-4 pl-4 pr-6 shadow-lg ring-1 ring-border/50 backdrop-blur-md">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <BadgeIcon aria-hidden="true" className="size-5 fill-current" />
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-2xl font-semibold leading-none text-foreground">{badge.value}</span>
            <span className="text-xs text-muted-foreground">{badge.label}</span>
          </div>
        </div>
        </FadeIn>
      ) : null}
    </FadeIn>
  );
}
