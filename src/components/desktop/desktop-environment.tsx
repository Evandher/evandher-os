"use client";
import { Localized } from "@/components/interactive/language";
import { LanguagePicker, useLanguage } from "@/components/interactive/language";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Grid2X2,
  Search,
  X,
  ChevronRight,
  PanelBottom,
  Keyboard,
  Settings2,
} from "lucide-react";
import type { DesktopProps } from "./desktop-shell";
import type {
  AppId,
  DesktopApp,
  DesktopSize,
  DesktopState,
} from "@/types/desktop";
import {
  appForPath,
  desktopReducer,
  DESKTOP_STORAGE_KEY,
  initialWindow,
  restoreDesktop,
} from "@/lib/desktop-state";
import { CommandPalette } from "@/components/interactive/command-palette";
import { ThemeObserver } from "@/components/interactive/theme";
import { PanamaClock } from "@/components/interactive/panama-clock";
import { containDialogFocus } from "@/lib/dialog-focus";
import { AppIcon } from "./app-icon";
import { DesktopWindow } from "./window";
import { ApplicationFrame } from "./application-frame";
import { DesktopTerminal } from "./terminal";
import { DesktopSettings } from "./settings";

export function DesktopEnvironment({
  children,
  welcome,
  apps,
  commands,
  labels,
  version,
  timezone,
  profile,
}: DesktopProps) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const router = useRouter();
  const paths = useMemo(() => Object.keys(labels), [labels]);
  const initialPath = useRef(pathname);
  const [state, dispatch] = useReducer(
    desktopReducer,
    undefined,
    (): DesktopState => {
      const app = appForPath(pathname, apps);
      const id = app?.id ?? "not-found";
      return {
        windows: [initialWindow(id, pathname)],
        activeId: id,
        hydrated: false,
      };
    },
  );
  const stage = useRef<HTMLDivElement>(null);
  const frames = useRef(new Map<AppId, HTMLIFrameElement>());
  const [size, setSize] = useState<DesktopSize>({ width: 1280, height: 660 });
  const launcher = useRef<HTMLDialogElement>(null);
  const launcherButton = useRef<HTMLButtonElement>(null);
  const launcherInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [readyPaths, setReadyPaths] = useState<Record<string, boolean>>({});
  useEffect(() => {
    let saved: DesktopState | null = null;
    try {
      saved = restoreDesktop(
        localStorage.getItem(DESKTOP_STORAGE_KEY),
        apps,
        paths,
      );
    } catch {
      /* A session works when browser storage is unavailable. */
    }
    let next = saved ?? {
      windows: [initialWindow("welcome", "/")],
      activeId: "welcome" as AppId,
      hydrated: true,
    };
    if (initialPath.current !== "/") {
      const app = appForPath(initialPath.current, apps);
      next = desktopReducer(next, {
        type: "open",
        id: app?.id ?? "not-found",
        path: initialPath.current,
      });
    }
    dispatch({ type: "hydrate", state: next });
  }, [apps, paths]);
  useEffect(() => {
    if (!state.hydrated) return;
    try {
      localStorage.setItem(
        DESKTOP_STORAGE_KEY,
        JSON.stringify({
          windows: state.windows.filter((item) => item.id !== "not-found"),
          activeId: state.activeId,
        }),
      );
    } catch {
      /* State remains available in this session. */
    }
  }, [state]);
  useEffect(() => {
    if (!stage.current) return;
    const element = stage.current;
    const measure = () =>
      setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!state.hydrated || pathname === "/") return;
    const app = appForPath(pathname, apps);
    dispatch({ type: "open", id: app?.id ?? "not-found", path: pathname });
  }, [pathname, apps, state.hydrated]);
  const openPath = useCallback(
    (path: string) => {
      const app = appForPath(path, apps);
      if (!app || !paths.includes(path)) return;
      dispatch({ type: "open", id: app.id, path });
      launcher.current?.close();
      if (pathname !== path) router.push(path, { scroll: false });
    },
    [apps, paths, pathname, router],
  );
  const focus = useCallback(
    (id: AppId) => {
      dispatch({ type: "focus", id });
      const item = state.windows.find((window) => window.id === id);
      if (item && item.path !== pathname)
        router.replace(item.path, { scroll: false });
    },
    [state.windows, pathname, router],
  );
  useEffect(() => {
    const handler = (event: MessageEvent<unknown>) => {
      if (
        event.origin !== window.location.origin ||
        !event.data ||
        typeof event.data !== "object"
      )
        return;
      const id = [...frames.current].find(
        ([, frame]) => frame.contentWindow === event.source,
      )?.[0];
      if (!id) return;
      const message = event.data as Record<string, unknown>;
      if (message.type !== "evandher-app") return;
      if (message.action === "focus") focus(id);
      if (message.action === "navigate" && typeof message.path === "string")
        openPath(message.path);
      if (message.action === "commands")
        window.dispatchEvent(new Event("open-command-palette"));
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [focus, openPath]);
  function close(id: AppId) {
    const next = desktopReducer(state, { type: "close", id });
    dispatch({ type: "close", id });
    const nextPath =
      next.windows.find((item) => item.id === next.activeId)?.path ?? "/";
    if (nextPath !== pathname) router.replace(nextPath, { scroll: false });
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(`[data-desktop-app="${id}"]`)
        ?.focus(),
    );
  }
  function minimize(id: AppId) {
    const next = desktopReducer(state, { type: "minimize", id });
    dispatch({ type: "minimize", id });
    const nextPath =
      next.windows.find((item) => item.id === next.activeId)?.path ?? "/";
    if (nextPath !== pathname) router.replace(nextPath, { scroll: false });
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(`[data-dock-app="${id}"]`)
        ?.focus(),
    );
  }
  function showDesktop() {
    for (const item of state.windows)
      dispatch({ type: "minimize", id: item.id });
    router.replace("/", { scroll: false });
    launcher.current?.close();
  }
  function resetDesktop() {
    dispatch({ type: "reset" });
    router.replace("/", { scroll: false });
  }
  function intercept(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>("a[href]")
        : null;
    if (!link || link.target === "_blank" || link.hasAttribute("download"))
      return;
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin && paths.includes(url.pathname)) {
      event.preventDefault();
      openPath(url.pathname);
    }
  }
  const activeApp = apps.find((app) => app.id === state.activeId);
  const allApps: DesktopApp[] = state.windows.some(
    (item) => item.id === "not-found",
  )
    ? [
        ...apps,
        {
          id: "not-found",
          label: "Page not found",
          href: pathname,
          icon: "welcome",
          description: "This route does not exist.",
          group: "System",
        },
      ]
    : apps;
  const desktopApps = apps.filter((app) =>
    ["projects", "about", "experience", "lab", "stack", "resume"].includes(
      app.id,
    ),
  );
  const dockApps = apps.filter(
    (app) =>
      [
        "welcome",
        "projects",
        "services",
        "about",
        "lab",
        "experience",
        "resume",
        "terminal",
        "settings",
      ].includes(app.id) || state.windows.some((item) => item.id === app.id),
  );
  const visibleApps = apps.filter((app) =>
    `${app.label} ${app.description} ${t(app.label)} ${t(app.description)}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const serverApp = appForPath(pathname, apps);
  const serverVisible =
    pathname !== "/" &&
    !["terminal", "settings"].includes(serverApp?.id ?? "") &&
    !readyPaths[`${serverApp?.id ?? "not-found"}:${pathname}`] &&
    state.windows.some((item) => item.path === pathname && !item.minimized);
  return (
    <Localized>
      <div className="os-shell" onClickCapture={intercept}>
        <ThemeObserver />
        <header className="os-menubar">
          <div className="os-menubar-left">
            <button
              className="os-system-button"
              aria-label="Open Welcome"
              onClick={() => openPath("/")}
            >
              <span>
                ea<span>_</span>
              </span>
              <strong>EVANDHER OS</strong>
            </button>
            <button
              ref={launcherButton}
              className="os-applications-button"
              onClick={() => {
                setSearch("");
                launcher.current?.showModal();
                launcherInput.current?.focus();
              }}
              aria-haspopup="dialog"
            >
              Applications
            </button>
            <span className="os-active-app">
              {activeApp?.label ?? "Desktop"}
            </span>
          </div>
          <div className="os-menubar-right">
            <LanguagePicker />
            <span className="os-personal-label">
              Personal desktop <span>/</span> v{version}
            </span>
            <button
              className="icon-button os-settings-trigger"
              aria-label="Open Settings"
              title="Settings"
              onClick={() => openPath("/settings")}
            >
              <Settings2 size={16} />
            </button>
            <PanamaClock timezone={timezone} />
            <CommandPalette commands={commands} onNavigate={openPath} />
          </div>
        </header>
        <main id="main-content" className="os-desktop" tabIndex={-1}>
          {!serverVisible && (
            <h1 className="sr-only">
              Evandher OS — personal engineering desktop
            </h1>
          )}
          <div className="desktop-wallpaper" aria-hidden="true">
            <div className="wallpaper-grid" />
            <span className="wallpaper-monogram">
              ea<span>_</span>
            </span>
            <span className="wallpaper-caption">
              SOFTWARE / SYSTEMS / CURIOSITY
            </span>
            <svg viewBox="0 0 600 600">
              <g fill="none" stroke="currentColor">
                <rect x="170" y="170" width="260" height="260" rx="56" />
                <rect x="194" y="194" width="212" height="212" rx="38" />
                <path d="M300 0v170m0 260v170M0 300h170m260 0h170M80 0v600M520 0v600M0 80h600M0 520h600" />
                <circle cx="300" cy="300" r="65" />
              </g>
            </svg>
          </div>
          <nav className="desktop-icons" aria-label="Desktop applications">
            {desktopApps.map((app) => (
              <button
                key={app.id}
                data-desktop-app={app.id}
                className="desktop-shortcut"
                aria-label={`Open ${app.label}`}
                onClick={() => openPath(app.href)}
              >
                <span className={`desktop-app-icon app-color-${app.id}`}>
                  <AppIcon icon={app.icon} size={29} />
                </span>
                <span>{app.label}</span>
              </button>
            ))}
          </nav>
          <div className="desktop-personal-mark">
            <span>EVANDHER ABAD</span>
            <p>
              {profile.role} · {profile.location}
            </p>
            <small>Open an app to explore my world.</small>
          </div>
          <div className="os-stage" ref={stage}>
            {allApps.map((app) => {
              const item = state.windows.find((window) => window.id === app.id);
              if (!item) return null;
              return (
                <DesktopWindow
                  key={app.id}
                  app={app}
                  window={item}
                  size={size}
                  active={state.activeId === app.id}
                  zIndex={
                    10 +
                    state.windows.findIndex((window) => window.id === app.id)
                  }
                  onFocus={() => {
                    if (state.activeId !== app.id || item.minimized)
                      focus(app.id);
                  }}
                  onClose={() => close(app.id)}
                  onMinimize={() => minimize(app.id)}
                  onMode={(mode) =>
                    dispatch({ type: "mode", id: app.id, mode })
                  }
                  onRect={(rect) =>
                    dispatch({ type: "rect", id: app.id, rect })
                  }
                >
                  {app.id === "welcome" ? (
                    welcome
                  ) : app.id === "terminal" ? (
                    <DesktopTerminal profile={profile} onNavigate={openPath} />
                  ) : app.id === "settings" ? (
                    <DesktopSettings
                      version={version}
                      onReset={resetDesktop}
                      onShowDesktop={showDesktop}
                    />
                  ) : app.id === "not-found" ? (
                    <div className="workspace-main os-not-found">
                      {children}
                    </div>
                  ) : (
                    <ApplicationFrame
                      app={app}
                      path={item.path}
                      labels={labels}
                      serverContent={
                        item.path === pathname ? children : undefined
                      }
                      setFrame={(id, element) => {
                        if (element) frames.current.set(id, element);
                        else frames.current.delete(id);
                      }}
                      onReady={(path) =>
                        setReadyPaths((values) =>
                          values[`${app.id}:${path}`]
                            ? values
                            : { ...values, [`${app.id}:${path}`]: true },
                        )
                      }
                    />
                  )}
                </DesktopWindow>
              );
            })}
          </div>
        </main>
        <nav className="os-dock" aria-label="Application dock">
          <button
            className="dock-launcher"
            aria-label="Open applications"
            title="Applications"
            onClick={() => {
              setSearch("");
              launcher.current?.showModal();
              launcherInput.current?.focus();
            }}
          >
            <Grid2X2 size={23} />
          </button>
          <span className="dock-divider" />
          {dockApps.map((app) => {
            const item = state.windows.find((window) => window.id === app.id);
            return (
              <button
                key={app.id}
                data-dock-app={app.id}
                className={`dock-app app-color-${app.id} ${item && !item.minimized && state.activeId === app.id ? "dock-active" : ""}`}
                aria-label={`${item?.minimized ? "Restore" : item ? "Switch to" : "Open"} ${app.label}`}
                title={`${app.label}${item?.minimized ? " — minimized" : ""}`}
                onClick={() => {
                  if (item && !item.minimized && state.activeId === app.id)
                    minimize(app.id);
                  else if (item) focus(app.id);
                  else openPath(app.href);
                }}
              >
                <AppIcon icon={app.icon} size={24} />
                <span className="dock-tooltip">{app.label}</span>
                {item && (
                  <span
                    className={`dock-running ${item.minimized ? "is-minimized" : ""}`}
                  />
                )}
              </button>
            );
          })}
          <span className="dock-divider" />
          <button
            className="dock-desktop"
            aria-label="Show desktop"
            title="Show desktop"
            onClick={showDesktop}
          >
            <PanelBottom size={21} />
          </button>
        </nav>
        <div className="os-desktop-hint">
          <span>Personal engineering system</span>
          <span>
            Ctrl K <Keyboard size={12} aria-hidden="true" />
          </span>
        </div>
        <dialog
          ref={launcher}
          className="os-launcher"
          aria-labelledby="launcher-title"
          onKeyDown={containDialogFocus}
          onClose={() => launcherButton.current?.focus()}
          onClick={(event) => {
            if (event.target === event.currentTarget) launcher.current?.close();
          }}
        >
          <header>
            <div>
              <Grid2X2 size={18} aria-hidden="true" />
              <h2 id="launcher-title">Applications</h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close applications"
              onClick={() => launcher.current?.close()}
            >
              <X size={18} />
            </button>
          </header>
          <div className="launcher-search">
            <Search size={17} aria-hidden="true" />
            <input
              ref={launcherInput}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search applications"
              placeholder="Find an application…"
            />
          </div>
          <div className="launcher-apps">
            {visibleApps.map((app) => (
              <button key={app.id} onClick={() => openPath(app.href)}>
                <span className={`launcher-app-icon app-color-${app.id}`}>
                  <AppIcon icon={app.icon} />
                </span>
                <span>
                  <strong>{app.label}</strong>
                  <small>{app.description}</small>
                </span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          {!visibleApps.length && (
            <p className="launcher-empty" role="status">
              No matching applications.
            </p>
          )}
          <footer>
            <span>{apps.length} applications</span>
            <span>Evandher OS · v{version}</span>
          </footer>
        </dialog>
      </div>
    </Localized>
  );
}
