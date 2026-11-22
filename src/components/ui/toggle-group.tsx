import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cn } from "@/lib/utils";

export function ToggleGroup({ className, ...props }: ToggleGroupPrimitive.Props) {
  return <ToggleGroupPrimitive data-slot="toggle-group" className={cn("wb-toggle-group", className)} {...props} />;
}

export function ToggleGroupItem({ className, ...props }: Toggle.Props) {
  return <Toggle data-slot="toggle-group-item" data-size="icon-sm" data-variant="ghost" className={cn("wb-button", className)} {...props} />;
}
