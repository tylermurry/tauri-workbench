import { ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav aria-label="Breadcrumb" {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={cn("flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground", className)} {...props} />;
}

export function BreadcrumbItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return <span aria-current="page" className={cn("font-medium text-foreground", className)} {...props} />;
}

export function BreadcrumbSeparator() {
  return <li role="presentation" aria-hidden="true"><ChevronRight size={12} /></li>;
}
