import { servicesConfig } from "@/config/services.config";
import type { ServiceEntry } from "@/config/types";

export function getService(slug: string): ServiceEntry | undefined {
  return servicesConfig.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return servicesConfig.map((service) => service.slug);
}
