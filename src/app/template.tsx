import type { ReactNode } from "react";
import { Reveal } from "@/components/interactive/reveal";
export default function Template({ children }: { children: ReactNode }) {
  return <Reveal>{children}</Reveal>;
}
