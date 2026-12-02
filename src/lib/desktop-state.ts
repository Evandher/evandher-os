import type {
  AppId,
  AppWindow,
  DesktopApp,
  DesktopSize,
  DesktopState,
  WindowMode,
  WindowRect,
} from "@/types/desktop";

export const DESKTOP_STORAGE_KEY = "evandher-desktop-v1";
export function appForPath(path: string, apps: DesktopApp[]) {
  if (path === "/") return apps.find((app) => app.id === "welcome");
  return apps.find(
    (app) =>
      app.href !== "/" &&
      (path === app.href || path.startsWith(`${app.href}/`)),
  );
}
export function clampRect(rect: WindowRect, size: DesktopSize): WindowRect {
  const width = Math.min(
    Math.max(320, rect.width),
    Math.max(1, size.width - 16),
  );
  const height = Math.min(
    Math.max(260, rect.height),
    Math.max(1, size.height - 16),
  );
  return {
    width,
    height,
    x: Math.min(Math.max(8, rect.x), Math.max(8, size.width - width - 8)),
    y: Math.min(Math.max(8, rect.y), Math.max(8, size.height - height - 8)),
  };
}
export function displayRect(window: AppWindow, size: DesktopSize): WindowRect {
  if (size.width < 700 || window.mode === "maximized")
    return { x: 0, y: 0, width: size.width, height: size.height };
  if (window.mode === "left" || window.mode === "right")
    return {
      x: window.mode === "left" ? 8 : size.width / 2 + 4,
      y: 8,
      width: size.width / 2 - 12,
      height: size.height - 16,
    };
  return clampRect(window.rect, size);
}
export function initialWindow(id: AppId, path: string, index = 0): AppWindow {
  return {
    id,
    path,
    rect: {
      x: 224 + (index % 5) * 30,
      y: 48 + (index % 5) * 28,
      width: id === "welcome" ? 720 : 900,
      height: id === "welcome" ? 464 : 580,
    },
    mode: "normal",
    minimized: false,
  };
}
export type DesktopAction =
  | { type: "hydrate"; state: DesktopState }
  | { type: "open"; id: AppId; path: string }
  | { type: "focus"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "mode"; id: AppId; mode: WindowMode }
  | { type: "rect"; id: AppId; rect: WindowRect }
  | { type: "reset" };
export function desktopReducer(
  state: DesktopState,
  action: DesktopAction,
): DesktopState {
  if (action.type === "hydrate") return { ...action.state, hydrated: true };
  if (action.type === "reset")
    return { windows: [], activeId: null, hydrated: true };
  if (action.type === "open") {
    const existing = state.windows.find((item) => item.id === action.id);
    return {
      ...state,
      windows: [
        ...state.windows.filter((item) => item.id !== action.id),
        existing
          ? { ...existing, path: action.path, minimized: false }
          : initialWindow(action.id, action.path, state.windows.length),
      ],
      activeId: action.id,
    };
  }
  if (action.type === "focus") {
    const target = state.windows.find((item) => item.id === action.id);
    if (!target || (state.activeId === action.id && !target.minimized))
      return state;
    return {
      ...state,
      windows: [
        ...state.windows.filter((item) => item.id !== action.id),
        { ...target, minimized: false },
      ],
      activeId: action.id,
    };
  }
  if (action.type === "close" || action.type === "minimize") {
    const windows =
      action.type === "close"
        ? state.windows.filter((item) => item.id !== action.id)
        : state.windows.map((item) =>
            item.id === action.id ? { ...item, minimized: true } : item,
          );
    return {
      ...state,
      windows,
      activeId:
        state.activeId === action.id
          ? (windows.filter((item) => !item.minimized).at(-1)?.id ?? null)
          : state.activeId,
    };
  }
  return {
    ...state,
    windows: state.windows.map((item) =>
      item.id === action.id
        ? action.type === "rect"
          ? { ...item, rect: action.rect, mode: "normal" }
          : { ...item, mode: action.mode }
        : item,
    ),
  };
}
export function restoreDesktop(
  raw: string | null,
  apps: DesktopApp[],
  paths: string[],
): DesktopState | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (
      !data ||
      typeof data !== "object" ||
      !("windows" in data) ||
      !Array.isArray(data.windows)
    )
      return null;
    const windows: AppWindow[] = [];
    for (const entry of data.windows.slice(0, apps.length)) {
      if (!entry || typeof entry !== "object") continue;
      const value = entry as Record<string, unknown>;
      const app = apps.find((item) => item.id === value.id);
      if (
        !app ||
        windows.some((item) => item.id === app.id) ||
        typeof value.path !== "string" ||
        !paths.includes(value.path) ||
        appForPath(value.path, apps)?.id !== app.id
      )
        continue;
      const rect = value.rect as Record<string, unknown> | undefined;
      if (
        !rect ||
        ![rect.x, rect.y, rect.width, rect.height].every(
          (part) =>
            typeof part === "number" &&
            Number.isFinite(part) &&
            Math.abs(part) < 10000,
        )
      )
        continue;
      windows.push({
        id: app.id,
        path: value.path,
        rect: rect as WindowRect,
        mode:
          value.mode === "maximized" ||
          value.mode === "left" ||
          value.mode === "right"
            ? value.mode
            : "normal",
        minimized: value.minimized === true,
      });
    }
    const active =
      "activeId" in data
        ? windows.find((item) => item.id === data.activeId && !item.minimized)
            ?.id
        : undefined;
    return {
      windows,
      activeId:
        active ?? windows.filter((item) => !item.minimized).at(-1)?.id ?? null,
      hydrated: true,
    };
  } catch {
    return null;
  }
}
