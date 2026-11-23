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
  side: "left" | "right" | "bottom";
  panelId: string;
  label?: string;
  size: number;
  minimum: number;
  maximum: number;
  onResize: (size: number) => void;
  className?: string;
};

export function PanelResizeHandle({ side, panelId, label = `Resize ${side} panel`, size, minimum, maximum, onResize, className }: PanelResizeHandleProps) {
  const drag = useRef<{ pointerId: number; position: number; size: number } | null>(null);
  const vertical = side === "bottom";
  const direction = side === "left" ? 1 : -1;
  const previousKey = vertical ? "ArrowUp" : "ArrowLeft";
  const nextKey = vertical ? "ArrowDown" : "ArrowRight";

  function resize(nextSize: number) {
    const clamped = Math.max(minimum, Math.min(maximum, nextSize));
    if (clamped !== size) onResize(clamped);
  }

  return (
    <div
      className={className ? `panel-resize-handle ${className}` : "panel-resize-handle"}
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-controls={panelId}
      aria-orientation={vertical ? "horizontal" : "vertical"}
      aria-valuemin={minimum}
      aria-valuemax={maximum}
      aria-valuenow={size}
      aria-valuetext={`${size} pixels`}
      onPointerDown={event => {
        if (event.button !== 0 || drag.current) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { pointerId: event.pointerId, position: vertical ? event.clientY : event.clientX, size };
      }}
      onPointerMove={event => {
        const start = drag.current;
        if (start?.pointerId === event.pointerId) {
          const position = vertical ? event.clientY : event.clientX;
          resize(start.size + Math.round(position - start.position) * direction);
        }
      }}
      onLostPointerCapture={event => {
        if (drag.current?.pointerId === event.pointerId) drag.current = null;
      }}
      onKeyDown={event => {
        switch (event.key) {
          case previousKey: resize(size - 16 * direction); break;
          case nextKey: resize(size + 16 * direction); break;
          case "Home": resize(minimum); break;
          case "End": resize(maximum); break;
          default: return;
        }
        event.preventDefault();
      }}
    />
  );
}
