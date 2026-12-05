"use client";
import { Localized } from "@/components/interactive/language";

import { useRef, useState, useEffect, type FormEvent } from "react";
import type { TerminalProfile } from "@/types/desktop";
import { runTerminal } from "@/lib/terminal";
export function DesktopTerminal({
  profile,
  onNavigate,
}: {
  profile: TerminalProfile;
  onNavigate: (path: string) => void;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ command: string; output: string }[]>(
    [],
  );
  const [cursor, setCursor] = useState(-1);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [history]);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!input.trim()) return;
    const result = runTerminal(input, profile);
    setHistory((entries) =>
      result.clear
        ? []
        : [...entries.slice(-49), { command: input, output: result.output }],
    );
    setInput("");
    setCursor(-1);
    if (result.route) onNavigate(result.route);
  }
  return (
    <Localized>
      <section className="os-terminal" aria-label="Portfolio terminal">
        <div className="terminal-intro">
          <p>Evandher OS / portfolio terminal</p>
          <span>
            Type <strong>help</strong> to explore. This is a guided interface,
            not a system shell.
          </span>
        </div>
        <div
          className="terminal-history"
          role="log"
          aria-label="Terminal output"
          aria-live="polite"
        >
          {history.map((entry, index) => (
            <div className="terminal-entry" key={index}>
              <p>
                <span>evandher ~ $</span>{" "}
                <span translate="no">{entry.command}</span>
              </p>
              <pre>{entry.output}</pre>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="terminal-form">
          <label htmlFor="terminal-command">
            <span aria-hidden="true">evandher ~ $</span>
            <span className="sr-only">Terminal command</span>
          </label>
          <input
            id="terminal-command"
            aria-label="Terminal command"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="help"
            onKeyDown={(event) => {
              if (event.key === "ArrowUp" && history.length) {
                event.preventDefault();
                const next = Math.min(cursor + 1, history.length - 1);
                setCursor(next);
                setInput(history[history.length - 1 - next].command);
              }
              if (event.key === "ArrowDown") {
                event.preventDefault();
                const next = Math.max(-1, cursor - 1);
                setCursor(next);
                setInput(
                  next < 0 ? "" : history[history.length - 1 - next].command,
                );
              }
            }}
          />
          <button type="submit">Run</button>
        </form>
        <div ref={end} />
      </section>
    </Localized>
  );
}
