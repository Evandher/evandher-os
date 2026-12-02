import { DesktopWelcome } from "@/components/desktop/welcome";
import { profile } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Desktop", profile.description, "/");
export default function Home() {
  return <DesktopWelcome />;
}
