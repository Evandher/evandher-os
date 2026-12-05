"use client";
import { Localized } from "@/components/interactive/language";
import { LanguagePicker } from "@/components/interactive/language";

import { ThemePicker } from "@/components/interactive/theme";
export function DesktopSettings({
  version,
  onReset,
  onShowDesktop,
}: {
  version: string;
  onReset: () => void;
  onShowDesktop: () => void;
}) {
  return (
    <Localized>
      <section className="os-settings">
        <h2>Make it your workspace.</h2>
        <p>Preferences stay in this browser. No account is needed.</p>
        <div className="settings-row">
          <div>
            <h3>Language</h3>
            <p>Choose the language for the desktop and all applications.</p>
          </div>
          <LanguagePicker />
        </div>
        <div className="settings-row">
          <div>
            <h3>Appearance</h3>
            <p>Choose dark, light or follow your system.</p>
          </div>
          <ThemePicker />
        </div>
        <div className="settings-row">
          <div>
            <h3>Desktop</h3>
            <p>Minimize every window without closing your apps.</p>
          </div>
          <button className="button button-secondary" onClick={onShowDesktop}>
            Show desktop
          </button>
        </div>
        <div className="settings-row">
          <div>
            <h3>Window layout</h3>
            <p>Clear saved positions and close all open apps.</p>
          </div>
          <button className="button button-secondary" onClick={onReset}>
            Reset desktop
          </button>
        </div>
        <div className="settings-keyboard">
          <h3>Keyboard controls</h3>
          <p>
            Ctrl/Cmd + K opens commands. Focus a window’s move or resize handle
            and use arrow keys. Escape closes menus.
          </p>
        </div>
        <div className="settings-version">
          <span>EVANDHER OS</span>
          <span>v{version}</span>
          <span>Browser-based personal desktop</span>
        </div>
      </section>
    </Localized>
  );
}
