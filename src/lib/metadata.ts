import type { Metadata } from "next";
import { getSiteUrl } from "@/config/site";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const base = getSiteUrl();
  return {
    title,
    description,
    alternates: base ? { canonical: `${base}${path}` } : undefined,
    openGraph: {
      title: `${title} · Evandher OS`,
      description,
      type: "website",
      ...(base ? { url: `${base}${path}` } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Evandher OS`,
      description,
    },
  };
}
