"use client";
import { Localized } from "@/components/interactive/language";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronRight, RotateCw } from "lucide-react";
import type { AppId, DesktopApp } from "@/types/desktop";
export function ApplicationFrame({
  app,
  path,
  labels,
  serverContent,
  setFrame,
  onReady,
}: {
  app: DesktopApp;
  path: string;
  labels: Record<string, string>;
  serverContent?: ReactNode;
  setFrame: (id: AppId, element: HTMLIFrameElement | null) => void;
  onReady: (path: string) => void;
}) {
  const [loadedPath, setLoadedPath] = useState("");
  const [reload, setReload] = useState(0);
  const frame = useRef<HTMLIFrameElement | null>(null);
  const readyCallback = useRef(onReady);
  useEffect(() => {
    readyCallback.current = onReady;
  }, [onReady]);
  useEffect(() => {
    // A static document can finish loading before React attaches onLoad.
    const element = frame.current;
    if (
      element?.contentDocument?.readyState === "complete" &&
      element.contentWindow?.location.pathname === `/apps${path}`
    ) {
      setLoadedPath(path);
      readyCallback.current(path);
    }
  }, [path, reload]);
  const ready = loadedPath === path;
  const segments = path.split("/").filter(Boolean);
  return (
    <Localized>
      <div className="application-frame">
        <div className="application-location">
          <span className="application-path">
            <span>{app.label}</span>
            {segments.length > 1 && (
              <>
                <ChevronRight size={12} aria-hidden="true" />
                <span>{labels[path] ?? segments.at(-1)}</span>
              </>
            )}
          </span>
          <button
            className="icon-button"
            aria-label={`Reload ${app.label}`}
            title="Reload application"
            onClick={() => {
              setLoadedPath("");
              setReload((value) => value + 1);
            }}
          >
            <RotateCw size={13} />
          </button>
          <a
            href={path}
            target="_blank"
            rel="noopener noreferrer"
            className="application-direct-link"
          >
            Direct link
          </a>
        </div>
        <div className="application-frame-body">
          {!ready && (
            <div className="application-first-paint workspace-main">
              {serverContent ?? (
                <div className="application-loading">
                  <span className="application-loader" />
                  <p>Opening {app.label}…</p>
                </div>
              )}
            </div>
          )}
          <iframe
            key={reload}
            ref={(element) => {
              frame.current = element;
              setFrame(app.id, element);
            }}
            title={`${app.label} app content`}
            src={`/apps${path}`}
            className={ready ? "is-ready" : ""}
            onLoad={() => {
              setLoadedPath(path);
              onReady(path);
            }}
            loading="eager"
          />
        </div>
      </div>
    </Localized>
  );
}
