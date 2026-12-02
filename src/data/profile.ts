export const capabilities = [
  {
    title: "Software Engineering",
    text: "Application architecture, maintainability, software design and problem-solving.",
    icon: "code",
  },
  {
    title: "Backend Development",
    text: "Backend services, APIs, business logic and reliable application behavior.",
    icon: "server",
  },
  {
    title: "Full Stack Development",
    text: "Frontend applications, backend services, APIs and business logic.",
    icon: "layers",
  },
  {
    title: "Enterprise Systems",
    text: "Business process automation, enterprise applications and database-driven systems.",
    icon: "workflow",
  },
  {
    title: "Cloud & Infrastructure",
    text: "Application deployment, Linux environments, cloud migrations and infrastructure management.",
    icon: "server",
  },
  {
    title: "Database Engineering",
    text: "Relational databases, SQL, data modeling, query optimization and data integrity.",
    icon: "database",
  },
] as const;

export const technologyGroups = [
  {
    name: "Programming languages",
    items: ["C#", "Java", "Python", "JavaScript", "TypeScript", "SQL", "PHP"],
  },
  {
    name: "Frameworks & platforms",
    items: [
      ".NET",
      "ASP.NET Core",
      "Windows Forms",
      "GeneXus 16",
      "GeneXus 18",
      "WorkWithPlus",
      "FastAPI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Databases",
    items: [
      "Microsoft SQL Server",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Oracle Database",
      "Oracle APEX",
    ],
  },
  {
    name: "Cloud & infrastructure",
    items: [
      "Microsoft Azure",
      "Windows Server",
      "IIS",
      "Kestrel",
      "Linux",
      "Debian",
      "Docker",
      "Tailscale",
      "Vercel",
      "Supabase",
    ],
  },
  {
    name: "Engineering tools",
    items: [
      "Git",
      "GitHub",
      "Visual Studio",
      "Visual Studio Code",
      "REST APIs",
      "CI/CD",
    ],
  },
  {
    name: "Currently exploring",
    items: [
      "AWS",
      "Kubernetes",
      "Advanced System Design",
      "Cloud Architecture",
      "Distributed Systems",
    ],
  },
] as const;

export const experience = {
  company: "Kbits Internacional S.A.",
  role: "Programmer Analyst / Software Developer",
  description:
    "Developing and maintaining enterprise applications that support business and financial processes. Working across requirements analysis, implementation, deployment and ongoing technical support.",
  areas: [
    {
      title: "Enterprise software & ERP",
      text: "Development and maintenance of ERP systems, business process automation and database-driven enterprise applications.",
    },
    {
      title: "Legacy modernization",
      text: "Migration of legacy enterprise applications to web platforms and modernization of existing ERP systems.",
    },
    {
      title: "Cloud & deployment",
      text: "Infrastructure migrations to Microsoft Azure and application deployments using IIS, Windows Server and Kestrel.",
    },
    {
      title: "Reliability & support",
      text: "SQL Server database work, quality assurance, technical troubleshooting, requirements analysis and application support.",
    },
  ],
} as const;

export const education = {
  field: "Software Development and Management",
  institution: "Universidad Tecnológica de Panamá",
  degree: "Bachelor’s degree in Software Development and Management",
  status: "In progress",
  development: "AWS Certified Cloud Practitioner",
  developmentStatus: "Currently studying — certification not yet earned",
} as const;
