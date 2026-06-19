import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";

export default function ServiceNotFound() {
  return (
    <Section className="py-32">
      <Container className="mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="text-3xl font-semibold text-balance sm:text-4xl">We couldn&apos;t find that service</h1>
        <p className="text-base text-muted-foreground">
          The service you&apos;re looking for may have moved or no longer exists. Browse our full list of
          services, or get in touch and we&apos;ll point you in the right direction.
        </p>
        <Button render={<Link href="/services" />} size="lg">
          View all services
          <ArrowRight aria-hidden="true" />
        </Button>
      </Container>
    </Section>
  );
}
