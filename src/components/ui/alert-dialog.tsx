import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "@/lib/utils";

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
export const AlertDialogCancel = AlertDialogPrimitive.Close;
export const AlertDialogTitle = AlertDialogPrimitive.Title;
export const AlertDialogDescription = AlertDialogPrimitive.Description;
export { DialogHeader as AlertDialogHeader, DialogFooter as AlertDialogFooter } from "@/components/ui/dialog";

export function AlertDialogContent({ className, ...props }: AlertDialogPrimitive.Popup.Props) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop className="wb-backdrop" />
      <AlertDialogPrimitive.Popup data-slot="alert-dialog-content" className={cn("wb-popup wb-dialog", className)} {...props} />
    </AlertDialogPrimitive.Portal>
  );
}
