"use client";
import { useId, useState, useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function RailTooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  useEffect(() => {
    if (!position) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPosition(null);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [position]);
  function show(element: HTMLElement) {
    const rail = element.closest(".workspace-sidebar");
    if (!rail || rail.getBoundingClientRect().width > 100) return;
    const bounds = element.getBoundingClientRect();
    setPosition({
      top: bounds.top + bounds.height / 2,
      left: rail.getBoundingClientRect().right + 9,
    });
  }
  return (
    <span
      className="rail-tooltip-host"
      aria-describedby={position ? id : undefined}
      onPointerEnter={(event) => show(event.currentTarget)}
      onPointerLeave={() => setPosition(null)}
      onFocus={(event) => show(event.currentTarget)}
      onBlur={() => setPosition(null)}
    >
      {children}
      {position &&
        createPortal(
          <span
            id={id}
            role="tooltip"
            className="workspace-rail-tooltip"
            style={position}
          >
            {label}
          </span>,
          document.body,
        )}
    </span>
  );
}
