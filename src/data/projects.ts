import { projectSchema, validateUniqueSlugs } from "@/lib/content";

export const projects = validateUniqueSlugs(
  projectSchema.array().parse([
    {
      slug: "amirra",
      name: "Amirra",
      subtitle: "Bakery Production & Cost Management",
      description:
        "Connecting recipes, production and profitability. Business software built around the real cost of making things.",
      category: "Business software",
      technologies: ["Relational data modeling", "Business rules"],
      status: "Documentation in progress",
      cover: "amirra",
    },
    {
      slug: "moneyflow",
      name: "MoneyFlow",
      subtitle: "Personal Finance Management",
      description:
        "A structured view of personal finances, from accounts and transactions to classification rules and import workflows.",
      category: "Finance",
      technologies: ["GeneXus", "WorkWithPlus", "Relational databases"],
      status: "Documentation in progress",
      cover: "moneyflow",
    },
    {
      slug: "pi-control-center",
      name: "Pi Control Center",
      subtitle: "Self-hosted Infrastructure Management",
      description:
        "A central place to manage and monitor services on a Raspberry Pi. Small hardware, considered infrastructure.",
      category: "Infrastructure",
      technologies: [
        "Python",
        "FastAPI",
        "Jinja2",
        "SQLite",
        "Linux",
        "systemd",
        "Tailscale",
        "PWA",
      ],
      status: "Documentation in progress",
      cover: "pi-control-center",
    },
    {
      slug: "evandher-os",
      name: "Evandher OS",
      subtitle: "Personal Engineering Portfolio",
      description:
        "A personal engineering workspace with persistent navigation, modular views and a deliberately small runtime.",
      category: "Web experience",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX"],
      status: "Implemented",
      cover: "evandher-os",
    },
  ]),
);

export const futureProjects = [
  { name: "Pulse", description: "Infrastructure monitoring" },
  { name: "MoneyFlow 2.0", description: "A future evolution of MoneyFlow" },
  { name: "FlowEngine", description: "Workflow automation" },
] as const;
