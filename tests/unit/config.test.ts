import { describe, expect, it, vi, afterEach } from "vitest";
import { getContactLinks, getSiteUrl, profile } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
afterEach(() => vi.unstubAllEnvs());
describe("safe public configuration", () => {
  it("omits empty contact details and disables availability by default", () => {
    expect(getContactLinks({ email: "", github: "", linkedin: "" })).toEqual(
      [],
    );
    expect(profile.availability.enabled).toBe(false);
  });
  it("builds only valid configured contact channels", () => {
    expect(
      getContactLinks({
        email: "engineer@example.org",
        github: "https://github.com/example",
        linkedin: "",
      }),
    ).toEqual([
      { label: "Email", href: "mailto:engineer@example.org" },
      { label: "GitHub", href: "https://github.com/example" },
    ]);
  });
  it("rejects invalid emails and non-HTTPS social links", () => {
    expect(() =>
      getContactLinks({ email: "invalid", github: "", linkedin: "" }),
    ).toThrow();
    expect(() =>
      getContactLinks({
        email: "",
        github: "javascript:alert(1)",
        linkedin: "",
      }),
    ).toThrow();
  });
  it("requires an HTTPS production origin", () => {
    expect(getSiteUrl(" https://portfolio.example.org/path ")).toBe(
      "https://portfolio.example.org",
    );
    expect(getSiteUrl("")).toBeUndefined();
    expect(() => getSiteUrl("http://example.org")).toThrow();
    expect(() => getSiteUrl("not a URL")).toThrow();
  });
});
describe("metadata and indexability", () => {
  it("avoids inventing a public domain", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(
      pageMetadata("Amirra", "Project description", "/projects/amirra")
        .alternates,
    ).toBeUndefined();
    expect(sitemap()).toEqual([]);
    expect(robots().sitemap).toBeUndefined();
  });
  it("uses the configured origin consistently", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example.org");
    const result = pageMetadata(
      "Amirra",
      "Project description",
      "/projects/amirra",
    );
    expect(result.alternates?.canonical).toBe(
      "https://portfolio.example.org/projects/amirra",
    );
    expect(result.openGraph).toMatchObject({
      title: "Amirra · Evandher OS",
      description: "Project description",
      url: "https://portfolio.example.org/projects/amirra",
    });
    expect(sitemap()).toHaveLength(21);
    expect(new Set(sitemap().map((entry) => entry.url)).size).toBe(21);
    expect(robots().sitemap).toBe("https://portfolio.example.org/sitemap.xml");
  });
});
