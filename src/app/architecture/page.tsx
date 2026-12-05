import { Localized } from "@/components/interactive/language";
import {
  FileCode2,
  Blocks,
  Braces,
  Monitor,
  Keyboard,
  ShieldCheck,
  GitBranch,
} from "lucide-react";
import { PageHeading, ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "System Architecture",
  "How Evandher OS is built: static rendering, typed local content and focused browser interactions.",
  "/architecture",
);
export default function ArchitecturePage() {
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="ENGINEERING / SYSTEM ARCHITECTURE"
          title="Inside this workspace."
        >
          An implementation map of Evandher OS itself. Local content, validated
          data and a small set of purposeful browser interactions.
        </PageHeading>
        <section className="workspace-module architecture-map">
          <div className="module-heading">
            <div>
              <GitBranch size={17} aria-hidden="true" />
              <h2>Content → workspace</h2>
            </div>
            <span className="module-detail">IMPLEMENTED ARCHITECTURE</span>
          </div>
          <div className="architecture-pipeline">
            {[
              {
                Icon: FileCode2,
                label: "Source",
                title: "Local content",
                description:
                  "MDX case studies, experiment notebooks and centralized profile data.",
              },
              {
                Icon: ShieldCheck,
                label: "Validation",
                title: "Typed contracts",
                description:
                  "Zod metadata validation, unique slugs and explicit MDX imports.",
              },
              {
                Icon: Blocks,
                label: "Rendering",
                title: "Next.js App Router",
                description:
                  "Server Components and build-time generation of known pages.",
              },
              {
                Icon: Monitor,
                label: "Interface",
                title: "Personal OS shell",
                description:
                  "Independent application windows, a dock and a guided terminal.",
              },
            ].map(({ Icon, label, title, description }) => (
              <article key={label}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="architecture-details">
          <section className="workspace-module">
            <div className="module-heading">
              <div>
                <Braces size={16} aria-hidden="true" />
                <h2>Server by default</h2>
              </div>
            </div>
            <div className="module-prose">
              <p>
                Profile data and metadata are validated before reaching the
                browser. Project and lab slugs are generated at build time. MDX
                remains on the server.
              </p>
              <ul>
                <li>No database, authentication or external CMS.</li>
                <li>
                  Shared metadata powers navigation, filtering, commands and
                  SEO.
                </li>
                <li>Unknown content slugs return a real 404.</li>
              </ul>
            </div>
          </section>
          <section className="workspace-module">
            <div className="module-heading">
              <div>
                <Keyboard size={16} aria-hidden="true" />
                <h2>Interaction where it helps</h2>
              </div>
            </div>
            <div className="module-prose">
              <p>
                Client Components power windows, the terminal, command palette,
                theme, project filters, local clock and résumé printing.
              </p>
              <ul>
                <li>The shell persists across client-side navigation.</li>
                <li>
                  Theme, window positions and open apps are stored locally.
                </li>
                <li>
                  Native dialogs manage modal focus. Reduced motion is
                  respected.
                </li>
              </ul>
            </div>
          </section>
        </div>
        <div className="architecture-reference">
          <p>
            Explore the design and implementation decisions in the portfolio
            case study.
          </p>
          <ButtonLink href="/projects/evandher-os" secondary>
            Open case study
          </ButtonLink>
        </div>
      </>
    </Localized>
  );
}
