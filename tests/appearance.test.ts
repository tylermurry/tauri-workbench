import { describe, expect, it } from "vitest";
import { parseAppearance, resolveTheme } from "../src/lib/appearance";

describe("appearance", () => {
  it("defaults to dark when storage is missing or invalid", () => {
    expect(parseAppearance(null)).toBe("dark");
    expect(parseAppearance("invalid")).toBe("dark");
  });

  it("honors saved explicit preferences independently of the system", () => {
    expect(resolveTheme(parseAppearance("light"), true)).toBe("light");
    expect(resolveTheme(parseAppearance("dark"), false)).toBe("dark");
  });

  it("resolves System according to the current system appearance", () => {
    const preference = parseAppearance("system");
    expect(resolveTheme(preference, false)).toBe("light");
    expect(resolveTheme(preference, true)).toBe("dark");
  });
});
