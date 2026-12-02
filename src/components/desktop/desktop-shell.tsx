"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { DesktopApp, TerminalProfile } from "@/types/desktop";
import type { CommandItem } from "@/types/navigation";
import { ApplicationDocument } from "./application-document";
const DesktopEnvironment = dynamic(() =>
  import("./desktop-environment").then((module) => module.DesktopEnvironment),
);
export type DesktopProps = {
  children: ReactNode;
  welcome: ReactNode;
  apps: DesktopApp[];
  commands: CommandItem[];
  labels: Record<string, string>;
  version: string;
  timezone: string;
  profile: TerminalProfile;
};
export function DesktopShell(props: DesktopProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/apps/"))
    return (
      <ApplicationDocument paths={Object.keys(props.labels)}>
        {props.children}
      </ApplicationDocument>
    );
  return <DesktopEnvironment {...props} />;
}
