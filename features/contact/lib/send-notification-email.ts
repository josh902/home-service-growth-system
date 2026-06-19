import { Resend } from "resend";

import { siteConfig } from "@/config/site.config";
import { getEnv } from "@/lib/env";

interface LeadNotificationInput {
  name: string;
  email: string;
  phone: string;
  message: string;
  serviceName?: string;
}

export async function sendLeadNotificationEmail(input: LeadNotificationInput) {
  const env = getEnv();
  const resend = new Resend(env.RESEND_API_KEY);
  const submittedAt = new Date().toLocaleString(siteConfig.locale, { dateStyle: "medium", timeStyle: "short" });

  const fields: Array<[label: string, value: string]> = [
    ["Name", input.name],
    ["Phone", input.phone],
    ["Email", input.email],
    ["Service requested", input.serviceName ?? "General inquiry"],
    ["Submitted", submittedAt],
  ];

  const { error } = await resend.emails.send({
    // resend.dev is Resend's shared sending domain — works without DNS verification.
    // Swap for a verified business domain (e.g. leads@novaflowplumbing.com) before going live.
    from: `${siteConfig.businessName} Website <onboarding@resend.dev>`,
    to: env.CONTACT_NOTIFICATION_EMAIL,
    replyTo: input.email,
    subject: `New website lead — ${input.name}`,
    text: [...fields.map(([label, value]) => `${label}: ${value}`), "", "Message:", input.message].join("\n"),
  });

  if (error) {
    throw new Error(`Resend failed to send the lead notification: ${error.message}`);
  }
}
