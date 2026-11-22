import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

export const Select = SelectPrimitive.Root;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger data-slot="select-trigger" className={cn("wb-field wb-select-trigger", className)} {...props}>
      {children}
      <SelectPrimitive.Icon render={<ChevronDown size={14} />} />
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({
  className, children, side = "bottom", align = "start", sideOffset = 5, ...props
}: SelectPrimitive.Popup.Props & Pick<SelectPrimitive.Positioner.Props, "side" | "align" | "sideOffset">) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner className="z-50" side={side} align={align} sideOffset={sideOffset} alignItemWithTrigger={false}>
        <SelectPrimitive.Popup data-slot="select-content" className={cn("wb-popup wb-menu wb-select-popup", className)} {...props}>
          <SelectPrimitive.ScrollUpArrow className="flex justify-center"><ChevronUp size={14} /></SelectPrimitive.ScrollUpArrow>
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectPrimitive.ScrollDownArrow className="flex justify-center"><ChevronDown size={14} /></SelectPrimitive.ScrollDownArrow>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn("wb-menu-item justify-between", className)} {...props}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator><Check size={14} /></SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
