"use client";

import { useState } from "react";

import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/utils";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { QuoteRequestForm } from "@/features/contact/components/QuoteRequestForm";

type LeadFormMode = "estimate" | "question";

const modes: Array<{ id: LeadFormMode; label: string }> = [
  { id: "estimate", label: "Request a free estimate" },
  { id: "question", label: "Ask a general question" },
];

export function LeadFormPanel() {
  const [mode, setMode] = useState<LeadFormMode>("estimate");

  return (
    <FadeIn delay={0.1} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div role="tablist" aria-label="What would you like to do?" className="grid grid-cols-1 gap-2 rounded-xl bg-secondary/60 p-1 sm:grid-cols-2">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`lead-form-tab-${item.id}`}
            aria-selected={mode === item.id}
            aria-controls={`lead-form-panel-${item.id}`}
            onClick={() => setMode(item.id)}
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
              mode === item.id ? "bg-card text-foreground shadow-sm ring-1 ring-foreground/10" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id="lead-form-panel-estimate" role="tabpanel" aria-labelledby="lead-form-tab-estimate" hidden={mode !== "estimate"}>
        <QuoteRequestForm />
      </div>

      <div id="lead-form-panel-question" role="tabpanel" aria-labelledby="lead-form-tab-question" hidden={mode !== "question"}>
        <ContactForm />
      </div>
    </FadeIn>
  );
}
