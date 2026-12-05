"use client";
import { Localized } from "@/components/interactive/language";

import {
  useRef,
  useEffect,
  useState,
  type ReactNode,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import {
  Minus,
  Maximize2,
  Minimize2,
  X,
  Grip,
  Ellipsis,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import type {
  AppWindow,
  DesktopApp,
  DesktopSize,
  WindowRect,
  WindowMode,
} from "@/types/desktop";
import { clampRect, displayRect } from "@/lib/desktop-state";
import { AppIcon } from "./app-icon";

export function DesktopWindow({
  app,
  window: item,
  size,
  active,
  zIndex,
  children,
  onFocus,
  onClose,
  onMinimize,
  onMode,
  onRect,
}: {
  app: DesktopApp;
  window: AppWindow;
  size: DesktopSize;
  active: boolean;
  zIndex: number;
  children: ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMode: (mode: WindowMode) => void;
  onRect: (rect: WindowRect) => void;
}) {
  const rect = displayRect(item, size);
  const element = useRef<HTMLElement>(null);
  useEffect(() => {
    const target = element.current;
    if (
      active &&
      !item.minimized &&
      target &&
      !target.contains(document.activeElement)
    ) {
      (
        target.querySelector<HTMLInputElement>(".terminal-form input") ?? target
      ).focus({ preventScroll: true });
    }
  }, [active, item.minimized]);
  useEffect(() => {
    const target = element.current;
    const dismiss = (
      event: globalThis.KeyboardEvent | globalThis.PointerEvent,
    ) => {
      const menu = target?.querySelector<HTMLDetailsElement>("details[open]");
      if (!menu) return;
      if (event instanceof globalThis.KeyboardEvent && event.key === "Escape") {
        menu.open = false;
        menu.querySelector<HTMLElement>("summary")?.focus();
      } else if (
        event instanceof globalThis.PointerEvent &&
        !menu.contains(event.target as Node)
      )
        menu.open = false;
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);
  const gesture = useRef<{
    kind: "move" | "resize";
    x: number;
    y: number;
    rect: WindowRect;
  } | null>(null);
  const [moving, setMoving] = useState(false);
  function start(event: PointerEvent<HTMLElement>, kind: "move" | "resize") {
    if (event.button !== 0 || size.width < 700 || item.mode !== "normal")
      return;
    if (
      kind === "move" &&
      event.target instanceof Element &&
      event.target.closest(
        "button:not(.window-move-handle), a, summary, details",
      )
    )
      return;
    event.preventDefault();
    onFocus();
    gesture.current = { kind, x: event.clientX, y: event.clientY, rect };
    event.currentTarget.setPointerCapture(event.pointerId);
    setMoving(true);
  }
  function move(event: PointerEvent<HTMLElement>) {
    const origin = gesture.current;
    if (!origin) return;
    const dx = event.clientX - origin.x,
      dy = event.clientY - origin.y;
    onRect(
      clampRect(
        origin.kind === "move"
          ? { ...origin.rect, x: origin.rect.x + dx, y: origin.rect.y + dy }
          : {
              ...origin.rect,
              width: origin.rect.width + dx,
              height: origin.rect.height + dy,
            },
        size,
      ),
    );
  }
  function end(event: PointerEvent<HTMLElement>) {
    gesture.current = null;
    setMoving(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }
  function keyboard(
    event: KeyboardEvent<HTMLElement>,
    kind: "move" | "resize",
  ) {
    const delta = {
      ArrowLeft: [-16, 0],
      ArrowRight: [16, 0],
      ArrowUp: [0, -16],
      ArrowDown: [0, 16],
    }[event.key];
    if (!delta || size.width < 700) return;
    event.preventDefault();
    onRect(
      clampRect(
        kind === "move"
          ? { ...rect, x: rect.x + delta[0], y: rect.y + delta[1] }
          : {
              ...rect,
              width: rect.width + delta[0],
              height: rect.height + delta[1],
            },
        size,
      ),
    );
  }
  return (
    <Localized>
      <section
        ref={element}
        tabIndex={-1}
        className={`os-window ${active ? "is-active" : ""} ${moving ? "is-moving" : ""} mode-${item.mode}`}
        role="dialog"
        aria-modal="false"
        aria-label={`${app.label} application`}
        data-app={app.id}
        hidden={item.minimized || (size.width < 700 && !active)}
        style={{
          left: rect.x,
          top: rect.y,
          width: rect.width,
          height: rect.height,
          zIndex,
        }}
        onPointerDownCapture={onFocus}
        onFocusCapture={onFocus}
      >
        <header
          className="os-window-titlebar"
          onPointerDown={(event) => start(event, "move")}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onDoubleClick={(event) => {
            if (
              size.width >= 700 &&
              !(
                event.target instanceof Element &&
                event.target.closest("button,details")
              )
            )
              onMode(item.mode === "maximized" ? "normal" : "maximized");
          }}
        >
          <span className={`window-app-icon app-color-${app.id}`}>
            <AppIcon icon={app.icon} size={16} />
          </span>
          <span className="window-title">{app.label}</span>
          <button
            className="window-move-handle"
            aria-label={`Move ${app.label} window`}
            title="Move with pointer or arrow keys"
            onKeyDown={(event) => keyboard(event, "move")}
          >
            <Grip size={13} />
          </button>
          <span className="window-title-detail">EVANDHER OS</span>
          <details className="window-layout-menu">
            <summary
              aria-label={`Layout options for ${app.label}`}
              title="Window layout"
            >
              <Ellipsis size={17} />
            </summary>
            <div>
              <button onClick={() => onMode("left")}>
                <ArrowLeft size={14} />
                Snap left
              </button>
              <button onClick={() => onMode("right")}>
                <ArrowRight size={14} />
                Snap right
              </button>
              <button onClick={() => onMode("normal")}>Restore size</button>
              <a href={item.path} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} />
                Open direct link
              </a>
            </div>
          </details>
          <div className="window-controls">
            <button
              aria-label={`Minimize ${app.label}`}
              title="Minimize"
              onClick={onMinimize}
            >
              <Minus size={15} />
            </button>
            <button
              className="window-maximize"
              aria-label={`${item.mode === "maximized" ? "Restore" : "Maximize"} ${app.label}`}
              title={item.mode === "maximized" ? "Restore" : "Maximize"}
              onClick={() =>
                onMode(item.mode === "maximized" ? "normal" : "maximized")
              }
            >
              {item.mode === "maximized" ? (
                <Minimize2 size={14} />
              ) : (
                <Maximize2 size={14} />
              )}
            </button>
            <button
              className="window-close"
              aria-label={`Close ${app.label}`}
              title="Close"
              onClick={onClose}
            >
              <X size={16} />
            </button>
          </div>
        </header>
        <div className="os-window-body">{children}</div>
        <button
          className="window-resize-handle"
          aria-label={`Resize ${app.label} window`}
          title="Resize with pointer or arrow keys"
          onPointerDown={(event) => start(event, "resize")}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onKeyDown={(event) => keyboard(event, "resize")}
        >
          <span aria-hidden="true" />
        </button>
      </section>
    </Localized>
  );
}
