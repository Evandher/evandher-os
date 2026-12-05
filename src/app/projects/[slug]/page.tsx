import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectContent } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl, profile } from "@/config/site";
import { Breadcrumbs, Badge } from "@/components/ui";
import { ProjectVisual } from "@/components/projects/project-visual";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.description, `/projects/${slug}`);
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const Content = projectContent[slug as keyof typeof projectContent];
  if (!project || !Content) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const base = getSiteUrl();
  const structured = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    creator: { "@type": "Person", name: profile.name },
    ...(base ? { url: `${base}/projects/${slug}` } : {}),
  };
  return (
    <Localized>
      <>
        <Breadcrumbs section="projects" label={project.name} />
        <header className="detail-heading">
          <p className="eyebrow">
            CASE STUDY / {project.category.toUpperCase()}
          </p>
          <h1>{project.name}</h1>
          <p className="detail-subtitle">{project.subtitle}</p>
          <p className="lead">{project.description}</p>
        </header>
        <figure className="detail-cover" style={{ margin: 0 }}>
          <ProjectVisual variant={project.cover} />
          <figcaption className="cover-caption">
            Conceptual cover illustration · Not an application screenshot
          </figcaption>
        </figure>
        <div className="case-layout">
          <aside className="case-aside">
            <div>
              <h2>Project context</h2>
              <Badge>{project.status}</Badge>
              <p className="content-note">
                A personal project. Unverified implementation details are marked
                as pending.
              </p>
            </div>
            <div>
              <h2>Technologies & disciplines</h2>
              <ul>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            {(project.repository || project.demo) && (
              <div>
                <h2>Links</h2>
                {project.repository && (
                  <a className="text-link" href={project.repository}>
                    Repository
                  </a>
                )}
                {project.demo && (
                  <a className="text-link" href={project.demo}>
                    Live demo
                  </a>
                )}
              </div>
            )}
          </aside>
          <article className="prose case-content">
            <Content />
          </article>
        </div>
        <nav className="case-navigation" aria-label="Project navigation">
          <Link href="/projects" className="text-link">
            All projects
          </Link>
          <Link href={`/projects/${next.slug}`} className="text-link">
            Next: {next.name}
          </Link>
        </nav>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
          }}
        />
      </>
    </Localized>
  );
}
