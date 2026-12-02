import { OverviewDashboard } from "@/components/sections/overview-dashboard";
import { profile } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Overview", profile.description, "/");
export default function Home() {
  return <OverviewDashboard />;
}
