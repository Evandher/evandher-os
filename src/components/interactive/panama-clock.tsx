"use client";
import { Localized } from "@/components/interactive/language";

import { useSyncExternalStore } from "react";
import { Clock3 } from "lucide-react";
const subscribe = (callback: () => void) => {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
};
const snapshot = () => Math.floor(Date.now() / 1000);
export function PanamaClock({ timezone }: { timezone: string }) {
  const seconds = useSyncExternalStore(subscribe, snapshot, () => 0);
  const value = seconds
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(seconds * 1000)
    : "--:--:--";
  return (
    <Localized>
      <div
        className="panama-clock"
        title="Local time in Panama (America/Panama)"
      >
        <Clock3 size={13} aria-hidden="true" />
        <span>PTY</span>
        <time
          dateTime={
            seconds ? new Date(seconds * 1000).toISOString() : undefined
          }
          aria-label={`Panama local time: ${value}`}
        >
          {value}
        </time>
        <span className="clock-zone">UTC−5</span>
      </div>
    </Localized>
  );
}
