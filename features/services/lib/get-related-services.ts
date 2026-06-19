import { servicesConfig } from "@/config/services.config";
import type { ServiceEntry } from "@/config/types";

const MAX_RELATED = 3;

export function getRelatedServices(service: ServiceEntry): ServiceEntry[] {
  if (service.relatedSlugs?.length) {
    const related = service.relatedSlugs
      .map((slug) => servicesConfig.find((entry) => entry.slug === slug))
      .filter((entry): entry is ServiceEntry => Boolean(entry));

    if (related.length > 0) {
      return related.slice(0, MAX_RELATED);
    }
  }

  return servicesConfig.filter((entry) => entry.slug !== service.slug).slice(0, MAX_RELATED);
}
