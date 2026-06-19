import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import type { ImageRef } from "@/config/types";

interface AboutStoryProps {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  media: ImageRef;
}

export function AboutStory({ eyebrow, title, paragraphs, media }: AboutStoryProps) {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <FadeIn className="flex flex-col gap-5">
          {eyebrow ? <p className="text-sm font-medium text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          <div className="flex flex-col gap-4 text-base text-muted-foreground">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border">
          <Image src={media.src} alt={media.alt} fill className="object-cover" />
        </FadeIn>
      </Container>
    </Section>
  );
}
