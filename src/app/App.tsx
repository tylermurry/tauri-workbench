import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Minus, Monitor, Moon, PanelBottom, PanelBottomOpen, PanelLeft, PanelLeftOpen, PanelRight, PanelRightOpen, Sun, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Toaster } from "@/components/ui/sonner";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAppearance } from "@/lib/use-appearance";
import type { Appearance } from "@/lib/appearance";
import { readPreference, writePreference } from "@/lib/preferences";
import { restoreWorkbenchWindow, trackWorkbenchWindow } from "@/lib/window-state";
import { GettingStartedPage } from "@/pages/getting-started";
import { OverviewPage } from "@/pages/overview";
import { ColorsPage } from "@/pages/colors";
import { TypographyPage } from "@/pages/typography";
import { KitchenSinkPage } from "@/pages/kitchen-sink";
import { navigation, WorkbenchIcon, type PageId } from "./navigation";
import { getPanelLayout, PanelResizeHandle } from "./panel-resize";

const appearances = {
  dark: { label: "Dark", icon: Moon },
  light: { label: "Light", icon: Sun },
  system: { label: "System", icon: Monitor },
} as const;

const shellGutter = 8;
const railWidth = 30;
const toolbarHeight = 48;
const statusHeight = 27;
const minimumDockHeight = 112;
const minimumWorkspaceHeight = 240;
export function App() {
  const appearanceState = useAppearance();

  return (
    <TooltipProvider delay={300}>
      <Workbench appearanceState={appearanceState} />
      <Toaster theme={appearanceState.theme} />
    </TooltipProvider>
  );
}

function Workbench({ appearanceState }: { appearanceState: ReturnType<typeof useAppearance> }) {
  const [history, setHistory] = useState<{ pages: PageId[]; index: number }>({ pages: ["getting-started"], index: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(() => readPreference("sidebarOpen") !== false);
  const [rightPanelOpen, setRightPanelOpen] = useState(() => readPreference("rightPanelOpen") === true);
  const [dockOpen, setDockOpen] = useState(false);
  const [dockHeight, setDockHeight] = useState(() => {
    const stored = readPreference("dockHeight");
    return typeof stored === "number" && Number.isFinite(stored) ? stored : 200;
  });
  const [panelWidths, setPanelWidths] = useState<{ left?: number; right?: number }>({});
  const [availableWidth, setAvailableWidth] = useState(() => window.innerWidth - 2 * shellGutter);
  const [availableHeight, setAvailableHeight] = useState(() => window.innerHeight);
  const shell = useRef<HTMLDivElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const dockToggle = useRef<HTMLButtonElement>(null);
  const restoredWindow = useRef<Promise<void> | undefined>(undefined);
  const page = history.pages[history.index];
  const overlayTitlebar = "__WORKBENCH_OVERLAY_TITLEBAR__" in window;
  const toggleLabel = sidebarOpen ? "Hide left panel" : "Show left panel";
  const rightToggleLabel = rightPanelOpen ? "Hide right panel" : "Show right panel";
  const dockToggleLabel = dockOpen ? "Hide bottom dock" : "Show bottom dock";
  const { appearance, theme, changeAppearance } = appearanceState;
  const AppearanceIcon = appearances[appearance].icon;
  const group = navigation.find(section => section.items.some(item => item.id === page));
  const activeLabel = group?.items.find(item => item.id === page)?.label;
  const defaultPanelWidth = availableWidth + 2 * shellGutter <= 950 ? 188 : 220;
  const railOffset = sidebarOpen ? 0 : railWidth + shellGutter;
  const { minimum, leftWidth, rightWidth, leftMaximum, rightMaximum } = getPanelLayout(
    Math.max(0, availableWidth - railOffset),
    shellGutter,
    sidebarOpen ? panelWidths.left ?? defaultPanelWidth : 0,
    rightPanelOpen ? panelWidths.right ?? defaultPanelWidth : 0,
  );
  const dockBudget = Math.max(0, availableHeight - toolbarHeight - statusHeight - shellGutter);
  const dockMaximum = Math.max(0, dockBudget - Math.min(minimumWorkspaceHeight, Math.floor(dockBudget / 2)));
  const dockMinimum = Math.min(minimumDockHeight, dockMaximum);
  const dockSize = Math.max(dockMinimum, Math.min(dockMaximum, dockHeight));

  useLayoutEffect(() => {
    const frame = shell.current;
    const content = workspace.current;
    if (!frame || !content) return;
    const measure = () => {
      setAvailableWidth(content.clientWidth);
      setAvailableHeight(frame.clientHeight);
    };
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(content);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    let stopTracking: (() => void) | undefined;
    restoredWindow.current ??= restoreWorkbenchWindow().catch(error => console.warn("Could not restore the workbench window", error));
    void restoredWindow.current.then(() => {
      if (active) stopTracking = trackWorkbenchWindow();
    });
    return () => {
      active = false;
      stopTracking?.();
    };
  }, []);
  useEffect(() => writePreference("sidebarOpen", sidebarOpen), [sidebarOpen]);
  useEffect(() => writePreference("rightPanelOpen", rightPanelOpen), [rightPanelOpen]);
  useEffect(() => writePreference("dockHeight", dockHeight), [dockHeight]);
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
    <div ref={shell} className="app-shell" style={{ "--shell-gutter": `${shellGutter}px`, "--rail-width": `${railWidth}px`, "--rail-offset": `${railOffset}px` } as CSSProperties}>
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
          <Button ref={dockToggle} variant="ghost" size="icon-sm" aria-label={dockToggleLabel} title={dockToggleLabel} aria-controls="app-dock" aria-expanded={dockOpen} onClick={() => setDockOpen(open => !open)}>
            {dockOpen ? <PanelBottom /> : <PanelBottomOpen />}
          </Button>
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
        {sidebarOpen ? (
          <PanelResizeHandle side="left" panelId="app-sidebar" size={leftWidth} minimum={minimum} maximum={leftMaximum} onResize={width => resizePanel("left", width)} />
        ) : (
          <nav aria-label="Workbench navigation" className="nav-rail">
            {navigation.map(({ label, items }) => (
              <section key={label} aria-label={label} className="nav-rail-group">
                {items.map(({ id, label: title, icon: Icon }) => (
                  <Tooltip key={id}>
                    <TooltipTrigger render={<Button variant="ghost" size="icon-sm" className="nav-rail-item" aria-label={title} aria-current={page === id ? "page" : undefined} onClick={() => navigate(id)} />}>
                      <Icon />
                    </TooltipTrigger>
                    <TooltipContent role="tooltip" side="right">{title}</TooltipContent>
                  </Tooltip>
                ))}
              </section>
            ))}
          </nav>
        )}
        <main className="app-main" ref={main} aria-label={activeLabel} tabIndex={-1}>
          {page === "getting-started" && <GettingStartedPage onBrowse={() => navigate("overview")} />}
          {page === "overview" && <OverviewPage onNavigate={navigate} />}
          {page === "colors" && <ColorsPage />}
          {page === "typography" && <TypographyPage />}
          {page === "kitchen-sink" && <KitchenSinkPage />}
        </main>
        {rightPanelOpen && <PanelResizeHandle side="right" panelId="app-right-panel" size={rightWidth} minimum={minimum} maximum={rightMaximum} onResize={width => resizePanel("right", width)} />}
        <aside className="app-sidebar" id="app-right-panel" aria-labelledby="right-panel-heading" hidden={!rightPanelOpen} style={{ width: rightWidth }}>
          <header className="panel-header"><h2 id="right-panel-heading">Right panel</h2></header>
        </aside>
      </div>
      <div className="app-dock" hidden={!dockOpen}>
        <PanelResizeHandle side="bottom" panelId="app-dock" label="Resize bottom dock" className="dock-resize-handle" size={dockSize} minimum={dockMinimum} maximum={dockMaximum} onResize={setDockHeight} />
        <section id="app-dock" className="dock-panel" aria-labelledby="dock-title" style={{ height: dockSize }}>
          <header className="panel-header">
            <h2 id="dock-title">Bottom dock</h2>
            <Button variant="ghost" size="icon-sm" className="dock-hide" aria-label="Hide bottom dock" title="Hide bottom dock" onClick={() => {
              setDockOpen(false);
              dockToggle.current?.focus();
            }}><Minus /></Button>
          </header>
        </section>
      </div>
      <footer className="app-status">
        <div><span className="status-theme"><AppearanceIcon size={12} />{appearances[theme].label}{appearance === "system" ? " · System" : ""}</span><span className="status-tauri"><Terminal size={12} /> Tauri Workbench</span></div>
      </footer>
    </div>
  );
}

