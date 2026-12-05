import { Localized } from "@/components/interactive/language";
import {
  PanelsTopLeft,
  Building2,
  Layers3,
  Cable,
  Workflow,
  Database,
  Wrench,
  CloudUpload,
  MessageSquare,
} from "lucide-react";
import { PageHeading } from "@/components/ui";
import { profile, getContactLinks } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services",
  "Full Stack Software Engineer offering landing pages, business websites, web applications, REST APIs, automation, SQL optimization, maintenance and deployment.",
  "/services",
);
const services = [
  {
    title: "Modern landing pages",
    Icon: PanelsTopLeft,
    description:
      "Responsive landing pages with clear messaging, thoughtful interfaces and a focused path to action.",
  },
  {
    title: "Business websites",
    Icon: Building2,
    description:
      "Professional websites that present your company, communicate your services and work across devices.",
  },
  {
    title: "Full Stack web applications",
    Icon: Layers3,
    description:
      "Web applications that connect intuitive interfaces with backend logic and reliable data management.",
  },
  {
    title: "REST API development & integration",
    Icon: Cable,
    description:
      "APIs and integrations that connect applications, exchange data and support your business workflows.",
  },
  {
    title: "Process automation",
    Icon: Workflow,
    description:
      "Automate repetitive tasks and connect workflows to reduce manual effort in daily operations.",
  },
  {
    title: "Databases & SQL optimization",
    Icon: Database,
    description:
      "Relational data modeling, query optimization and database improvements for dependable applications.",
  },
  {
    title: "Bug fixes & maintenance",
    Icon: Wrench,
    description:
      "Diagnose issues, fix defects and maintain existing software as your requirements evolve.",
  },
  {
    title: "Deployment & infrastructure",
    Icon: CloudUpload,
    description:
      "Application deployment, environment configuration and infrastructure setup for running your software.",
  },
];
export default function ServicesPage() {
  const email = getContactLinks().find((link) => link.label === "Email");
  const quoteHref = email
    ? `${email.href}?subject=${encodeURIComponent("Project quote request")}&body=${encodeURIComponent("Hi Evandher,\n\nI would like a quote for a project.\n\nService needed:\nProject overview:\nExpected timeline:\n\nThank you.")}`
    : "/contact";
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="SERVICES / FULL STACK ENGINEERING"
          title="Let’s build what your business needs."
        >
          As a {profile.role}, I help turn ideas and business challenges into
          practical software — from a focused landing page to a complete web
          application.
        </PageHeading>
        <section
          className="services-grid"
          aria-label="Software engineering services"
        >
          {services.map(({ title, Icon, description }) => (
            <article className="workspace-module service-card" key={title}>
              <span className="service-icon">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>
        <section
          className="workspace-module services-quote"
          aria-labelledby="quote-title"
        >
          <div>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2 id="quote-title">Start with a conversation.</h2>
            <p>
              Tell me what you want to build, the challenge you need to solve
              and your expected timeline.
            </p>
          </div>
          <div className="services-quote-action">
            <a className="button button-primary" href={quoteHref}>
              <MessageSquare size={16} aria-hidden="true" />
              Request a quote
            </a>
            <span>
              {email ? "Opens your email app" : "View contact options"}
            </span>
          </div>
        </section>
      </>
    </Localized>
  );
}
