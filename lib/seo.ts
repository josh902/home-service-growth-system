import type { Metadata } from "next";

import { brandConfig } from "@/config/brand.config";
import { siteConfig } from "@/config/site.config";
import type { Industry } from "@/config/types";

interface OgImage {
  url: string;
  alt: string;
}

interface BuildMetadataInput {
  title: string;
  description: string;
  path?: string;
  /** Overrides the default OG card — e.g. a service's hero photo on its detail page. */
  image?: OgImage;
}

const defaultOgImage: OgImage = { url: "/opengraph-image", alt: `${siteConfig.businessName} — ${siteConfig.tagline}` };

/** Page-level metadata. Relative `path`/image URLs resolve against the `metadataBase` set in the root layout. */
export function buildMetadata({ title, description, path = "/", image = defaultOgImage }: BuildMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.businessName,
      locale: siteConfig.locale,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

/**
 * schema.org defines LocalBusiness subtypes for some trades but not others
 * (no "Landscaping"/"Cleaning" type exists) — fall back to the valid parent
 * type rather than inventing a non-standard one.
 */
const industrySchemaType: Record<Industry, string> = {
  plumbing: "Plumber",
  hvac: "HVACBusiness",
  electrical: "Electrician",
  roofing: "RoofingContractor",
  landscaping: "HomeAndConstructionBusiness",
  cleaning: "HomeAndConstructionBusiness",
};

/**
 * LocalBusiness JSON-LD for the site. Opening hours are deliberately omitted —
 * `siteConfig.contact.hours` stores display strings (e.g. "Emergency calls only")
 * that can't be mapped to schema.org's structured opens/closes times without guessing.
 */
export function buildLocalBusinessJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": industrySchemaType[brandConfig.industry],
    name: siteConfig.businessName,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    image: new URL(brandConfig.logo.src, siteConfig.url).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.state,
      postalCode: siteConfig.contact.address.zip,
      addressCountry: "CA",
    },
    areaServed: siteConfig.serviceArea.cities.map((city) => ({ "@type": "City", name: city })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
