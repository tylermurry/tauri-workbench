import { useRef } from "react";

const minimumSidebarWidth = 148;
const maximumSidebarWidth = 480;
const minimumWorkspaceWidth = 360;

export function getPanelLayout(width: number, gutter: number, left: number, right: number) {
  const openCount = Number(left > 0) + Number(right > 0);
  const budget = Math.max(0, width - Math.min(minimumWorkspaceWidth, Math.floor(width / 2)) - openCount * gutter);
  const minimum = Math.min(minimumSidebarWidth, Math.floor(budget / Math.max(1, openCount)));
  const leftExtra = left ? Math.max(0, left - minimum) : 0;
  const rightExtra = right ? Math.max(0, right - minimum) : 0;
  const extra = leftExtra + rightExtra;
  const scale = extra > 0 ? Math.min(1, (budget - openCount * minimum) / extra) : 1;
  const leftWidth = left ? minimum + Math.floor(leftExtra * scale) : 0;
  const rightWidth = right ? minimum + Math.floor(rightExtra * scale) : 0;

  return {
    minimum,
    leftWidth,
    rightWidth,
    leftMaximum: Math.min(maximumSidebarWidth, budget - rightWidth),
    rightMaximum: Math.min(maximumSidebarWidth, budget - leftWidth),
  };
}

type PanelResizeHandleProps = {
  side: "left" | "right";
  panelId: string;
  width: number;
  minimum: number;
  maximum: number;
  onResize: (width: number) => void;
};

export function PanelResizeHandle({ side, panelId, width, minimum, maximum, onResize }: PanelResizeHandleProps) {
  const drag = useRef<{ pointerId: number; x: number; width: number } | null>(null);
  const direction = side === "left" ? 1 : -1;

  function resize(nextWidth: number) {
    const clamped = Math.max(minimum, Math.min(maximum, nextWidth));
    if (clamped !== width) onResize(clamped);
  }

  return (
    <div
      className="panel-resize-handle"
      role="separator"
      tabIndex={0}
      aria-label={`Resize ${side} panel`}
      aria-controls={panelId}
      aria-orientation="vertical"
      aria-valuemin={minimum}
      aria-valuemax={maximum}
      aria-valuenow={width}
      aria-valuetext={`${width} pixels`}
      onPointerDown={event => {
        if (event.button !== 0 || drag.current) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { pointerId: event.pointerId, x: event.clientX, width };
      }}
      onPointerMove={event => {
        const start = drag.current;
        if (start?.pointerId === event.pointerId) {
          resize(start.width + Math.round(event.clientX - start.x) * direction);
        }
      }}
      onLostPointerCapture={event => {
        if (drag.current?.pointerId === event.pointerId) drag.current = null;
      }}
      onKeyDown={event => {
        switch (event.key) {
          case "ArrowLeft": resize(width - 16 * direction); break;
          case "ArrowRight": resize(width + 16 * direction); break;
          case "Home": resize(minimum); break;
          case "End": resize(maximum); break;
          default: return;
        }
        event.preventDefault();
      }}
    />
  );
}
