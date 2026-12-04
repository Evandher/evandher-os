import { z } from "zod";
import packageInfo from "../../package.json" with { type: "json" };

export const workspace = {
  name: "EVANDHER OS",
  description: "Personal Engineering Workspace",
  version: packageInfo.version,
} as const;

export const profile = {
  name: "Evandher Abad",
  firstName: "Evandher",
  role: "Full Stack Software Engineer",
  location: "Panama",
  timezone: "America/Panama",
  description:
    "Full Stack Software Engineer based in Panama, building reliable web applications, enterprise systems and digital experiences.",
  summary:
    "Software engineer focused on designing, developing and maintaining reliable software solutions, enterprise applications, business process automation and cloud infrastructure.",
  experienceSummary:
    "More than two years developing and maintaining enterprise software, working across business logic, relational databases and application infrastructure.",
  focus: "Enterprise Software & Full Stack Development",
  experienceLabel: "2+ years",
  currentLearning: "AWS & Cloud Architecture",
  availability: { enabled: false, label: "Open to opportunities" },
  // Add only verified channels. Empty values are deliberately not rendered.
  contact: { email: "evandher24@gmail.com", github: "", linkedin: "" },
  resumePdf: "",
} as const;

export const navigationGroups = [
  {
    label: "WORKSPACE",
    items: [
      { label: "Overview", href: "/overview", icon: "overview" },
      { label: "About Me", href: "/about", icon: "about" },
      { label: "Experience", href: "/experience", icon: "experience" },
      { label: "Projects", href: "/projects", icon: "projects" },
      { label: "Services", href: "/services", icon: "services" },
    ],
  },
  {
    label: "ENGINEERING",
    items: [
      { label: "Technology Stack", href: "/stack", icon: "stack" },
      { label: "Engineering Lab", href: "/lab", icon: "lab" },
      {
        label: "System Architecture",
        href: "/architecture",
        icon: "architecture",
      },
    ],
  },
  {
    label: "CONNECT",
    items: [
      { label: "Contact", href: "/contact", icon: "contact" },
      { label: "Résumé", href: "/resume", icon: "resume" },
      { label: "Terminal", href: "/terminal", icon: "terminal" },
      { label: "Settings", href: "/settings", icon: "settings" },
    ],
  },
] as const;
export const navigation = navigationGroups.flatMap((group) => [...group.items]);

const httpsUrl = z
  .url()
  .refine((value) => new URL(value).protocol === "https:", "Use an HTTPS URL");
export function getSiteUrl(
  value = process.env.NEXT_PUBLIC_SITE_URL,
): string | undefined {
  if (!value?.trim()) return undefined;
  return new URL(httpsUrl.parse(value.trim())).origin;
}

export function getContactLinks(
  contact: {
    email: string;
    github: string;
    linkedin: string;
  } = profile.contact,
) {
  const links: { label: string; href: string }[] = [];
  if (contact.email)
    links.push({
      label: "Email",
      href: `mailto:${z.email().parse(contact.email)}`,
    });
  if (contact.github)
    links.push({ label: "GitHub", href: httpsUrl.parse(contact.github) });
  if (contact.linkedin)
    links.push({ label: "LinkedIn", href: httpsUrl.parse(contact.linkedin) });
  return links;
}
