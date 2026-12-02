import type { MetadataRoute } from "next";
import { getSiteUrl, navigation } from "@/config/site";
import { projects } from "@/data/projects";
import { experiments } from "@/data/lab";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  if (!base) return [];
  return [
    "/",
    ...navigation.map((item) => item.href),
    ...projects.map((item) => `/projects/${item.slug}`),
    ...experiments.map((item) => `/lab/${item.slug}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
