import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import {
  Code2,
  Layers,
  Workflow,
  Server,
  Database,
  FlaskConical,
} from "lucide-react";
import {
  capabilities,
  technologyGroups,
  experience,
  education,
} from "@/data/profile";
import { experiments } from "@/data/lab";
import { profile, getContactLinks } from "@/config/site";
import { SectionHeading, ButtonLink, Badge } from "@/components/ui";

const icons = {
  code: Code2,
  layers: Layers,
  workflow: Workflow,
  server: Server,
  database: Database,
};
export function Capabilities() {
  return (
    <Localized>
      <section className="section">
        <SectionHeading
          index="01"
          eyebrow="HOW I THINK & BUILD"
          title="Engineering beyond the interface."
        >
          From understanding the problem to keeping the system running.
        </SectionHeading>
        <div className="capabilities-grid">
          {capabilities.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title}>
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </Localized>
  );
}
export function Technologies() {
  return (
    <Localized>
      <section className="section">
        <SectionHeading
          index="04"
          eyebrow="THE TOOLKIT"
          title="A connected technology ecosystem."
        >
          Tools chosen for the problem. Foundations that carry across stacks.
        </SectionHeading>
        <p className="technology-context">
          Professional work includes enterprise applications, SQL Server, Azure
          and application deployment. The groups below describe broader
          technical knowledge; they do not imply equal depth or professional use
          of every tool.
        </p>
        <div className="technology-grid">
          {technologyGroups.map((group, index) => (
            <article
              key={group.name}
              className={index === 5 ? "exploring-group" : ""}
            >
              <span className="mono muted">
                {index === 5 ? "LEARNING / IN PROGRESS" : "TECHNICAL KNOWLEDGE"}
              </span>
              <h3>{group.name}</h3>
              <div className="technology-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </Localized>
  );
}
export function ExperienceSummary() {
  return (
    <Localized>
      <section className="section">
        <SectionHeading
          index="03"
          eyebrow="IN PRACTICE"
          title="Software for real business."
          href="/experience"
          linkLabel="View experience"
        />
        <div className="experience-summary">
          <div>
            <span className="eyebrow">PROFESSIONAL EXPERIENCE</span>
            <h3>{experience.company}</h3>
            <p>{experience.role}</p>
          </div>
          <div>
            <p>{profile.experienceSummary}</p>
            <div className="inline-badges">
              <Badge>Enterprise applications</Badge>
              <Badge>ERP modernization</Badge>
              <Badge>Cloud migrations</Badge>
            </div>
          </div>
        </div>
      </section>
    </Localized>
  );
}
export function ExperienceTimeline() {
  return (
    <Localized>
      <div className="timeline">
        <article className="timeline-entry">
          <div className="timeline-label">
            <span className="timeline-dot" />
            <span className="eyebrow">PROFESSIONAL EXPERIENCE</span>
            <h2>{experience.company}</h2>
            <p>{experience.role}</p>
            <span className="muted">Dates not published</span>
          </div>
          <div className="timeline-content">
            <p className="lead-small">{experience.description}</p>
            {experience.areas.map((area) => (
              <div className="experience-area" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
            <p className="content-note">
              Descriptions focus on engineering responsibilities. Client data,
              proprietary implementation details and sensitive infrastructure
              information are intentionally excluded.
            </p>
          </div>
        </article>
        <article className="timeline-entry">
          <div className="timeline-label">
            <span className="timeline-dot" />
            <span className="eyebrow">EDUCATION</span>
            <h2>{education.institution}</h2>
          </div>
          <div className="timeline-content">
            <Badge>{education.status}</Badge>
            <h3>{education.degree}</h3>
          </div>
        </article>
        <article className="timeline-entry">
          <div className="timeline-label">
            <span className="timeline-dot" />
            <span className="eyebrow">PROFESSIONAL DEVELOPMENT</span>
            <h2>Continuing to learn.</h2>
          </div>
          <div className="timeline-content">
            <h3>{education.development}</h3>
            <p>{education.developmentStatus}</p>
          </div>
        </article>
      </div>
    </Localized>
  );
}
export function LabCards({ compact = false }: { compact?: boolean }) {
  return (
    <Localized>
      <div className="lab-grid">
        {(compact ? experiments.slice(0, 2) : experiments).map(
          (item, index) => (
            <article className="lab-card" key={item.slug}>
              <div className="lab-card-top">
                <FlaskConical size={20} strokeWidth={1.5} aria-hidden="true" />
                <span className="mono">EXP. 0{index + 1}</span>
              </div>
              <h3>
                <Link href={`/lab/${item.slug}`}>{item.name}</Link>
              </h3>
              <p>{item.description}</p>
              <div className="project-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link
                href={`/lab/${item.slug}`}
                className="text-link"
                aria-label={`Open ${item.name} experiment`}
              >
                Open notebook
              </Link>
            </article>
          ),
        )}
      </div>
    </Localized>
  );
}
export function ContactCTA() {
  return (
    <Localized>
      <section className="contact-cta">
        <p className="eyebrow">THE NEXT CONVERSATION</p>
        <h2>
          Let’s build something
          <br />
          <span>meaningful.</span>
        </h2>
        <div>
          <p>
            Open to professional conversations, software projects and
            engineering collaborations.
          </p>
          <ButtonLink href="/contact" secondary>
            Get in touch
          </ButtonLink>
          {getContactLinks().map((item) => (
            <a key={item.label} className="text-link" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </section>
    </Localized>
  );
}
