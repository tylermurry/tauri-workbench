import { applyTheme, readAppearance, resolveTheme } from "./appearance";

document.documentElement.toggleAttribute("data-macos-vibrancy", "__WORKBENCH_OVERLAY_TITLEBAR__" in window);
applyTheme(resolveTheme(readAppearance(), matchMedia("(prefers-color-scheme: dark)").matches));
