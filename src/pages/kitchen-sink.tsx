import { useLayoutEffect, useRef, useState } from "react";
import { Columns2 } from "lucide-react";
import { PanelResizeHandle } from "@/app/panel-resize";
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

function KitchenSinkSectionLinks({ inPane = false }: { inPane?: boolean }) {
  function jumpTo(id: string) {
    const heading = document.getElementById(`demo-${id}`);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start" });
  }

  return (
    <nav className={inPane ? "kitchen-topic-links" : "kitchen-jump"} aria-label="Kitchen Sink sections">
      {inPane && <h3>On this page</h3>}
      {sections.map(({ id, title }) => (
        <Button key={id} size="sm" variant={inPane ? "ghost" : "outline"} onClick={() => jumpTo(id)}>{title}</Button>
      ))}
    </nav>
  );
}

export function KitchenSinkPage() {
  const [split, setSplit] = useState(false);
  const [paneWidth, setPaneWidth] = useState(200);
  const layout = useRef<HTMLDivElement>(null);
  const [layoutWidth, setLayoutWidth] = useState(0);
  const detailMinimum = Math.min(240, Math.floor(layoutWidth * 2 / 3));
  const maximum = Math.min(480, Math.max(0, layoutWidth - detailMinimum - 1));
  const minimum = Math.min(128, maximum);
  const width = Math.max(minimum, Math.min(paneWidth, maximum));

  useLayoutEffect(() => {
    const element = layout.current;
    if (!element) return;
    const measure = () => setLayoutWidth(element.clientWidth);
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="kitchen-split-page" ref={layout} data-split={split || undefined}>
      {split && (
        <aside id="kitchen-sections" className="kitchen-split-pane" aria-label="Kitchen Sink topics" style={{ width }}>
          <KitchenSinkSectionLinks inPane />
        </aside>
      )}
      {split && (
        <PanelResizeHandle side="left" panelId="kitchen-sections" label="Resize Kitchen Sink topics" size={width} minimum={minimum} maximum={maximum} className="split-resize-handle" onResize={setPaneWidth} />
      )}
      <div className="kitchen-split-content">
        <Page title="Kitchen Sink" description="Try Workbench’s desktop controls, workspace patterns, and feedback states.">
          <div className="kitchen-tools">
            <Button size="sm" variant="outline" aria-pressed={split} onClick={() => setSplit(open => !open)}>
              <Columns2 /> Split view
            </Button>
            {!split && <KitchenSinkSectionLinks />}
          </div>
          {sections.map(({ id, title, examples }) => (
            <section className="kitchen-section" key={id} aria-labelledby={`demo-${id}`}>
              <h2 id={`demo-${id}`} tabIndex={-1}>{title}</h2>
              <div className="kitchen-grid">{examples}</div>
            </section>
          ))}
        </Page>
      </div>
    </div>
  );
}
