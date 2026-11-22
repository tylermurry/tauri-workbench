import { Button } from "@/components/ui/button";
import { ButtonExamples } from "./buttons";
import { ButtonGroupExample, ComboboxExample, CommandPaletteExample, MenubarExample, NativeFieldsExample } from "./desktop-controls";
import { Page } from "./example";
import { AlertExample, BadgeExample, EmptyExample, ProgressExample, SkeletonExample, SpinnerExample, ToastExample } from "./feedback";
import { InputExamples, SelectExample, TextareaExample } from "./inputs";
import { BreadcrumbExample, CollapsibleExample, SidebarExample } from "./navigation";
import { AlertDialogExample, ContextMenuExample, DialogExample, DropdownMenuExample, PopoverExample, SheetExample, TooltipExample } from "./overlays";
import { CheckboxExample, RadioGroupExample, SwitchExample, TabsExample, ToggleGroupExample } from "./selection";
import { AccordionExample, CardExample, ChartExample, DataTableExample, FileListExample } from "./workspace-demos";

const sections = [
  {
    id: "actions", title: "Actions",
    examples: <><ButtonExamples /><ButtonGroupExample /><ToggleGroupExample /></>,
  },
  {
    id: "forms", title: "Forms and inputs",
    examples: <>
      <InputExamples /><TextareaExample /><SelectExample /><ComboboxExample />
      <CheckboxExample /><RadioGroupExample /><SwitchExample /><NativeFieldsExample />
    </>,
  },
  {
    id: "navigation", title: "Navigation and menus",
    examples: <>
      <TabsExample /><BreadcrumbExample /><SidebarExample /><MenubarExample />
      <DropdownMenuExample /><ContextMenuExample /><CommandPaletteExample />
    </>,
  },
  {
    id: "overlays", title: "Dialogs and overlays",
    examples: <><DialogExample /><AlertDialogExample /><SheetExample /><PopoverExample /><TooltipExample /></>,
  },
  {
    id: "workspace", title: "Data and layout",
    examples: <><DataTableExample /><FileListExample /><ChartExample /><CardExample /><AccordionExample /><CollapsibleExample /></>,
  },
  {
    id: "feedback", title: "Feedback and states",
    examples: <><AlertExample /><BadgeExample /><ProgressExample /><SkeletonExample /><SpinnerExample /><EmptyExample /><ToastExample /></>,
  },
];

export function KitchenSinkSectionLinks({ variant = "inline" }: { variant?: "inline" | "sidebar" }) {
  function jumpTo(id: string) {
    const heading = document.getElementById(`demo-${id}`);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start" });
  }

  return (
    <nav className={variant === "sidebar" ? "right-panel-links" : "kitchen-jump"} aria-label={variant === "sidebar" ? "On this page" : "Kitchen Sink sections"}>
      {variant === "sidebar" && <h3>On this page</h3>}
      {sections.map(({ id, title }) => (
        <Button key={id} size="sm" variant={variant === "sidebar" ? "ghost" : "outline"} onClick={() => jumpTo(id)}>{title}</Button>
      ))}
    </nav>
  );
}

export function KitchenSinkPage() {
  return (
    <Page title="Kitchen Sink" description="Try Workbench’s desktop controls, workspace patterns, and feedback states.">
      <KitchenSinkSectionLinks />
      {sections.map(({ id, title, examples }) => (
        <section className="kitchen-section" key={id} aria-labelledby={`demo-${id}`}>
          <h2 id={`demo-${id}`} tabIndex={-1}>{title}</h2>
          <div className="kitchen-grid">{examples}</div>
        </section>
      ))}
    </Page>
  );
}
