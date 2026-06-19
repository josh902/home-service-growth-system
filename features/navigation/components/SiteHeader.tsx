import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

import { siteConfig } from "@/config/site.config";
import { brandConfig } from "@/config/brand.config";
import { primaryNav } from "@/config/nav.config";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { MobileNav } from "@/features/navigation/components/MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <Container className="flex h-[88px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2" aria-label={siteConfig.businessName}>
          <Image
            src={brandConfig.logo.src}
            alt={brandConfig.logo.alt}
            width={brandConfig.logo.width}
            height={brandConfig.logo.height}
            className="h-[60px] w-auto sm:h-[72px]"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm font-medium text-foreground/70 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 after:ease-out hover:text-foreground hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button render={<a href={siteConfig.contact.phoneHref} />} className="hidden sm:inline-flex">
            <Phone aria-hidden="true" />
            {siteConfig.contact.phone}
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
