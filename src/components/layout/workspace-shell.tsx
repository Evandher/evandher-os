"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  LayoutDashboard,
  UserRound,
  BriefcaseBusiness,
  AppWindow,
  Layers3,
  FlaskConical,
  Network,
  Mail,
  FileUser,
  Code2,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Command,
  ChevronRight,
  SquareTerminal,
  MapPin,
  Circle,
} from "lucide-react";
import type { NavigationGroup, CommandItem } from "@/types/navigation";
import { CommandPalette } from "@/components/interactive/command-palette";
import { ThemePicker } from "@/components/interactive/theme";
import { PanamaClock } from "@/components/interactive/panama-clock";
import { RailTooltip } from "@/components/interactive/rail-tooltip";
import { containDialogFocus } from "@/lib/dialog-focus";

const icons = {
  overview: LayoutDashboard,
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: AppWindow,
  stack: Layers3,
  lab: FlaskConical,
  architecture: Network,
  contact: Mail,
  resume: FileUser,
};
function subscribeSidebar(callback: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key !== "sidebar-state" && event.key !== null) return;
    document.documentElement.dataset.sidebar =
      event.newValue === "collapsed" ? "collapsed" : "expanded";
    callback();
  };
  window.addEventListener("sidebar-change", callback);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener("sidebar-change", callback);
    window.removeEventListener("storage", storage);
  };
}
const sidebarSnapshot = () =>
  document.documentElement.dataset.sidebar === "collapsed";
function toggleSidebar() {
  const value = sidebarSnapshot() ? "expanded" : "collapsed";
  document.documentElement.dataset.sidebar = value;
  try {
    localStorage.setItem("sidebar-state", value);
  } catch {
    /* The current session still supports the preference. */
  }
  window.dispatchEvent(new Event("sidebar-change"));
}

export function WorkspaceShell({
  children,
  groups,
  commands,
  labels,
  github,
  version,
  location,
  timezone,
}: {
  children: ReactNode;
  groups: readonly NavigationGroup[];
  commands: CommandItem[];
  labels: Record<string, string>;
  github?: string;
  version: string;
  location: string;
  timezone: string;
}) {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(
    subscribeSidebar,
    sidebarSnapshot,
    () => false,
  );
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const pendingSearch = useRef(false);
  const crumbs =
    pathname === "/"
      ? [{ href: "/", label: "Overview" }]
      : pathname
          .split("/")
          .filter(Boolean)
          .map((segment, index, segments) => {
            const href = `/${segments.slice(0, index + 1).join("/")}`;
            return {
              href,
              label:
                labels[href] ??
                (index === segments.length - 1 ? "Page not found" : segment),
            };
          });
  function openSearch() {
    if (mobileDialog.current?.open) {
      pendingSearch.current = true;
      mobileDialog.current.close();
      return;
    }
    window.dispatchEvent(new Event("open-command-palette"));
  }
  function sidebar(mobile: boolean) {
    return (
      <>
        <div className="workspace-identity">
          <Link
            href="/"
            aria-label="Evandher OS overview"
            onClick={() => mobileDialog.current?.close()}
          >
            <span className="workspace-logo">
              <SquareTerminal size={23} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="sidebar-copy">
              <strong>EVANDHER OS</strong>
              <small>Personal Engineering Workspace</small>
            </span>
          </Link>
          {mobile && (
            <button
              className="icon-button"
              aria-label="Close navigation"
              onClick={() => mobileDialog.current?.close()}
            >
              <X size={20} />
            </button>
          )}
        </div>
        <nav
          className="workspace-nav"
          aria-label={mobile ? "Mobile navigation" : "Main navigation"}
        >
          {groups.map((group) => (
            <div className="sidebar-group" key={group.label}>
              <p className="sidebar-group-label">{group.label}</p>
              <div>
                {group.items.map((item) => {
                  const Icon =
                    icons[item.icon as keyof typeof icons] ?? AppWindow;
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  return (
                    <RailTooltip key={item.href} label={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        aria-label={item.label}
                        className="sidebar-link"
                        onClick={() => mobileDialog.current?.close()}
                      >
                        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                        <span className="sidebar-link-label">{item.label}</span>
                        {active && (
                          <span
                            className="active-indicator"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </RailTooltip>
                  );
                })}
                {group.label === "CONNECT" && github && (
                  <RailTooltip label="GitHub">
                    <a
                      href={github}
                      className="sidebar-link"
                      aria-label="GitHub profile"
                    >
                      <Code2 size={18} aria-hidden="true" />
                      <span className="sidebar-link-label">GitHub</span>
                    </a>
                  </RailTooltip>
                )}
              </div>
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-theme">
            <span className="sidebar-group-label">APPEARANCE</span>
            <ThemePicker />
          </div>
          <button
            className="sidebar-search"
            onClick={openSearch}
            aria-label="Search workspace"
          >
            <Command size={16} aria-hidden="true" />
            <span className="sidebar-copy">Search workspace</span>
            <kbd className="sidebar-copy">⌘ K</kbd>
          </button>
          <div className="sidebar-version">
            <span className="version-mark" aria-hidden="true" />
            <span className="sidebar-copy">EVANDHER OS</span>
            <span>v{version}</span>
          </div>
        </div>
      </>
    );
  }
  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">{sidebar(false)}</aside>
      <dialog
        ref={mobileDialog}
        className="sidebar-dialog"
        aria-label="Workspace navigation"
        onKeyDown={containDialogFocus}
        onClose={() => {
          mobileTrigger.current?.focus();
          if (pendingSearch.current) {
            pendingSearch.current = false;
            window.dispatchEvent(new Event("open-command-palette"));
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget)
            mobileDialog.current?.close();
        }}
      >
        <div className="mobile-sidebar-body">{sidebar(true)}</div>
      </dialog>
      <div className="workspace-area">
        <header className="workspace-topbar site-header">
          <div className="workspace-context">
            <button
              className="icon-button desktop-sidebar-toggle"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={toggleSidebar}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen size={18} />
              ) : (
                <PanelLeftClose size={18} />
              )}
            </button>
            <button
              ref={mobileTrigger}
              className="icon-button mobile-sidebar-toggle"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              onClick={() => mobileDialog.current?.showModal()}
            >
              <Menu size={20} />
            </button>
            <nav
              className="workspace-breadcrumb"
              aria-label="Workspace breadcrumb"
            >
              <Link href="/" className="breadcrumb-workspace">
                Workspace
              </Link>
              {crumbs.map((crumb, index) => (
                <span key={crumb.href}>
                  <ChevronRight size={13} aria-hidden="true" />
                  {index === crumbs.length - 1 ? (
                    <span aria-current="page">{crumb.label}</span>
                  ) : (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  )}
                </span>
              ))}
            </nav>
          </div>
          <div className="workspace-toolbar">
            <span className="workspace-static-label">
              <span />
              Static workspace
            </span>
            <PanamaClock timezone={timezone} />
            <CommandPalette commands={commands} />
          </div>
        </header>
        <main
          id="main-content"
          className="main-container workspace-main"
          tabIndex={-1}
        >
          {children}
        </main>
        <footer className="workspace-statusbar">
          <div>
            <span className="status-glyph" aria-hidden="true">
              <Circle size={7} fill="currentColor" />
            </span>
            <span>Personal engineering workspace</span>
            <span className="status-separator">/</span>
            <span className="status-detail">Static content</span>
          </div>
          <div>
            <span>
              <MapPin size={12} aria-hidden="true" />
              {location}
            </span>
            <span className="status-detail">v{version}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
