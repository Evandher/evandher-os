export type AppId =
  | "welcome"
  | "overview"
  | "about"
  | "experience"
  | "projects"
  | "services"
  | "stack"
  | "lab"
  | "architecture"
  | "contact"
  | "resume"
  | "terminal"
  | "settings"
  | "not-found";
export type DesktopApp = {
  id: AppId;
  label: string;
  href: string;
  icon: string;
  description: string;
  group: string;
};
export type WindowRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};
export type WindowMode = "normal" | "maximized" | "left" | "right";
export type AppWindow = {
  id: AppId;
  path: string;
  rect: WindowRect;
  mode: WindowMode;
  minimized: boolean;
};
export type DesktopState = {
  windows: AppWindow[];
  activeId: AppId | null;
  hydrated: boolean;
};
export type DesktopSize = { width: number; height: number };
export type TerminalProfile = {
  name: string;
  role: string;
  location: string;
  summary: string;
  skills: string[];
  experience: string;
  contact: { label: string; href: string }[];
};
