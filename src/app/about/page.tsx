import { Localized } from "@/components/interactive/language";
import { profile, getContactLinks } from "@/config/site";
import { education } from "@/data/profile";
import { PageHeading, ButtonLink } from "@/components/ui";
import {
  Capabilities,
  Technologies,
  ContactCTA,
} from "@/components/sections/shared";
import { ArchitectureVisual } from "@/components/sections/architecture-visual";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "About",
  "Meet Evandher Abad, a software engineer based in Panama working across enterprise software and infrastructure.",
  "/about",
);
export default function About() {
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="ABOUT / THE PERSON BEHIND THE SYSTEM"
          title="An engineer. Always a student."
        >
          I’m {profile.name}, a {profile.role.toLowerCase()} based in{" "}
          {profile.location}. I care about understanding how things work — and
          making them work better.
        </PageHeading>
        <section className="about-grid">
          <div className="prose">
            <h2>From the problem to the system.</h2>
            <p>{profile.summary}</p>
            <p>{profile.experienceSummary}</p>
            <p>
              My work connects the application people use with the business
              processes, data and infrastructure behind it. Maintaining
              enterprise systems has made reliability and clarity central to the
              way I approach software.
            </p>
            <p>
              Outside professional work, I explore Linux environments, Raspberry
              Pi infrastructure, embedded systems and developer tooling. The lab
              is a place to document that process, including the questions still
              open.
            </p>
            <ButtonLink href="/resume" secondary>
              View résumé
            </ButtonLink>
          </div>
          <div>
            <ArchitectureVisual />
            <dl className="about-facts">
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>{education.institution}</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>
                  {education.degree} · {education.status}
                </dd>
              </div>
            </dl>
            {getContactLinks().map((link) => (
              <a className="text-link" href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </div>
        </section>
        <Capabilities />
        <Technologies />
        <ContactCTA />
      </>
    </Localized>
  );
}
