import {
  AppWindow,
  UserRound,
  BriefcaseBusiness,
  Layers3,
  FlaskConical,
  Network,
  Mail,
  FileUser,
  SquareTerminal,
  Settings2,
  LayoutDashboard,
  Orbit,
  Wrench,
} from "lucide-react";
const icons = {
  welcome: Orbit,
  overview: LayoutDashboard,
  about: UserRound,
  experience: BriefcaseBusiness,
  projects: AppWindow,
  services: Wrench,
  stack: Layers3,
  lab: FlaskConical,
  architecture: Network,
  contact: Mail,
  resume: FileUser,
  terminal: SquareTerminal,
  settings: Settings2,
};
export function AppIcon({ icon, size = 24 }: { icon: string; size?: number }) {
  const Icon = icons[icon as keyof typeof icons] ?? AppWindow;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
