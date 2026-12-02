import { PageHeading } from "@/components/ui";
import { Technologies } from "@/components/sections/shared";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Technology Stack",
  "A categorized view of technical knowledge, professional context and current learning.",
  "/stack",
);
export default function StackPage() {
  return (
    <>
      <PageHeading
        eyebrow="ENGINEERING / TECHNOLOGY STACK"
        title="The tools behind the thinking."
      >
        A connected ecosystem of languages, platforms and infrastructure. Tools
        chosen for the problem, with learning kept visible.
      </PageHeading>
      <Technologies />
    </>
  );
}
