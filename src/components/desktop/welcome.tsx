import { Localized } from "@/components/interactive/language";
import Link from "next/link";
import { profile } from "@/config/site";
import { MapPin, Code2 } from "lucide-react";
export function DesktopWelcome() {
  return (
    <Localized>
      <section className="os-welcome">
        <div className="os-welcome-profile">
          <span className="os-avatar">
            EA<span>_</span>
          </span>
          <div>
            <p>{profile.name}</p>
            <span>{profile.role}</span>
          </div>
          <span className="os-location">
            <MapPin size={13} aria-hidden="true" />
            {profile.location}
          </span>
        </div>
        <p className="os-eyebrow">WELCOME TO MY PERSONAL OS</p>
        <h2>
          I engineer software
          <br />
          for the <span>real world.</span>
        </h2>
        <p className="os-welcome-description">{profile.description}</p>
        <div className="os-welcome-actions">
          <Link className="button button-primary" href="/projects">
            Explore projects
          </Link>
          <Link className="button button-secondary" href="/about">
            About the engineer
          </Link>
          <Link className="button button-secondary" href="/services">
            Services
          </Link>
        </div>
        <div className="os-welcome-note">
          <Code2 size={15} aria-hidden="true" />
          <p>Open an app. Move a window. Make yourself at home.</p>
          <kbd>Ctrl K</kbd>
        </div>
      </section>
    </Localized>
  );
}
