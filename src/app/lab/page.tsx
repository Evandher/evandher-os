import { Localized } from "@/components/interactive/language";
import { FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/ui";
import { LabCards, ContactCTA } from "@/components/sections/shared";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Engineering lab",
  "Personal experiments with Linux, Raspberry Pi, embedded systems and AI developer tools.",
  "/lab",
);
export default function Lab() {
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="LAB / EXPLORATION IN PROGRESS"
          title="Curiosity has its own workspace."
        >
          An engineering notebook for systems, hardware and software
          experiments. A place for learning in public, with room for unfinished
          questions.
        </PageHeading>
        <div className="lab-notice">
          <FlaskConical size={20} aria-hidden="true" />
          <p>
            These are personal explorations. They are separate from professional
            work, and their notes will evolve as experiments are documented.
          </p>
        </div>
        <LabCards />
        <ContactCTA />
      </>
    </Localized>
  );
}
