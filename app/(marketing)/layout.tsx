import { MobileStickyCTA } from "@/features/navigation/components/MobileStickyCTA";
import { SiteHeader } from "@/features/navigation/components/SiteHeader";
import { SiteFooter } from "@/features/navigation/components/SiteFooter";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col pb-24 md:pb-0">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MobileStickyCTA />
    </div>
  );
}
