import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQEntry } from "@/config/types";

interface FAQAccordionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: FAQEntry[];
}

export function FAQAccordion({ eyebrow, title, description, faqs }: FAQAccordionProps) {
  return (
    <Section className="bg-secondary/30">
      <Container className="mx-auto flex max-w-3xl flex-col gap-12">
        <RevealOnScroll className="flex flex-col gap-3 text-center">
          {eyebrow ? <p className="font-heading text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p> : null}
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
          {description ? <p className="text-base text-muted-foreground sm:text-lg">{description}</p> : null}
        </RevealOnScroll>

        <Accordion>
          {faqs.map((faq, index) => (
            <RevealOnScroll key={faq.question} delay={0.06 * index}>
              <AccordionItem value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            </RevealOnScroll>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
