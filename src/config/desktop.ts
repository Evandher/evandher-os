import { navigationGroups } from "./site";
import type { DesktopApp, AppId } from "@/types/desktop";
export const desktopApps: DesktopApp[] = [
  {
    id: "welcome",
    label: "Welcome",
    href: "/",
    icon: "welcome",
    description: "Meet the engineer behind this desktop.",
    group: "Workspace",
  },
  ...navigationGroups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      id: item.href.slice(1) as AppId,
      group: group.label,
      description: (
        {
          overview: "A snapshot of my engineering work.",
          about: "Background, education and approach.",
          experience: "Professional experience and responsibilities.",
          projects: "Explore my personal software projects.",
          services: "Web development, APIs, automation and infrastructure.",
          stack: "Languages, platforms and engineering tools.",
          lab: "Experiments and things I am learning.",
          architecture: "How this personal OS is built.",
          contact: "Find available contact channels.",
          resume: "Read my professional résumé.",
          terminal: "Explore the portfolio with commands.",
          settings: "Appearance and desktop preferences.",
        } as Record<string, string>
      )[item.href.slice(1)],
    })),
  ),
];
