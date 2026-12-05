"use client";
import { Localized } from "@/components/interactive/language";
import { useLanguage } from "@/components/interactive/language";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Search, CornerDownLeft, X } from "lucide-react";
import type { CommandItem } from "@/types/navigation";
import { containDialogFocus } from "@/lib/dialog-focus";
import { applyTheme, type Theme } from "./theme";

export function CommandPalette({
  commands,
  onNavigate,
}: {
  commands: CommandItem[];
  onNavigate?: (path: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const { t } = useLanguage();
  const results = commands.filter((item) =>
    `${item.label} ${item.group} ${t(item.label)} ${t(item.group)}`
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  function open() {
    if (dialog.current?.open) {
      dialog.current.close();
      return;
    }
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setQuery("");
    setSelected(0);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", handler);
    window.addEventListener("open-command-palette", open);
    return () => {
      document.removeEventListener("keydown", handler);
      window.removeEventListener("open-command-palette", open);
    };
  }, []);
  useEffect(() => {
    document
      .getElementById(`command-${selected}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [selected]);
  function execute(href: string) {
    dialog.current?.close();
    if (href.startsWith("theme:")) applyTheme(href.slice(6) as Theme);
    else if (href.startsWith("/")) {
      if (onNavigate) onNavigate(href);
      else router.push(href);
    } else window.location.assign(href);
  }
  return (
    <Localized>
      <>
        <button
          className="command-trigger"
          type="button"
          onClick={open}
          aria-label="Open command palette"
          title="Search and navigate (Ctrl+K / Cmd+K)"
        >
          <Command size={16} aria-hidden="true" />
          <span className="command-label">Search</span>
          <kbd>⌘ K</kbd>
        </button>
        <dialog
          ref={dialog}
          className="command-dialog"
          aria-labelledby="command-title"
          onClose={() => previousFocus.current?.focus()}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
          onKeyDown={(event) => {
            containDialogFocus(event);
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setSelected((index) =>
                results.length ? (index + 1) % results.length : 0,
              );
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setSelected((index) =>
                results.length
                  ? (index - 1 + results.length) % results.length
                  : 0,
              );
            }
            if (
              event.key === "Enter" &&
              event.target === input.current &&
              results[selected]
            ) {
              event.preventDefault();
              execute(results[selected].href);
            }
          }}
        >
          <h2 id="command-title" className="sr-only">
            Command palette
          </h2>
          <div className="command-input">
            <Search size={20} aria-hidden="true" />
            <input
              ref={input}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(0);
              }}
              role="combobox"
              aria-expanded="true"
              aria-controls="command-results"
              aria-autocomplete="list"
              aria-activedescendant={
                results[selected] ? `command-${selected}` : undefined
              }
              aria-label="Search pages, projects and commands"
              placeholder="Where would you like to go?"
            />
            <button
              className="icon-button"
              aria-label="Close command palette"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <div
            id="command-results"
            className="command-results"
            role="listbox"
            aria-label="Commands"
          >
            {results.map((item, index) => (
              <button
                id={`command-${index}`}
                key={item.href}
                role="option"
                aria-selected={index === selected}
                tabIndex={-1}
                onPointerMove={() => setSelected(index)}
                onClick={() => execute(item.href)}
                className="command-result"
              >
                <span>{item.label}</span>
                <span className="mono">{item.group}</span>
              </button>
            ))}
          </div>
          {results.length === 0 && (
            <p className="command-empty" role="status">
              No matching commands. Try a project name or “theme”.
            </p>
          )}
          <div className="command-help">
            <span>↑ ↓ navigate</span>
            <span>
              <CornerDownLeft size={12} aria-hidden="true" /> select
            </span>
            <span>esc close</span>
          </div>
        </dialog>
      </>
    </Localized>
  );
}
