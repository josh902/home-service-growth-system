import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { ServiceEntry } from "@/config/types";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceEntry;
  variant?: "grid" | "featured";
  className?: string;
}

export function ServiceCard({ service, variant = "grid", className }: ServiceCardProps) {
  const Icon = getIcon(service.icon);

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:border-primary/30 before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:shadow-lg before:opacity-0 before:transition-opacity before:duration-200 hover:before:opacity-100",
        variant === "featured" && "bg-secondary/40",
        className
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden border-b border-border">
        <Image
          src={service.heroImage.src}
          alt={service.heroImage.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 inline-flex size-10 items-center justify-center rounded-xl bg-background/90 text-primary shadow-sm backdrop-blur-sm">
          <Icon aria-hidden="true" className="size-5" />
        </span>
      </div>
      <div className="relative flex flex-1 flex-col gap-4 px-6 pt-5 pb-6">
        <div className="flex flex-1 flex-col gap-2">
          <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
          <p className="text-sm text-muted-foreground">{service.shortDescription}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          Learn more
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
