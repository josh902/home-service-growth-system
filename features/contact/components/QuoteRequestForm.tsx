"use client";

import { useEffect } from "react";
import { useActionState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { servicesConfig } from "@/config/services.config";
import { initialLeadFormState, submitQuoteRequest } from "@/features/contact/lib/actions";
import { quoteRequestSchema, type QuoteRequestValues } from "@/features/contact/lib/schema";

import { FormStatusMessage } from "./FormStatusMessage";

export function QuoteRequestForm() {
  const [state, formAction, isPending] = useActionState(submitQuoteRequest, initialLeadFormState);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteRequestValues>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: { name: "", email: "", phone: "", serviceSlug: "", message: "" },
  });

  useEffect(() => {
    if (state.status === "success") reset();
  }, [state.status, reset]);

  const onSubmit = handleSubmit((values) => {
    const formData = new FormData();
    formData.set("name", values.name);
    formData.set("email", values.email);
    formData.set("phone", values.phone);
    formData.set("serviceSlug", values.serviceSlug);
    formData.set("message", values.message);
    formAction(formData);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="quote-name">Full name</Label>
          <Input
            id="quote-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="quote-name-error" className="text-sm text-destructive">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="quote-phone">Phone</Label>
          <Input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="quote-phone-error" className="text-sm text-destructive">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="quote-email">Email</Label>
        <Input
          id="quote-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "quote-email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="quote-email-error" className="text-sm text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="quote-service">Service needed</Label>
        <Controller
          control={control}
          name="serviceSlug"
          render={({ field }) => (
            <Select value={field.value || null} onValueChange={(value) => field.onChange(value ?? "")} name={field.name}>
              <SelectTrigger
                id="quote-service"
                aria-invalid={Boolean(errors.serviceSlug)}
                aria-describedby={errors.serviceSlug ? "quote-service-error" : undefined}
                className="w-full"
              >
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {servicesConfig.map((service) => (
                  <SelectItem key={service.slug} value={service.slug}>
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.serviceSlug ? (
          <p id="quote-service-error" className="text-sm text-destructive">
            {errors.serviceSlug.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="quote-message">Tell us about the job</Label>
        <Textarea
          id="quote-message"
          rows={5}
          placeholder="What's going on, and when works best for a visit?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "quote-message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="quote-message-error" className="text-sm text-destructive">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <FormStatusMessage status={state.status} message={state.message} />

      <Button type="submit" size="lg" disabled={isPending} className="self-start">
        {isPending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
        Request my estimate
      </Button>
    </form>
  );
}
