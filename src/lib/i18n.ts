import spanish from "@/locales/es.json";
export type Language = "en" | "es";
const messages: Record<string, string> = spanish;
export function translate(text: string, language: Language): string {
  if (language === "en" || !text.trim()) return text;
  const normalized = text.trim().replace(/\s+/g, " ");
  const match = Object.hasOwn(messages, normalized)
    ? messages[normalized]
    : undefined;
  if (match) return text.replace(text.trim(), match);
  if (text.includes("\n"))
    return text
      .split("\n")
      .map((line) => translate(line, language))
      .join("\n");
  if (text.includes(" · "))
    return text
      .split(" · ")
      .map((part) => translate(part, language))
      .join(" · ");
  const patterns: [RegExp, (match: RegExpMatchArray) => string][] = [
    [
      /^(Open|Close|Minimize|Maximize|Restore|Reload|Switch to) (.+)$/,
      (m) => `${translate(m[1], language)} ${translate(m[2], language)}`,
    ],
    [/^(.+) app content$/, (m) => `Contenido de ${translate(m[1], language)}`],
    [/^(.+) application$/, (m) => `Aplicación ${translate(m[1], language)}`],
    [/^(.+) experiment$/, (m) => `experimento ${translate(m[1], language)}`],
    [/^(.+) — minimized$/, (m) => `${translate(m[1], language)} — minimizada`],
    [
      /^(Move|Resize) (.+) window$/,
      (m) =>
        `${translate(m[1], language)} ventana de ${translate(m[2], language)}`,
    ],
    [
      /^Layout options for (.+)$/,
      (m) => `Opciones de ventana de ${translate(m[1], language)}`,
    ],
    [
      /^(Next|Read)[: ] (.+)$/,
      (m) => `${translate(m[1], language)}: ${translate(m[2], language)}`,
    ],
    [/^Read (.+) case study$/, (m) => `Leer el caso de estudio de ${m[1]}`],
    [
      /^(\d+) (projects?|applications?|experiments?)$/,
      (m) => `${m[1]} ${translate(m[2], language)}`,
    ],
    [
      /^Opening (.+)…?$/,
      (m) => `Abriendo ${translate(m[1].replace(/…$/, ""), language)}…`,
    ],
    [/^Panama local time: (.+)$/, (m) => `Hora local de Panamá: ${m[1]}`],
    [/^Command not found: (.+)$/, (m) => `Comando no reconocido: ${m[1]}`],
  ];
  for (const [pattern, render] of patterns) {
    const result = normalized.match(pattern);
    if (result) return text.replace(text.trim(), render(result));
  }
  return text;
}
export function translateMailto(href: string, language: Language): string {
  if (language === "en" || !href.startsWith("mailto:")) return href;
  const url = new URL(href);
  for (const key of ["subject", "body"]) {
    const value = url.searchParams.get(key);
    if (value) url.searchParams.set(key, translate(value, language));
  }
  return url.href;
}
