import { isTauri } from "@tauri-apps/api/core";
import { PhysicalPosition, PhysicalSize } from "@tauri-apps/api/dpi";
import { availableMonitors, getCurrentWindow } from "@tauri-apps/api/window";
import { readPreference, writePreference } from "./preferences";

type Bounds = { x: number; y: number; width: number; height: number; maximized: boolean };
type Screen = { x: number; y: number; width: number; height: number };
const boundsKey = "windowBounds";

function readBounds(): Bounds | undefined {
  const value = readPreference(boundsKey);
  if (!value || typeof value !== "object") return;
  const bounds = value as Partial<Bounds>;
  if ([bounds.x, bounds.y, bounds.width, bounds.height].every(Number.isSafeInteger)
    && (bounds.width ?? 0) > 0 && (bounds.height ?? 0) > 0 && typeof bounds.maximized === "boolean") {
    return bounds as Bounds;
  }
}

function hasVisibleTitleBar(bounds: Screen, screens: Screen[]) {
  const titleX = bounds.x + Math.min(bounds.width / 2, 100);
  const titleY = bounds.y + 16;
  return screens.some(({ x, y, width, height }) =>
    titleX >= x && titleX < x + width && titleY >= y && titleY < y + height);
}

export async function restoreWorkbenchWindow() {
  if (!isTauri()) return;
  const saved = readBounds();
  if (!saved) return;
  const monitors = await availableMonitors().catch(() => []);
  const screens = monitors.map(({ position, size }) => ({ ...position, ...size }));
  if (!hasVisibleTitleBar(saved, screens)) return;

  const window = getCurrentWindow();
  await window.setSize(new PhysicalSize(saved.width, saved.height));
  await window.setPosition(new PhysicalPosition(saved.x, saved.y)).catch(() => {});
  if (saved.maximized) await window.maximize();
}

export function trackWorkbenchWindow() {
  if (!isTauri()) return;
  const window = getCurrentWindow();
  const unsubscribers: (() => void)[] = [];
  let disposed = false;
  let revision = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function save(request: number) {
    const [maximized, minimized, position, size] = await Promise.all([
      window.isMaximized(), window.isMinimized(), window.outerPosition(), window.innerSize(),
    ]);
    if (disposed || request !== revision || minimized) return;
    if (maximized) {
      const normal = readBounds();
      if (normal) writePreference(boundsKey, { ...normal, maximized });
    } else {
      writePreference(boundsKey, { x: position.x, y: position.y, width: size.width, height: size.height, maximized } satisfies Bounds);
    }
  }

  const reportError = (error: unknown) => console.warn("Could not remember the workbench window", error);
  function scheduleSave() {
    if (disposed) return;
    const request = ++revision;
    clearTimeout(timer);
    timer = setTimeout(() => void save(request).catch(reportError), 150);
  }

  for (const subscription of [window.onMoved(scheduleSave), window.onResized(scheduleSave)]) {
    void subscription.then(unsubscribe => {
      if (disposed) unsubscribe();
      else unsubscribers.push(unsubscribe);
    }).catch(reportError);
  }
  void save(++revision).catch(reportError);

  return () => {
    disposed = true;
    clearTimeout(timer);
    unsubscribers.forEach(unsubscribe => unsubscribe());
  };
}
