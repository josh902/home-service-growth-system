import { AlertTriangle, CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface FormStatusMessageProps {
  status: "idle" | "success" | "error";
  message?: string;
}

export function FormStatusMessage({ status, message }: FormStatusMessageProps) {
  if (status === "idle" || !message) return null;

  const isSuccess = status === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertTriangle;

  return (
    <p
      role="status"
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm",
        isSuccess ? "border-primary/30 bg-primary/5 text-foreground" : "border-destructive/30 bg-destructive/10 text-destructive",
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}
