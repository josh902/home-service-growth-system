export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
}

export interface ContactInfo {
  phone: string;
  phoneHref: string;
  email: string;
  address: Address;
  hours: BusinessHours[];
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  google?: string;
  yelp?: string;
}

export interface ServiceArea {
  cities: string[];
  radius: string;
}

export interface SiteConfig {
  businessName: string;
  legalName?: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  themeColor: string;
  contact: ContactInfo;
  social: SocialLinks;
  serviceArea: ServiceArea;
}

export type Industry =
  | "plumbing"
  | "hvac"
  | "electrical"
  | "roofing"
  | "landscaping"
  | "cleaning";

export interface LogoAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FontPairing {
  display: string;
  body: string;
}

/** OKLCH seed strings (e.g. "oklch(0.4 0.07 252)") that the @theme token layer in app/globals.css is hand-tuned from. */
export interface BrandColorSeeds {
  primary: string;
  accent: string;
}

export interface BrandConfig {
  industry: Industry;
  logo: LogoAsset;
  logoMark: LogoAsset;
  fonts: FontPairing;
  colors: BrandColorSeeds;
  imageryDirection: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export interface ServiceEntry {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  heroImage: ImageRef;
  features: string[];
  faqs?: FAQEntry[];
  relatedSlugs?: string[];
  isFeatured?: boolean;
}

export interface TestimonialEntry {
  id: string;
  authorName: string;
  authorLocation?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  serviceSlug?: string;
  date?: string;
}
