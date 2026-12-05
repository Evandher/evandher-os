import type { TerminalProfile } from "@/types/desktop";
const routes: Record<string, string> = {
  about: "/about",
  skills: "/stack",
  projects: "/projects",
  services: "/services",
  experience: "/experience",
  contact: "/contact",
  lab: "/lab",
  resume: "/resume",
  overview: "/overview",
};
export function runTerminal(
  command: string,
  profile: TerminalProfile,
): { output: string; route?: string; clear?: boolean } {
  const aliases: Record<string, string> = {
    ayuda: "help",
    acerca: "about",
    habilidades: "skills",
    tecnologias: "skills",
    tecnologías: "skills",
    proyectos: "projects",
    servicios: "services",
    experiencia: "experience",
    contacto: "contact",
    laboratorio: "lab",
    currículo: "resume",
    curriculo: "resume",
    resumen: "overview",
    quienSoy: "whoami",
    quiensoy: "whoami",
    limpiar: "clear",
  };
  const normalized = command.trim().toLowerCase();
  const input = Object.hasOwn(aliases, normalized)
    ? aliases[normalized]
    : normalized;
  if (input === "clear") return { output: "", clear: true };
  if (input === "help")
    return {
      output:
        "Available commands\n\nabout       Meet the engineer\nskills      Explore the technology stack\nprojects    Browse project applications\nservices    Explore engineering services\nexperience  Professional background\ncontact     Configured contact channels\nlab         Engineering notebooks\nresume      Open the printable résumé\noverview    Open the workspace overview\nwhoami      Show the profile\nclear       Clear this session\n\nCommands open portfolio apps. No system shell or arbitrary code is executed.",
    };
  if (input === "whoami")
    return {
      output: `${profile.name}\n${profile.role} · ${profile.location}\n\n${profile.summary}`,
    };
  if (input === "skills")
    return {
      output: `Technical knowledge\n${profile.skills.join(" · ")}\n\nOpening Technology Stack.`,
      route: routes.skills,
    };
  if (input === "contact")
    return {
      output: profile.contact.length
        ? `Configured channels\n${profile.contact.map((item) => `${item.label}: ${item.href}`).join("\n")}\n\nOpening Contact.`
        : "Direct contact channels have not been published yet.\nOpening the Contact app.",
      route: routes.contact,
    };
  if (Object.hasOwn(routes, input))
    return {
      output: `Opening ${input === "resume" ? "résumé" : input}…`,
      route: routes[input],
    };
  return {
    output: input
      ? `Command not found: ${command.trim()}\nType help to see the available commands.`
      : "",
  };
}
