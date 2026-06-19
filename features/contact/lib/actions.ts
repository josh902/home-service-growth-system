"use server";

import { getService } from "@/features/services/lib/get-service";

import { contactFormSchema, quoteRequestSchema } from "./schema";
import { sendLeadNotificationEmail } from "./send-notification-email";

type LeadFormFieldName = "name" | "email" | "phone" | "message" | "serviceSlug";

export interface LeadFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<LeadFormFieldName, string[]>>;
}

export const initialLeadFormState: LeadFormState = { status: "idle" };

const validationErrorMessage = "Please fix the highlighted fields and try again.";
const sendErrorMessage = "Something went wrong sending your request — please call us directly instead.";

export async function submitContactForm(_prevState: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "error", message: validationErrorMessage, fieldErrors: parsed.error.flatten().fieldErrors };
  }

  try {
    await sendLeadNotificationEmail(parsed.data);
  } catch {
    return { status: "error", message: sendErrorMessage };
  }

  return {
    status: "success",
    message: "Thanks — we've got your message and will be in touch within one business day.",
  };
}

export async function submitQuoteRequest(_prevState: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const parsed = quoteRequestSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    serviceSlug: formData.get("serviceSlug"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "error", message: validationErrorMessage, fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const service = getService(parsed.data.serviceSlug);

  try {
    await sendLeadNotificationEmail({ ...parsed.data, serviceName: service?.name });
  } catch {
    return { status: "error", message: sendErrorMessage };
  }

  return {
    status: "success",
    message: "Thanks — we've received your estimate request and will reach out shortly to schedule a visit.",
  };
}
