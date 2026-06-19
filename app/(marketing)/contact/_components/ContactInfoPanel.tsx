import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { FadeIn } from "@/components/motion/FadeIn";
import type { ContactInfo } from "@/config/types";

interface ContactInfoPanelProps {
  contact: ContactInfo;
}

export function ContactInfoPanel({ contact }: ContactInfoPanelProps) {
  return (
    <FadeIn className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Reach us directly</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Prefer to talk it through? Call or email — we answer during business hours and return after-hours messages first thing the next day.
        </p>
      </div>

      <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
        <li className="flex items-start gap-3">
          <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <a href={contact.phoneHref} className="font-medium text-foreground transition-colors hover:text-primary">
            {contact.phone}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <a href={`mailto:${contact.email}`} className="font-medium text-foreground transition-colors hover:text-primary">
            {contact.email}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            {contact.address.street}
            <br />
            {contact.address.city}, {contact.address.state} {contact.address.zip}
          </span>
        </li>
        <li className="flex items-start gap-3">
          <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
          <ul>
            {contact.hours.map((entry) => (
              <li key={entry.days}>
                <span className="font-medium text-foreground">{entry.days}:</span> {entry.hours}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </FadeIn>
  );
}
