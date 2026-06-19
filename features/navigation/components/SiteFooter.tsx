import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock, ExternalLink } from "lucide-react";

import { siteConfig } from "@/config/site.config";
import { brandConfig } from "@/config/brand.config";
import { companyNav } from "@/config/nav.config";
import { servicesConfig } from "@/config/services.config";
import { Container } from "@/components/layout/Container";

const featuredServices = servicesConfig.filter((service) => service.isFeatured);

const socialEntries = Object.entries(siteConfig.social).filter(
  (entry): entry is [string, string] => Boolean(entry[1])
);

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/40">
      <Container className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label={siteConfig.businessName}>
            <Image
              src={brandConfig.logo.src}
              alt={brandConfig.logo.alt}
              width={brandConfig.logo.width}
              height={brandConfig.logo.height}
              className="h-14 w-auto"
            />
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">{siteConfig.tagline}</p>
          {socialEntries.length > 0 ? (
            <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
              {socialEntries.map(([platform, href]) => (
                <li key={platform}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
                  >
                    <span className="capitalize">{platform}</span>
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Services</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Company</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {companyNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Contact</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={siteConfig.contact.phoneHref} className="transition-colors hover:text-foreground">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-foreground">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                {siteConfig.contact.address.street}
                <br />
                {siteConfig.contact.address.city}, {siteConfig.contact.address.state}{" "}
                {siteConfig.contact.address.zip}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <ul>
                  {siteConfig.contact.hours.map((entry) => (
                    <li key={entry.days}>
                      <span className="font-medium text-foreground">{entry.days}:</span> {entry.hours}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 flex items-center gap-1.5 font-medium text-foreground">
                  <span className="inline-block size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                  24/7 emergency line
                </p>
              </div>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.legalName ?? siteConfig.businessName}. All rights reserved.
          </p>
          <p>{siteConfig.serviceArea.radius}</p>
        </Container>
      </div>
    </footer>
  );
}
