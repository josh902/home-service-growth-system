import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, className }: PageHeaderProps) {
  return (
    <div className={cn("border-b border-border bg-secondary/40", className)}>
      <Container className="py-16 sm:py-20">
        {eyebrow ? <p className="text-sm font-medium text-primary">{eyebrow}</p> : null}
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{description}</p>
        ) : null}
      </Container>
    </div>
  );
}
