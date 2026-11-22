import { Radio } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "@/lib/utils";

export const RadioGroup = RadioGroupPrimitive;

export function RadioGroupItem({ className, ...props }: Radio.Root.Props) {
  return (
    <Radio.Root data-slot="radio-group-item" className={cn("wb-radio", className)} {...props}>
      <Radio.Indicator className="wb-radio-dot" />
    </Radio.Root>
  );
}
