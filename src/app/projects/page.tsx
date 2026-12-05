import { Localized } from "@/components/interactive/language";
import { PageHeading, SectionHeading } from "@/components/ui";
import { ProjectExplorer } from "@/components/interactive/project-explorer";
import { futureProjects, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Selected work",
  "Personal software projects across business operations, financial systems, web experiences and infrastructure.",
  "/projects",
);
export default function Projects() {
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="WORK / SELECTED PROJECTS"
          title="Built around real problems."
        >
          Business logic, data and thoughtful interfaces. A closer look at the
          projects and the engineering decisions behind them.
        </PageHeading>
        <ProjectExplorer projects={projects} />
        <section className="section">
          <SectionHeading
            eyebrow="ON THE HORIZON"
            title="Ideas for the next iteration."
          >
            Future projects, not completed products. Scope and implementation
            are still to be defined.
          </SectionHeading>
          <div className="future-grid">
            {futureProjects.map((item) => (
              <article key={item.name}>
                <span className="mono muted">PLANNED</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </>
    </Localized>
  );
}
