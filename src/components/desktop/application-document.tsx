"use client";
import { Localized } from "@/components/interactive/language";

import { useEffect, type ReactNode } from "react";
import { ThemeObserver } from "@/components/interactive/theme";
export function ApplicationDocument({
  children,
  paths,
}: {
  children: ReactNode;
  paths: string[];
}) {
  useEffect(() => {
    if (window.parent === window) return;
    const send = (action: string, path?: string) =>
      window.parent.postMessage(
        { type: "evandher-app", action, path },
        window.location.origin,
      );
    const focus = () => send("focus");
    const click = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!anchor || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin === window.location.origin &&
        paths.includes(url.pathname) &&
        !anchor.getAttribute("href")?.startsWith("#")
      ) {
        event.preventDefault();
        send("navigate", url.pathname);
      } else if (
        url.protocol === "https:" &&
        url.origin !== window.location.origin
      ) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
    };
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        send("commands");
      }
    };
    document.addEventListener("click", click);
    document.addEventListener("pointerdown", focus);
    document.addEventListener("keydown", key);
    window.addEventListener("focus", focus);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("pointerdown", focus);
      document.removeEventListener("keydown", key);
      window.removeEventListener("focus", focus);
    };
  }, [paths]);
  return (
    <Localized>
      <>
        <ThemeObserver />
        <main
          id="main-content"
          className="main-container workspace-main app-document"
          tabIndex={-1}
        >
          {children}
        </main>
      </>
    </Localized>
  );
}
