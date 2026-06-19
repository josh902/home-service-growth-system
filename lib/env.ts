import { z } from "zod";

const envSchema = z.object({
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required to send lead notification emails"),
  CONTACT_NOTIFICATION_EMAIL: z.string().email(),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});

type Env = z.infer<typeof envSchema>;

let cached: Env | undefined;

/**
 * Validated lazily (not at module load) so pages that don't touch the
 * lead-capture flow keep working without email env vars configured.
 */
export function getEnv(): Env {
  if (!cached) {
    cached = envSchema.parse({
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      CONTACT_NOTIFICATION_EMAIL: process.env.CONTACT_NOTIFICATION_EMAIL,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    });
  }
  return cached;
}
