import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/utils";

export type BadgeVariant = "default" | "secondary" | "outline" | "success" | "warning" | "destructive";

export function Badge({ className, variant = "default", render, ...props }: useRender.ComponentProps<"span"> & { variant?: BadgeVariant }) {
  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">({ className: cn("wb-badge", className) }, props),
    state: { slot: "badge", variant },
  });
}
