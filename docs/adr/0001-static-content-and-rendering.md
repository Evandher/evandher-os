# ADR 0001 — Static-first content and rendering

Status: Accepted

## Context

Long-form case studies need reliable navigation and low maintenance without editing APIs or remote CMS.

## Decision

Use Server Components and prerender known slugs. Zod-validated TypeScript owns metadata; local MDX owns writing through an explicit server-only registry.

## Trade-offs

Content requires a deployment and registry edit. In return there is no runtime content service, metadata supports interactive lists without MDX in the browser, tests enforce registry parity and standard Next.js output supports Vercel.
