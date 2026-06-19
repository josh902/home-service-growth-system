import type { MetadataRoute } from "next";

import { servicesConfig } from "@/config/services.config";
import { siteConfig } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = ["/", "/about", "/contact", "/services"].map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified,
  }));

  const serviceRoutes = servicesConfig.map((service) => ({
    url: new URL(`/services/${service.slug}`, siteConfig.url).toString(),
    lastModified,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
