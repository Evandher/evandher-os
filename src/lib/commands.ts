import "server-only";
import { navigation, getContactLinks } from "@/config/site";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import type { CommandItem } from "@/types/navigation";

export function getCommands(): CommandItem[] {
  return [
    { label: "Welcome", href: "/", group: "Navigate" },
    ...navigation.map((item) => ({ ...item, group: "Navigate" })),
    ...projects.map((item) => ({
      label: item.name,
      href: `/projects/${item.slug}`,
      group: "Projects",
    })),
    ...experiments.map((item) => ({
      label: item.name,
      href: `/lab/${item.slug}`,
      group: "Lab",
    })),
    ...getContactLinks().map((item) => ({ ...item, group: "Contact" })),
    ...["dark", "light", "system"].map((theme) => ({
      label: `${theme[0].toUpperCase()}${theme.slice(1)} theme`,
      href: `theme:${theme}`,
      group: "Appearance",
    })),
  ];
}
