import { PageHeading } from "@/components/ui";
import { ExperienceTimeline, ContactCTA } from "@/components/sections/shared";
import { profile } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Experience",
  "Enterprise application development, ERP modernization, cloud migrations and professional development.",
  "/experience",
);
export default function Experience() {
  return (
    <>
      <PageHeading
        eyebrow="EXPERIENCE / ENGINEERING IN PRACTICE"
        title="Where software meets business."
      >
        {profile.experienceSummary}
      </PageHeading>
      <ExperienceTimeline />
      <ContactCTA />
    </>
  );
}
