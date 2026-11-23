export function readPreference(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(`workbench.${key}`) ?? "null");
  } catch {
    return null;
  }
}

export function writePreference(key: string, value: unknown) {
  try {
    localStorage.setItem(`workbench.${key}`, JSON.stringify(value));
  } catch {
    // The current session still works when storage is unavailable.
  }
}
