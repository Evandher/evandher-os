import { Localized } from "@/components/interactive/language";
import { OverviewDashboard } from "@/components/sections/overview-dashboard";
import { profile } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Overview",
  profile.description,
  "/overview",
);
export default function Overview() {
  return (
    <Localized>
      <OverviewDashboard />
    </Localized>
  );
}
