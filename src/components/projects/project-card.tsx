import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/content";
import { ProjectVisual } from "./project-visual";
export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Localized>
      <article className={`project-card ${featured ? "project-featured" : ""}`}>
        <Link
          href={`/projects/${project.slug}`}
          className="project-cover-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProjectVisual variant={project.cover} />
        </Link>
        <div className="project-card-body">
          <div className="project-meta">
            <span>{project.category}</span>
            <span>
              {project.status === "Implemented"
                ? "Implemented"
                : "Case study in progress"}
            </span>
          </div>
          <h3>
            <Link href={`/projects/${project.slug}`}>
              {project.name}
              <span className="project-subtitle">{project.subtitle}</span>
            </Link>
          </h3>
          <p>{project.description}</p>
          <div className="project-tags">
            {project.technologies.slice(0, 4).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="project-links">
            <Link
              href={`/projects/${project.slug}`}
              className="text-link"
              aria-label={`Read ${project.name} case study`}
            >
              Read case study
            </Link>
            {project.repository && (
              <a href={project.repository}>
                Repository <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {project.demo && (
              <a href={project.demo}>
                Live demo <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Localized>
  );
}
