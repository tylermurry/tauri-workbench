export type Appearance = "dark" | "light" | "system";
export type Theme = Exclude<Appearance, "system">;

const storageKey = "workbench.appearance";

export function parseAppearance(value: string | null): Appearance {
  return value === "light" || value === "system" ? value : "dark";
}

export function resolveTheme(appearance: Appearance, prefersDark: boolean): Theme {
  return appearance === "system" ? (prefersDark ? "dark" : "light") : appearance;
}

export function readAppearance(): Appearance {
  try {
    return parseAppearance(localStorage.getItem(storageKey));
  } catch {
    return "dark";
  }
}

export function saveAppearance(appearance: Appearance) {
  try {
    localStorage.setItem(storageKey, appearance);
  } catch {
    // Keep the active appearance for this session when storage is unavailable.
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
}
