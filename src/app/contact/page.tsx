import { Localized } from "@/components/interactive/language";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { profile, getContactLinks } from "@/config/site";
import { PageHeading, EmptyState, ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Contact",
  "Professional conversations, software projects and engineering collaborations with Evandher Abad.",
  "/contact",
);
const icons = { Email: Mail, GitHub: Code2, LinkedIn: BriefcaseBusiness };
export default function Contact() {
  const links = getContactLinks();
  return (
    <Localized>
      <>
        <PageHeading
          eyebrow="CONTACT / START A CONVERSATION"
          title="Let’s build something meaningful."
        >
          Open to professional conversations, software projects and engineering
          collaborations.
        </PageHeading>
        <div className="contact-grid">
          <section className="contact-panel">
            <MessageSquare size={28} strokeWidth={1.4} aria-hidden="true" />
            <h2>
              A good project starts
              <br />
              with a conversation.
            </h2>
            <p>
              Have a software challenge, an engineering role or an idea to
              explore? Use one of the direct channels below when available.
            </p>
            <p className="contact-location">
              <MapPin size={16} aria-hidden="true" />
              {profile.location} · America/Panama · UTC−5
            </p>
          </section>
          <section aria-label="Contact channels">
            {links.length ? (
              <div className="contact-channels">
                {links.map((link) => {
                  const Icon = icons[link.label as keyof typeof icons];
                  return (
                    <a key={link.label} href={link.href}>
                      <Icon size={22} aria-hidden="true" />
                      <span>
                        {link.label}
                        <small>
                          {link.href
                            .replace("mailto:", "")
                            .replace("https://", "")}
                        </small>
                      </span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <EmptyState title="Contact channels coming soon.">
                Direct contact details have not been published yet. In the
                meantime, explore my work and professional background.
              </EmptyState>
            )}
            <div className="contact-alternatives">
              <ButtonLink href="/projects" secondary>
                Explore my work
              </ButtonLink>
              <ButtonLink href="/resume" secondary>
                View résumé
              </ButtonLink>
            </div>
          </section>
        </div>
      </>
    </Localized>
  );
}
