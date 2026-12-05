import { describe, it, expect } from "vitest";
import { translate, translateMailto } from "@/lib/i18n";
describe("bilingual presentation", () => {
  it("keeps English source text and translates Spanish presentation and window labels", () => {
    expect(translate("Request a quote", "en")).toBe("Request a quote");
    expect(translate("Request a quote", "es")).toBe("Solicitar una cotización");
    expect(translate("Close Services", "es")).toBe("Cerrar Servicios");
    expect(translate("Services app content", "es")).toBe(
      "Contenido de Servicios",
    );
    expect(translate("1 project", "es")).toBe("1 proyecto");
    expect(translate("2 projects", "es")).toBe("2 proyectos");
    expect(translate("Open AI Engineering experiment", "es")).toBe(
      "Abrir experimento Ingeniería de IA",
    );
    expect(translate("Projects — minimized", "es")).toBe(
      "Proyectos — minimizada",
    );
    expect(translate("  Open\n  Projects  ", "es")).toBe(
      "  Abrir\n  Proyectos  ",
    );
  });
  it("keeps unknown and technical text inert, including prototype names", () => {
    for (const value of [
      "Next.js",
      "GeneXus",
      "__proto__",
      "constructor",
      "<script>alert(1)</script>",
    ])
      expect(translate(value, "es")).toBe(value);
  });
  it("translates quote email text while preserving the address and non-email destinations", () => {
    const href =
      "mailto:evandher24@gmail.com?subject=Project%20quote%20request&body=Hi%20Evandher%2C%0AService%20needed%3A";
    const result = new URL(translateMailto(href, "es"));
    expect(result.pathname).toBe("evandher24@gmail.com");
    expect(result.searchParams.get("subject")).toBe(
      "Solicitud de cotización de proyecto",
    );
    expect(result.searchParams.get("body")).toBe(
      "Hola Evandher:\nServicio que necesito:",
    );
    expect(translateMailto("/services", "es")).toBe("/services");
    expect(translateMailto(href, "en")).toBe(href);
  });
});
