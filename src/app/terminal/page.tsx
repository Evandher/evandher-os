import { Localized } from "@/components/interactive/language";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Terminal",
  "Explore Evandher OS with portfolio commands.",
  "/terminal",
);
export default function Terminal() {
  return (
    <Localized>
      <h1>Portfolio terminal</h1>
    </Localized>
  );
}
