import { useLayoutEffect, useState } from "react";
import { applyTheme, readAppearance, resolveTheme, saveAppearance, type Appearance } from "./appearance";

export function useAppearance() {
  const [appearance, setAppearance] = useState(readAppearance);
  const [prefersDark, setPrefersDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  const theme = resolveTheme(appearance, prefersDark);

  useLayoutEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    const update = () => setPrefersDark(query.matches);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => applyTheme(theme), [theme]);

  function changeAppearance(next: Appearance) {
    setAppearance(next);
    saveAppearance(next);
  }

  return { appearance, theme, changeAppearance };
}
