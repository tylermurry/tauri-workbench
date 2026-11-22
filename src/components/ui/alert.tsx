import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Alert({ className, variant = "default", ...props }: ComponentProps<"div"> & { variant?: "default" | "destructive" }) {
  return <div role="alert" data-slot="alert" data-variant={variant} className={cn("wb-alert", className)} {...props} />;
}

export function AlertTitle(props: ComponentProps<"h3">) {
  return <h3 data-slot="alert-title" {...props} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="alert-description" className={cn("text-xs", className)} {...props} />;
}
