import { Localized } from "@/components/interactive/language";
import { profile, getContactLinks } from "@/config/site";
import { experience, education, technologyGroups } from "@/data/profile";
import { projects } from "@/data/projects";
import { PrintButton } from "@/components/interactive/print-button";
import { ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Résumé",
  `${profile.name} — ${profile.role}. Professional experience, education, technical knowledge and selected projects.`,
  "/resume",
);
export default function Resume() {
  return (
    <Localized>
      <div className="resume-page">
        <div className="resume-toolbar">
          <span className="eyebrow">RÉSUMÉ / PRINT-READY</span>
          <PrintButton />
          {profile.resumePdf && (
            <ButtonLink href={profile.resumePdf} secondary>
              Download PDF
            </ButtonLink>
          )}
        </div>
        <article className="resume-paper">
          <header className="resume-header">
            <h1>{profile.name}</h1>
            <p className="resume-role">{profile.role}</p>
            <p>{profile.location}</p>
            <div className="resume-contact">
              {getContactLinks().map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label === "Email"
                    ? link.href.replace("mailto:", "")
                    : link.href}
                </a>
              ))}
            </div>
          </header>
          <section>
            <h2>Professional profile</h2>
            <p>{profile.summary}</p>
            <p>{profile.experienceSummary}</p>
          </section>
          <section>
            <h2>Professional experience</h2>
            <h3>{experience.company}</h3>
            <p className="resume-subtitle">
              {experience.role} · Dates not published
            </p>
            <p>{experience.description}</p>
            <ul>
              {experience.areas.map((area) => (
                <li key={area.title}>
                  <strong>{area.title}:</strong> {area.text}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Selected personal projects</h2>
            {projects.map((project) => (
              <div className="resume-project" key={project.slug}>
                <h3>
                  {project.name} <span>— {project.subtitle}</span>
                </h3>
                <p>{project.description}</p>
                <p className="resume-tech">
                  {project.technologies.join(" · ")}
                </p>
              </div>
            ))}
          </section>
          <section>
            <h2>Technical knowledge</h2>
            <p className="resume-tech">
              The categories below represent technical knowledge, not equal
              professional proficiency in every tool.
            </p>
            {technologyGroups.map((group) => (
              <p key={group.name}>
                <strong>{group.name}:</strong> {group.items.join(", ")}
              </p>
            ))}
          </section>
          <section>
            <h2>Education & professional development</h2>
            <h3>{education.institution}</h3>
            <p>
              {education.degree} — {education.status}
            </p>
            <p>
              {education.development} — {education.developmentStatus}
            </p>
          </section>
        </article>
      </div>
    </Localized>
  );
}
