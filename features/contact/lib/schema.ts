import { z } from "zod";

const name = z.string().trim().min(2, "Enter your full name").max(120, "That name looks too long");
const email = z.string().trim().email("Enter a valid email address");
const phone = z.string().trim().min(7, "Enter a valid phone number").max(20, "That phone number looks too long");
const message = z
  .string()
  .trim()
  .min(10, "Tell us a bit more about what's going on")
  .max(2000, "Keep your message under 2000 characters");

export const contactFormSchema = z.object({ name, email, phone, message });
export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const quoteRequestSchema = z.object({
  name,
  email,
  phone,
  serviceSlug: z.string().min(1, "Select the service you need"),
  message,
});
export type QuoteRequestValues = z.infer<typeof quoteRequestSchema>;
