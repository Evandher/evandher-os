import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import {
  AppWindow,
  UserRound,
  Braces,
  Layers3,
  Network,
  Code2,
  Server,
  Database,
  Workflow,
  FileUser,
  Mail,
  BriefcaseBusiness,
  FlaskConical,
  BookOpen,
  GraduationCap,
  MapPin,
  FolderOpen,
  ExternalLink,
} from "lucide-react";
import { profile, getContactLinks } from "@/config/site";
import { capabilities, experience, education } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import { ButtonLink } from "@/components/ui";
import { ProjectVisual } from "@/components/projects/project-visual";

const capabilityIcons = {
  code: Code2,
  layers: Layers3,
  workflow: Workflow,
  server: Server,
  database: Database,
};
export const highlightedTechnologies = [
  "C#",
  ".NET",
  "Java",
  "SQL Server",
  "Python",
  "GeneXus",
  "JavaScript",
  "TypeScript",
  "Azure",
  "Linux",
];
export function ModuleHeading({
  icon: Icon,
  title,
  detail,
  href,
  linkLabel,
}: {
  icon: typeof AppWindow;
  title: string;
  detail?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Localized>
      <div className="module-heading">
        <div>
          <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
          <h2>{title}</h2>
          {detail && <span className="module-detail">{detail}</span>}
        </div>
        {href && (
          <Link href={href} className="module-link">
            {linkLabel ?? "Open"}
          </Link>
        )}
      </div>
    </Localized>
  );
}
export function OverviewDashboard() {
  const featured = projects[0];
  return (
    <Localized>
      <>
        <header className="dashboard-heading">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <p className="workspace-page-title">
              A workspace for ideas that work.
            </p>
            <p>Software, systems and the thinking behind them.</p>
          </div>
          <div className="workspace-inventory">
            <FolderOpen size={15} aria-hidden="true" />
            <span>{projects.length} projects</span>
            <span className="inventory-divider" />
            <span>{experiments.length} notebooks</span>
          </div>
        </header>
        <div className="overview-grid">
          <section className="workspace-module identity-module">
            <div className="identity-heading">
              <span className="identity-avatar">
                EA<span>_</span>
              </span>
              <div>
                <p>{profile.name}</p>
                <span>{profile.role}</span>
              </div>
              <span className="identity-location">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
            <div className="identity-body">
              <p className="module-kicker">ENGINEER’S WORKSPACE</p>
              <h1>
                I engineer software
                <br />
                for the <span>real world.</span>
              </h1>
              <p>{profile.description}</p>
              <div className="identity-actions">
                <ButtonLink href="/projects">Explore my work</ButtonLink>
                <ButtonLink href="/resume" secondary>
                  View résumé
                </ButtonLink>
                <Link href="/contact" className="text-link">
                  Get in touch
                </Link>
              </div>
              {profile.availability.enabled && (
                <p className="availability">
                  <span />
                  {profile.availability.label}
                </p>
              )}
            </div>
            <div className="identity-footnote">
              <Braces size={15} aria-hidden="true" />
              <span>Understand the problem. Build the right system.</span>
              <span className="identity-signature" aria-hidden="true">
                EA / OS
              </span>
            </div>
            <svg
              className="identity-grid-art"
              viewBox="0 0 220 240"
              aria-hidden="true"
            >
              <g fill="none" stroke="currentColor">
                <rect x="45" y="35" width="130" height="130" rx="22" />
                <rect x="60" y="50" width="100" height="100" rx="16" />
                <path d="M110 0v35m0 130v75M0 100h45m130 0h45M0 195h220M20 0v240M200 0v240" />
                <circle cx="110" cy="100" r="25" />
                <path d="m100 90-10 10 10 10m20-20 10 10-10 10" />
              </g>
            </svg>
          </section>
          <section className="workspace-module system-profile">
            <ModuleHeading
              icon={UserRound}
              title="System profile"
              detail="PROFILE"
            />
            <dl>
              {[
                ["Role", profile.role],
                ["Focus", profile.focus],
                ["Location", profile.location],
                ["Education", `${education.field} · ${education.status}`],
                ["Experience", profile.experienceLabel],
                ["Current learning", profile.currentLearning],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="profile-link">
              Meet the engineer
            </Link>
          </section>
          <section className="workspace-module capability-module">
            <ModuleHeading
              icon={Braces}
              title="Engineering capabilities"
              detail="HOW I BUILD"
            />
            <div className="dashboard-capabilities">
              {capabilities.map((item) => {
                const Icon = capabilityIcons[item.icon];
                return (
                  <article key={item.title}>
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section className="workspace-module quick-actions-module">
            <ModuleHeading icon={Network} title="Quick actions" />
            <div className="quick-actions">
              {[
                {
                  label: "View projects",
                  href: "/projects",
                  detail: `${projects.length} personal applications`,
                  Icon: AppWindow,
                },
                {
                  label: "View experience",
                  href: "/experience",
                  detail: "Professional background",
                  Icon: BriefcaseBusiness,
                },
                {
                  label: "Open résumé",
                  href: "/resume",
                  detail: "Print-ready profile",
                  Icon: FileUser,
                },
                {
                  label: "Contact",
                  href: "/contact",
                  detail: "Start a conversation",
                  Icon: Mail,
                },
              ].map(({ label, href, detail, Icon }) => (
                <Link key={href} href={href}>
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {label}
                    <small>{detail}</small>
                  </span>
                  <span className="quick-action-path">{href}</span>
                </Link>
              ))}
              {getContactLinks()
                .filter((item) => item.label === "GitHub")
                .map((item) => (
                  <a href={item.href} key={item.label}>
                    <Code2 size={18} aria-hidden="true" />
                    <span>
                      GitHub<small>Source & collaboration</small>
                    </span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
            </div>
          </section>
          <section className="workspace-module applications-module">
            <ModuleHeading
              icon={AppWindow}
              title="Project applications"
              detail={`${projects.length} PERSONAL PROJECTS`}
              href="/projects"
              linkLabel="Browse projects"
            />
            <div className="application-grid">
              <article className="application-featured">
                <Link
                  className="application-cover"
                  href={`/projects/${featured.slug}`}
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <ProjectVisual variant={featured.cover} />
                </Link>
                <div className="application-body">
                  <div className="application-title">
                    <span
                      className="application-icon app-amirra"
                      aria-hidden="true"
                    >
                      A
                    </span>
                    <div>
                      <p>{featured.category}</p>
                      <h3>
                        <Link href={`/projects/${featured.slug}`}>
                          {featured.name}
                        </Link>
                      </h3>
                    </div>
                    <span className="application-context">
                      Personal project
                    </span>
                  </div>
                  <p>{featured.description}</p>
                  <div className="project-tags">
                    {featured.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="application-bottom">
                    <span>Case study in progress</span>
                    <Link
                      href={`/projects/${featured.slug}`}
                      className="module-link"
                    >
                      Read case study
                    </Link>
                  </div>
                </div>
              </article>
              <div className="application-list">
                {projects.slice(1).map((project, index) => (
                  <article className="application-row" key={project.slug}>
                    <span
                      className={`application-icon app-${project.cover}`}
                      aria-hidden="true"
                    >
                      {["M", "π", "ea_"][index]}
                    </span>
                    <div className="application-row-content">
                      <div className="application-row-heading">
                        <h3>
                          <Link href={`/projects/${project.slug}`}>
                            {project.name}
                          </Link>
                        </h3>
                        <span>{project.category}</span>
                      </div>
                      <p>{project.description}</p>
                      <div className="application-row-bottom">
                        <span className="application-stack">
                          {project.technologies.slice(0, 3).join(" · ")}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="module-link"
                        >
                          Open case study
                        </Link>
                      </div>
                      <span className="application-state">
                        {project.status === "Implemented"
                          ? "Implemented"
                          : "Case study in progress"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="workspace-module ecosystem-module">
            <ModuleHeading
              icon={Layers3}
              title="Technology ecosystem"
              detail="TECHNICAL KNOWLEDGE"
              href="/stack"
              linkLabel="Explore stack"
            />
            <div className="technology-launchers">
              {highlightedTechnologies.map((name) => (
                <Link key={name} href="/stack">
                  <span aria-hidden="true">
                    {
                      (
                        {
                          "C#": "C#",
                          ".NET": ".N",
                          "SQL Server": "SQL",
                          JavaScript: "JS",
                          TypeScript: "TS",
                          Python: "Py",
                          GeneXus: "GX",
                          Azure: "Az",
                          Linux: "Ln",
                          Java: "Ja",
                        } as Record<string, string>
                      )[name]
                    }
                  </span>
                  <strong>{name}</strong>
                </Link>
              ))}
            </div>
            <p className="ecosystem-context">
              Professional context: enterprise applications, SQL Server, Azure
              and deployment. Tools shown represent broader knowledge, not equal
              proficiency.
            </p>
            <div className="learning-strip">
              <BookOpen size={15} aria-hidden="true" />
              <span>Currently exploring</span>
              <strong>{profile.currentLearning}</strong>
            </div>
          </section>
          <section className="workspace-module activity-module">
            <ModuleHeading
              icon={BriefcaseBusiness}
              title="Professional record"
              detail="DOCUMENTED"
              href="/experience"
              linkLabel="View all"
            />
            <ol className="activity-record">
              <li>
                <span className="activity-icon">
                  <BriefcaseBusiness size={15} aria-hidden="true" />
                </span>
                <div>
                  <span>PROFESSIONAL EXPERIENCE</span>
                  <h3>
                    <Link href="/experience">{experience.company}</Link>
                  </h3>
                  <p>{experience.role}</p>
                </div>
              </li>
              <li>
                <span className="activity-icon">
                  <GraduationCap size={16} aria-hidden="true" />
                </span>
                <div>
                  <span>EDUCATION / IN PROGRESS</span>
                  <h3>
                    <Link href="/about">{education.institution}</Link>
                  </h3>
                  <p>{education.degree}</p>
                </div>
              </li>
              <li>
                <span className="activity-icon">
                  <BookOpen size={15} aria-hidden="true" />
                </span>
                <div>
                  <span>CURRENTLY STUDYING</span>
                  <h3>{education.development}</h3>
                  <p>Certification not yet earned.</p>
                </div>
              </li>
              <li>
                <span className="activity-icon">
                  <AppWindow size={15} aria-hidden="true" />
                </span>
                <div>
                  <span>PERSONAL PROJECT</span>
                  <h3>
                    <Link href="/projects/evandher-os">Evandher OS</Link>
                  </h3>
                  <p>A personal engineering workspace.</p>
                </div>
              </li>
            </ol>
          </section>
          <section className="workspace-module notebooks-module">
            <ModuleHeading
              icon={FlaskConical}
              title="Engineering Lab"
              detail="PERSONAL EXPLORATION"
              href="/lab"
              linkLabel="Open lab"
            />
            <div className="dashboard-notebooks">
              {experiments.map((item, index) => (
                <article key={item.slug}>
                  <div className="notebook-top">
                    <FlaskConical size={18} aria-hidden="true" />
                    <span>EXP. {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>
                    <Link href={`/lab/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.description}</p>
                  <span className="notebook-tags">
                    {item.tags.slice(0, 2).join(" / ")}
                  </span>
                  <Link className="module-link" href={`/lab/${item.slug}`}>
                    Open notebook
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </>
    </Localized>
  );
}
