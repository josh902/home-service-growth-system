import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/85 px-4 pt-3 backdrop-blur supports-backdrop-filter:bg-background/70 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="flex items-center gap-3">
        <Button render={<a href={siteConfig.contact.phoneHref} />} size="lg" variant="ghost" className="flex-1">
          <Phone aria-hidden="true" />
          Call now
        </Button>
        <Button render={<Link href="/contact" />} size="lg" className="flex-1 font-semibold">
          Get my estimate
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
