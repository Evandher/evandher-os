import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
import {
  projectSchema,
  experimentSchema,
  filterProjects,
  validateUniqueSlugs,
} from "@/lib/content";

describe("published content contracts", () => {
  it("validates all project and experiment metadata", () => {
    expect(projectSchema.array().parse(projects)).toHaveLength(4);
    expect(experimentSchema.array().parse(experiments)).toHaveLength(4);
  });
  it("rejects unsafe slugs, unknown statuses and malformed links", () => {
    expect(
      projectSchema.safeParse({ ...projects[0], slug: "../secret" }).success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({
        ...projects[0],
        status: "Released to 100 clients",
      }).success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({ ...projects[0], repository: "#" }).success,
    ).toBe(false);
  });
  it("rejects duplicate slugs", () => {
    expect(() => validateUniqueSlugs([projects[0], projects[0]])).toThrow(
      "Duplicate content slug",
    );
  });
  it("keeps MDX files and explicit content registry in sync", () => {
    const registry = readFileSync(resolve("src/lib/mdx.ts"), "utf8");
    for (const [folder, entries] of [
      ["projects", projects],
      ["lab", experiments],
    ] as const) {
      for (const entry of entries) {
        const file = `src/content/${folder}/${entry.slug}.mdx`;
        expect(existsSync(resolve(file))).toBe(true);
        expect(registry).toContain(`@/content/${folder}/${entry.slug}.mdx`);
      }
    }
  });
  it("requires the reusable case-study sections", () => {
    const headings = [
      "Overview",
      "Problem statement",
      "Objectives",
      "Technical architecture",
      "Technology stack",
      "Engineering challenges",
      "Key decisions",
      "Implementation",
      "Results",
      "Lessons learned",
      "Future improvements",
      "Repository and demo",
    ];
    for (const project of projects) {
      const mdx = readFileSync(
        resolve(`src/content/projects/${project.slug}.mdx`),
        "utf8",
      );
      for (const heading of headings) expect(mdx).toContain(`## ${heading}`);
    }
  });
});

describe("project filtering", () => {
  const all = { category: "All", technology: "All", status: "All" };
  it("includes every project with no filters", () => {
    expect(filterProjects(projects, all)).toEqual(projects);
  });
  it("combines category, technology and status with AND", () => {
    expect(
      filterProjects(projects, {
        category: "Infrastructure",
        technology: "Python",
        status: "Documentation in progress",
      }).map((item) => item.slug),
    ).toEqual(["pi-control-center"]);
  });
  it("returns no matches for conflicting criteria without mutating content", () => {
    const before = JSON.stringify(projects);
    expect(
      filterProjects(projects, {
        ...all,
        category: "Finance",
        technology: "Python",
      }),
    ).toEqual([]);
    expect(JSON.stringify(projects)).toBe(before);
  });
  it("filters implemented work", () => {
    expect(
      filterProjects(projects, { ...all, status: "Implemented" }).map(
        (item) => item.slug,
      ),
    ).toEqual(["evandher-os"]);
  });
});
