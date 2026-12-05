import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiments } from "@/data/lab";
import { labContent } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";
import { Breadcrumbs, Badge } from "@/components/ui";
export const dynamicParams = false;
export function generateStaticParams() {
  return experiments.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const experiment = experiments.find((item) => item.slug === slug);
  if (!experiment) notFound();
  return pageMetadata(experiment.name, experiment.description, `/lab/${slug}`);
}
export default async function ExperimentPage({ params }: Props) {
  const { slug } = await params;
  const experiment = experiments.find((item) => item.slug === slug);
  const Content = labContent[slug as keyof typeof labContent];
  if (!experiment || !Content) notFound();
  return (
    <Localized>
      <>
        <Breadcrumbs section="lab" label={experiment.name} />
        <header className="detail-heading experiment-header">
          <p className="eyebrow">ENGINEERING LAB / PERSONAL EXPLORATION</p>
          <h1>{experiment.name}</h1>
          <p className="lead">{experiment.description}</p>
          <div className="inline-badges">
            {experiment.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </header>
        <div className="experiment-detail">
          <p className="content-note">
            An evolving personal notebook. Detailed experiment evidence is
            pending documentation.
          </p>
          <article className="prose">
            <Content />
          </article>
          <nav className="case-navigation" aria-label="Lab navigation">
            <Link href="/lab" className="text-link">
              Back to the lab
            </Link>
          </nav>
        </div>
      </>
    </Localized>
  );
}
