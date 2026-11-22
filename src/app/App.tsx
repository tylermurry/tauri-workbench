import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Monitor, Moon, PanelLeft, PanelLeftOpen, PanelRight, PanelRightOpen, Sun, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAppearance } from "@/lib/use-appearance";
import type { Appearance } from "@/lib/appearance";
import { OverviewPage } from "@/pages/overview";
import { ColorsPage } from "@/pages/colors";
import { TypographyPage } from "@/pages/typography";
import { KitchenSinkPage, KitchenSinkSectionLinks } from "@/pages/kitchen-sink";
import { navigation, WorkbenchIcon, type PageId } from "./navigation";
import { getPanelLayout, PanelResizeHandle } from "./panel-resize";

const appearances = {
  dark: { label: "Dark", icon: Moon },
  light: { label: "Light", icon: Sun },
  system: { label: "System", icon: Monitor },
} as const;

const shellGutter = 8;

export function App() {
  const [history, setHistory] = useState<{ pages: PageId[]; index: number }>({ pages: ["overview"], index: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [panelWidths, setPanelWidths] = useState<{ left?: number; right?: number }>({});
  const [availableWidth, setAvailableWidth] = useState(() => window.innerWidth - 2 * shellGutter);
  const workspace = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const page = history.pages[history.index];
  const overlayTitlebar = "__WORKBENCH_OVERLAY_TITLEBAR__" in window;
  const toggleLabel = sidebarOpen ? "Hide left panel" : "Show left panel";
  const rightToggleLabel = rightPanelOpen ? "Hide right panel" : "Show right panel";
  const { appearance, theme, changeAppearance } = useAppearance();
  const AppearanceIcon = appearances[appearance].icon;
  const group = navigation.find(section => section.items.some(item => item.id === page));
  const activeLabel = group?.items.find(item => item.id === page)?.label;
  const defaultPanelWidth = availableWidth + 2 * shellGutter <= 950 ? 188 : 220;
  const { minimum, leftWidth, rightWidth, leftMaximum, rightMaximum } = getPanelLayout(
    availableWidth,
    shellGutter,
    sidebarOpen ? panelWidths.left ?? defaultPanelWidth : 0,
    rightPanelOpen ? panelWidths.right ?? defaultPanelWidth : 0,
  );

  useLayoutEffect(() => {
    const element = workspace.current;
    if (!element) return;
    const measure = () => setAvailableWidth(element.clientWidth);
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [page]);

  function navigate(target: PageId) {
    setHistory(current => {
      if (current.pages[current.index] === target) return current;
      return { pages: [...current.pages.slice(0, current.index + 1), target], index: current.index + 1 };
    });
  }

  function stepHistory(offset: -1 | 1) {
    setHistory(current => {
      const index = current.index + offset;
      return index >= 0 && index < current.pages.length ? { ...current, index } : current;
    });
  }

  function resizePanel(side: "left" | "right", width: number) {
    setPanelWidths(current => ({
      left: sidebarOpen ? leftWidth : current.left,
      right: rightPanelOpen ? rightWidth : current.right,
      [side]: width,
    }));
  }

  return (
    <TooltipProvider delay={300}>
      <div className="app-shell" style={{ "--shell-gutter": `${shellGutter}px` } as CSSProperties}>
        <header className="app-toolbar" data-overlay-titlebar={overlayTitlebar} data-tauri-drag-region={overlayTitlebar ? "deep" : undefined}>
          <div className="toolbar-navigation" role="group" aria-label="View controls">
            <Button variant="ghost" size="icon-sm" aria-label={toggleLabel} title={toggleLabel} aria-controls="app-sidebar" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(open => !open)}>
              {sidebarOpen ? <PanelLeft /> : <PanelLeftOpen />}
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Back" title="Back" disabled={history.index === 0} onClick={() => stepHistory(-1)}><ChevronLeft /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Forward" title="Forward" disabled={history.index === history.pages.length - 1} onClick={() => stepHistory(1)}><ChevronRight /></Button>
          </div>
          <div className="toolbar-brand">
            <span className="brand-mark" aria-hidden="true"><WorkbenchIcon size={16} /></span>
            <strong>Workbench</strong>
          </div>
          <div className="toolbar-actions" role="group" aria-label="Window controls">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="ghost" size="sm" className="theme-trigger" aria-label="Appearance" />}>
                <AppearanceIcon size={15} /><span>{appearances[appearance].label}</span><ChevronDown size={13} />
              </DropdownMenuTrigger>
              <DropdownMenuContent aria-label="Appearance options">
                <div className="wb-menu-label">Appearance</div>
                <DropdownMenuRadioGroup value={appearance} onValueChange={value => changeAppearance(value as Appearance)}>
                  {Object.entries(appearances).map(([value, item]) => <DropdownMenuRadioItem key={value} value={value}><item.icon /> {item.label}</DropdownMenuRadioItem>)}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="icon-sm" aria-label={rightToggleLabel} title={rightToggleLabel} aria-controls="app-right-panel" aria-expanded={rightPanelOpen} onClick={() => setRightPanelOpen(open => !open)}>
              {rightPanelOpen ? <PanelRight /> : <PanelRightOpen />}
            </Button>
          </div>
        </header>
        <div className="app-workspace" ref={workspace}>
          <aside className="app-sidebar" id="app-sidebar" aria-label="Left panel" hidden={!sidebarOpen} style={{ width: leftWidth }}>
            <nav aria-label="Workbench navigation" className="sidebar-nav">
              {navigation.map(({ label, items }) => (
                <section key={label} aria-label={label} className="nav-group">
                  <h2>{label}</h2>
                  {items.map(({ id, label: title, icon: Icon }) => (
                    <Button key={id} variant="ghost" className="nav-item" aria-current={page === id ? "page" : undefined} onClick={() => navigate(id)}>
                      <Icon /><span>{title}</span>
                    </Button>
                  ))}
                </section>
              ))}
            </nav>
          </aside>
          {sidebarOpen && <PanelResizeHandle side="left" panelId="app-sidebar" width={leftWidth} minimum={minimum} maximum={leftMaximum} onResize={width => resizePanel("left", width)} />}
          <main className="app-main" ref={main} aria-label={activeLabel}>
            {page === "overview" && <OverviewPage onNavigate={navigate} />}
            {page === "colors" && <ColorsPage />}
            {page === "typography" && <TypographyPage />}
            {page === "kitchen-sink" && <KitchenSinkPage />}
          </main>
          {rightPanelOpen && <PanelResizeHandle side="right" panelId="app-right-panel" width={rightWidth} minimum={minimum} maximum={rightMaximum} onResize={width => resizePanel("right", width)} />}
          <aside className="app-sidebar right-panel" id="app-right-panel" aria-labelledby="right-panel-heading" hidden={!rightPanelOpen} style={{ width: rightWidth }}>
            <h2 id="right-panel-heading">Page details</h2>
            <div className="right-panel-page">
              <span>{group?.label}</span>
              <strong>{activeLabel}</strong>
            </div>
            {page === "kitchen-sink" && <KitchenSinkSectionLinks variant="sidebar" />}
          </aside>
        </div>
        <footer className="app-status">
          <div><span className="status-theme"><AppearanceIcon size={12} />{appearances[theme].label}{appearance === "system" ? " · System" : ""}</span><span className="status-tauri"><Terminal size={12} /> Tauri Workbench</span></div>
        </footer>
      </div>
      <Toaster theme={theme} />
    </TooltipProvider>
  );
}

