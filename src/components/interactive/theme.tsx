"use client";
import { Localized } from "@/components/interactive/language";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

export type Theme = "dark" | "light" | "system";
export function applyTheme(theme: Theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* Storage may be disabled by the browser. */
  }
  const resolved =
    theme === "system"
      ? matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  window.dispatchEvent(new Event("theme-change"));
}
function subscribe(callback: () => void) {
  const sync = () => {
    let value: string | null = null;
    try {
      value = localStorage.getItem("theme");
    } catch {
      /* Keep the dark default. */
    }
    const theme = value === "light" || value === "system" ? value : "dark";
    const resolved =
      theme === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
    callback();
  };
  const media = matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("theme-change", callback);
  window.addEventListener("storage", sync);
  media.addEventListener("change", sync);
  return () => {
    window.removeEventListener("theme-change", callback);
    window.removeEventListener("storage", sync);
    media.removeEventListener("change", sync);
  };
}
function snapshot(): Theme {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "system" ? value : "dark";
  } catch {
    return "dark";
  }
}
export function ThemePicker() {
  const theme = useSyncExternalStore(
    subscribe,
    snapshot,
    () => "dark" as const,
  );
  return (
    <Localized>
      <fieldset className="theme-picker">
        <legend className="sr-only">Color theme</legend>
        {(
          [
            { value: "dark", Icon: Moon },
            { value: "light", Icon: Sun },
            { value: "system", Icon: Monitor },
          ] as const
        ).map(({ value, Icon }) => (
          <button
            key={value}
            type="button"
            aria-label={`${value[0].toUpperCase()}${value.slice(1)} theme`}
            aria-pressed={theme === value}
            onClick={() => applyTheme(value)}
            title={`${value[0].toUpperCase()}${value.slice(1)} theme`}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        ))}
      </fieldset>
    </Localized>
  );
}

export function ThemeObserver() {
  useSyncExternalStore(subscribe, snapshot, () => "dark" as const);
  return null;
}
