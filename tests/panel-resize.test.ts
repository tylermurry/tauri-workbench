import { describe, expect, it } from "vitest";
import { getPanelLayout } from "../src/app/panel-resize";

describe("panel layout", () => {
  it.each([900, 1280])("keeps at least 360px for the workspace at a %ipx window", windowWidth => {
    const gutter = 8;
    const width = windowWidth - 2 * gutter;
    const { minimum, leftWidth, rightWidth, leftMaximum, rightMaximum } = getPanelLayout(width, gutter, 480, 480);

    expect(leftWidth).toBeGreaterThanOrEqual(minimum);
    expect(rightWidth).toBeGreaterThanOrEqual(minimum);
    expect(width - leftMaximum - rightWidth - 2 * gutter).toBeGreaterThanOrEqual(360);
    expect(width - leftWidth - rightMaximum - 2 * gutter).toBeGreaterThanOrEqual(360);
  });

  it("returns the available width to a sidebar when the other is hidden", () => {
    const open = getPanelLayout(884, 8, 480, 220);
    const closed = getPanelLayout(884, 8, 480, 0);

    expect(open.leftWidth).toBeLessThan(480);
    expect(closed.leftWidth).toBe(480);
    expect(closed.rightWidth).toBe(0);
  });

  it("enforces desktop minimums after resizing in a narrow preview", () => {
    const narrow = getPanelLayout(400, 8, 188, 188);
    const wide = getPanelLayout(884, 8, narrow.leftWidth, narrow.rightWidth);

    expect(wide.leftWidth).toBe(wide.minimum);
    expect(wide.rightWidth).toBe(wide.minimum);
  });
});
