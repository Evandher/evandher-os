import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Overview from "@/app/overview/page";
import About from "@/app/about/page";
import Experience from "@/app/experience/page";
import Projects from "@/app/projects/page";
import Services from "@/app/services/page";
import Stack from "@/app/stack/page";
import Lab from "@/app/lab/page";
import Architecture from "@/app/architecture/page";
import Contact from "@/app/contact/page";
import Resume from "@/app/resume/page";
import Project from "@/app/projects/[slug]/page";
import Experiment from "@/app/lab/[slug]/page";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import { getSiteUrl } from "@/config/site";
const pages = {
  overview: Overview,
  about: About,
  experience: Experience,
  projects: Projects,
  services: Services,
  stack: Stack,
  lab: Lab,
  architecture: Architecture,
  contact: Contact,
  resume: Resume,
};
const paths = [
  ...Object.keys(pages),
  ...projects.map((item) => `projects/${item.slug}`),
  ...experiments.map((item) => `lab/${item.slug}`),
];
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.map((path) => ({ path: path.split("/") }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}): Promise<Metadata> {
  const { path } = await params;
  const origin = getSiteUrl();
  return {
    title: "Application",
    robots: { index: false, follow: true },
    ...(origin
      ? { alternates: { canonical: `${origin}/${path.join("/")}` } }
      : {}),
  };
}
export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  if (!paths.includes(path.join("/"))) notFound();
  if (path.length === 1) {
    const Page = pages[path[0] as keyof typeof pages];
    return <Page />;
  }
  if (path[0] === "projects")
    return <Project params={Promise.resolve({ slug: path[1] })} />;
  return <Experiment params={Promise.resolve({ slug: path[1] })} />;
}
