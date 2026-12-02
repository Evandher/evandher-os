export type NavigationItem = { label: string; href: string; icon?: string };
export type NavigationGroup = {
  label: string;
  items: readonly NavigationItem[];
};
export type CommandItem = NavigationItem & { group: string };
