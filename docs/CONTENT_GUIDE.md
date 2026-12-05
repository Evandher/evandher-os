# Content guide

Write professional English and confirmed facts. Never infer complete stacks or turn objectives into results. Missing evidence is omitted or pending documentation. Never publish client data, proprietary code or private infrastructure.

## Configuration

Edit `src/config/site.ts` for identity, verified channels, availability and PDF path. Availability defaults off. Place a real reviewed PDF under `public/assets/` before configuring a download. Printing works independently. Set the actual HTTPS origin in `NEXT_PUBLIC_SITE_URL` before launch.

Navigation groups are defined in that same configuration. New permanent views should be added there so sidebar, commands, breadcrumb labels and sitemap agree. Project/experiment breadcrumb labels come from their listing metadata. The version is read from `package.json`; do not add fictitious build information. Dashboard counts come from the project/notebook arrays. Professional record entries must remain grounded in the supplied profile, education and project data.

## Projects

1. Add metadata in `src/data/projects.ts`: slug, name, subtitle, description, category, technologies, status, cover. Schema enums live in `src/lib/content.ts`.
2. Use disciplines when specific frameworks are unknown; extend enums only when justified.
3. Add `src/content/projects/<slug>.mdx` and register it in `src/lib/mdx.ts`.
4. Reuse or add an original cover. Distinguish conceptual visuals from verified screenshots.
5. Configure repository/demo only for verified public URLs.
6. Update expected test counts and run `pnpm check` and `pnpm test:e2e`.

Required H2 headings: Overview, Problem statement, Objectives, Technical architecture, Technology stack, Engineering challenges, Key decisions, Implementation, Results, Lessons learned, Future improvements, Repository and demo.

State what evidence is missing. Statuses do not imply commercial release. MoneyFlow 2.0 remains planned. Shared metadata automatically updates cards, commands, filters, routes and SEO.

## Experiments and experience

Add lab metadata in `src/data/lab.ts`, MDX under `src/content/lab/` and a registry entry. Explain questions, evidence and notebook status; do not invent benchmarks, hardware or awards.

Edit professional history/education in `src/data/profile.ts`. Add dates only when confirmed. AWS Cloud Practitioner remains currently studying until earned. Technology groups describe knowledge, not equal professional proficiency.

## Release review

MDX is trusted executable repository content, not an upload format. Review it as code. Keep semantic headings and valid links. Verify contact channels, site URL, confidentiality, print output and metadata. Record actual checks. Publication requires authorization.

## Desktop application registration

Application metadata lives in `src/config/desktop.ts`, with shared navigation in `site.ts`. A new content application also needs an explicit entry in `src/app/apps/[...path]/page.tsx`. Project and notebook detail readers derive from listing metadata automatically. Readers remain noindex; public routes remain shareable. Keep iframe destinations and persisted routes allowlisted. Terminal commands must remain predefined portfolio actions.

## English and Spanish

Keep the English source and add Spanish presentation copy to `src/locales/es.json`. Preserve names, technologies, facts and pending-evidence qualifications. Use `Localized` around new component output, including client-rendered content, and avoid translating IDs, route paths, filter values or user input. Test both languages; verify accents, accessible labels, emails, document language and layout. Brand/product names and actual code remain unchanged.
