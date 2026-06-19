import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import type { ServiceEntry } from "@/config/types";
import { getIcon } from "@/lib/icons";

interface ServiceDetailHeaderProps {
  service: ServiceEntry;
}

export function ServiceDetailHeader({ service }: ServiceDetailHeaderProps) {
  const Icon = getIcon(service.icon);

  return (
    <section className="border-b border-border bg-secondary/30">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <FadeIn className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center justify-center rounded-xl bg-primary/10 p-3 text-primary">
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <h1 className="text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">{service.name}</h1>
          <p className="max-w-xl text-lg text-muted-foreground">{service.longDescription}</p>
          <div className="flex flex-wrap gap-3">
            <Button render={<Link href="/contact" />} size="lg">
              Request a free estimate
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button render={<a href={siteConfig.contact.phoneHref} />} variant="outline" size="lg">
              <Phone aria-hidden="true" />
              {siteConfig.contact.phone}
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border">
          <Image src={service.heroImage.src} alt={service.heroImage.alt} fill className="object-cover" priority />
        </FadeIn>
      </Container>
    </section>
  );
}
