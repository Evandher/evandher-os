import { describe, it, expect } from "vitest";
import { desktopApps } from "@/config/desktop";
import {
  clampRect,
  desktopReducer,
  displayRect,
  initialWindow,
  restoreDesktop,
} from "@/lib/desktop-state";
import { runTerminal } from "@/lib/terminal";
import type { DesktopState, TerminalProfile } from "@/types/desktop";
const profile: TerminalProfile = {
  name: "Evandher",
  role: "Engineer",
  location: "Panama",
  summary: "Software",
  skills: ["TypeScript"],
  experience: "Enterprise software",
  contact: [],
};
describe("window lifecycle", () => {
  it("maintains one instance per app, preserving geometry and selecting the next visible window", () => {
    let state: DesktopState = {
      windows: [initialWindow("welcome", "/")],
      activeId: "welcome",
      hydrated: true,
    };
    state = desktopReducer(state, {
      type: "open",
      id: "projects",
      path: "/projects",
    });
    state = desktopReducer(state, {
      type: "rect",
      id: "projects",
      rect: { x: 100, y: 20, width: 600, height: 400 },
    });
    state = desktopReducer(state, { type: "minimize", id: "projects" });
    expect(state.activeId).toBe("welcome");
    state = desktopReducer(state, {
      type: "open",
      id: "projects",
      path: "/projects/amirra",
    });
    expect(state.windows).toHaveLength(2);
    expect(state.windows.at(-1)).toMatchObject({
      path: "/projects/amirra",
      minimized: false,
      rect: { x: 100, width: 600 },
    });
    state = desktopReducer(state, { type: "close", id: "projects" });
    expect(state.activeId).toBe("welcome");
    expect(desktopReducer(state, { type: "reset" }).windows).toEqual([]);
  });
  it("keeps geometry reachable after viewport changes", () => {
    expect(
      clampRect(
        { x: -99, y: 900, width: 2000, height: 2000 },
        { width: 800, height: 600 },
      ),
    ).toEqual({ x: 8, y: 8, width: 784, height: 584 });
    expect(
      displayRect(initialWindow("projects", "/projects"), {
        width: 390,
        height: 650,
      }),
    ).toEqual({ x: 0, y: 0, width: 390, height: 650 });
  });
  it("rejects corrupt and forged stored routes and repairs the active selection", () => {
    expect(restoreDesktop("{", desktopApps, ["/"])).toBeNull();
    const item = initialWindow("projects", "/projects");
    const result = restoreDesktop(
      JSON.stringify({
        windows: [
          item,
          item,
          { ...item, id: "about", path: "https://evil.example" },
          { ...item, id: "lab", path: "/projects" },
        ],
        activeId: "unknown",
      }),
      desktopApps,
      ["/", "/projects"],
    );
    expect(result?.windows).toHaveLength(1);
    expect(result?.activeId).toBe("projects");
  });
});
describe("guided terminal", () => {
  it("opens only known portfolio routes and reports honest contact availability", () => {
    expect(runTerminal(" PROJECTS ", profile).route).toBe("/projects");
    expect(runTerminal("proyectos", profile).route).toBe("/projects");
    expect(runTerminal("servicios", profile).route).toBe("/services");
    expect(runTerminal("limpiar", profile).clear).toBe(true);
    expect(runTerminal("contact", profile).output).toContain(
      "not been published",
    );
    expect(runTerminal("clear", profile).clear).toBe(true);
  });
  it("treats shell commands, code and prototype keys as inert text", () => {
    for (const input of [
      "rm -rf /",
      "<script>alert(1)</script>",
      "projects; whoami",
      "__proto__",
      "constructor",
      "toString",
    ]) {
      expect(runTerminal(input, profile).route).toBeUndefined();
      expect(runTerminal(input, profile).output).toContain("Command not found");
    }
  });
});
