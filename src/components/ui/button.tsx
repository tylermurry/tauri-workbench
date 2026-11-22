import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("wb-button", {
  variants: {
    variant: { default: "", secondary: "", outline: "", ghost: "", destructive: "", link: "" },
    size: { default: "", xs: "", sm: "", lg: "", icon: "", "icon-sm": "", "icon-xs": "", "icon-lg": "" },
  },
});

function Button({ className, variant = "default", size = "default", ...props }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
