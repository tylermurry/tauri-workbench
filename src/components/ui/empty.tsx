import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Empty({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty" className={cn("wb-state", className)} {...props} />;
}

export function EmptyMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-media" className={cn("wb-state-icon", className)} {...props} />;
}

export function EmptyTitle(props: ComponentProps<"h3">) {
  return <h3 data-slot="empty-title" {...props} />;
}

export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("text-xs text-muted-foreground", className)} {...props} />;
}
