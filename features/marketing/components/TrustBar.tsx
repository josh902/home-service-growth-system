import { Star } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface TrustItem {
  icon: string;
  label: string;
  description?: string;
  detail?: string;
}

export interface TrustRating {
  value: string;
  label: string;
  description?: string;
}

interface TrustBarProps {
  items: TrustItem[];
  rating?: TrustRating;
}

export function TrustBar({ items, rating }: TrustBarProps) {
  return (
    <div className="border-b border-border bg-background">
      <Container className="py-12 sm:py-16">
        <div className={cn("flex flex-col gap-10", rating && "lg:flex-row lg:items-center lg:gap-20")}>
          {rating ? <RatingHighlight rating={rating} /> : null}
          <StaggerGroup
            stagger={0.12}
            className={cn(
              "grid grid-cols-2 gap-8",
              rating ? "sm:grid-cols-4 lg:flex-1" : "sm:grid-cols-4"
            )}
          >
            {items.map((item) => (
              <TrustItemCard key={item.label} item={item} />
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </div>
  );
}

function RatingHighlight({ rating }: { rating: TrustRating }) {
  return (
    <div className="flex items-center gap-5 lg:shrink-0">
      <span className="font-heading text-5xl font-bold leading-none tracking-tight text-primary sm:text-6xl">
        {rating.value}
      </span>
      <div className="flex flex-col gap-1.5">
        <div className="flex gap-0.5 text-accent" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="size-4 fill-current" />
          ))}
        </div>
        <p className="text-sm font-semibold text-foreground">{rating.label}</p>
        {rating.description ? <p className="text-xs text-muted-foreground">{rating.description}</p> : null}
      </div>
    </div>
  );
}

function TrustItemCard({ item }: { item: TrustItem }) {
  const Icon = getIcon(item.icon);

  return (
    <div className="flex flex-col items-center gap-2.5 text-center sm:items-start sm:text-left">
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
        <Icon aria-hidden="true" className="size-4.5" />
      </span>
      <p className="text-sm font-semibold text-foreground">{item.label}</p>
      {item.description ? <p className="text-xs text-muted-foreground">{item.description}</p> : null}
      {item.detail ? <p className="text-[11px] text-muted-foreground/80">{item.detail}</p> : null}
    </div>
  );
}
