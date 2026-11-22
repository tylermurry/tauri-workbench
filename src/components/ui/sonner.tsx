import { CircleAlert, CircleCheck, Info, LoaderCircle, TriangleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      icons={{
        success: <CircleCheck size={16} className="text-success" />,
        info: <Info size={16} />,
        warning: <TriangleAlert size={16} className="text-warning" />,
        error: <CircleAlert size={16} className="text-destructive" />,
        loading: <LoaderCircle size={16} className="motion-safe:animate-spin" />,
      }}
      style={{
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--foreground)",
        "--normal-border": "var(--border)",
        "--border-radius": "var(--radius)",
      } as ToasterProps["style"]}
      {...props}
    />
  );
}
