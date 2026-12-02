import { z } from "zod";

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  category: z.enum([
    "Business software",
    "Finance",
    "Infrastructure",
    "Web experience",
  ]),
  technologies: z.array(z.string()).min(1),
  status: z.enum(["Documentation in progress", "Implemented"]),
  cover: z.enum(["amirra", "moneyflow", "pi-control-center", "evandher-os"]),
  repository: z.url().optional(),
  demo: z.url().optional(),
});
export type Project = z.infer<typeof projectSchema>;
export const experimentSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  description: z.string().min(1),
  tags: z.array(z.string()).min(1),
});
export type Experiment = z.infer<typeof experimentSchema>;

export type ProjectFilters = {
  category: string;
  technology: string;
  status: string;
};
export { filterProjects } from "./filter-projects";

export function validateUniqueSlugs<T extends { slug: string }>(
  entries: T[],
): T[] {
  if (new Set(entries.map((entry) => entry.slug)).size !== entries.length)
    throw new Error("Duplicate content slug");
  return entries;
}
