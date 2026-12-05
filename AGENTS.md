# Working on Evandher OS

## Conventions and architecture

- pnpm 10.20.0, Node 22.14+, strict TypeScript. Keep the lockfile synchronized.
- No untyped `any`, suppressed lint or disabled type checks to conceal defects.
- Prettier formatting; ESLint must have zero warnings.
- Server Components by default; isolate browser APIs/state in Client Components.
- Identity/links: `src/config/site.ts`. Experience/education: `src/data/profile.ts`. Listings: `src/data`. Writing: `src/content`.
- Register MDX in server-only `src/lib/mdx.ts`. MDX is trusted code, never untrusted uploads.
- Semantic tokens belong in `globals.css`; maintain both themes, reduced motion and print styles.
- The current direction is Personal OS — Engineering Workspace. Preserve the interactive desktop, independent windows, dock, launcher, guided terminal and modular overview app; do not restore a traditional navbar/hero/footer hierarchy.
- Desktop styles live in `desktop.css`; content module styles live in `workspace.css`. Keep the shell outside route transitions. Navigation groups and route labels must come from central metadata.
- Version information must come from the package manifest. The clock uses America/Panama with a stable server snapshot. Never invent service health, build times or activity.
- Avoid artificial architectural layers, databases, authentication and external services.

## Content and security

- All visible content must support professional English and Spanish. Keep translations in `src/locales/es.json`, retain language-neutral routes/IDs/filter values and verify language synchronization across app documents.
- Never invent dates, metrics, employers, clients, certifications, project status or outcomes.
- Missing evidence must be omitted or marked pending documentation.
- MoneyFlow currently uses GeneXus/WorkWithPlus; its future rebuild is not delivered.
- AWS Cloud Practitioner is study in progress, not an earned certification.
- Keep personal projects, professional experience, experiments and plans distinct.
- Availability stays disabled until explicitly configured. Only verified channels and real downloads may render.
- No fake links, fake form success, decorative buttons or simulated telemetry.
- Never expose credentials, proprietary code, client data or private infrastructure.
- Public deployment and repository publication require user authorization.

## Testing and definition of done

- Run `pnpm check` after meaningful changes and `pnpm test:e2e` for route/UI/content changes.
- Update content-contract tests when adding entries; keep registry/files in sync.
- Verify keyboard navigation, mobile navigation, filters, themes and dialog focus.
- Verify saved window geometry, focus and stacking, move/resize/snap, minimize/restore/close, state retention inside apps, safe terminal commands and mobile app switching. Preserve dialog Tab/Shift+Tab wrapping, Escape and focus return.
- Check 360/390/768/1024/1440/1920px and inspect desktop/mobile screenshots.
- Preserve semantics, contrast, focus, skip link and reduced motion. Automated scans complement manual review.
- Maintain SEO and working links; configure a real public URL before launch.
- Keep documentation and QA results accurate. Never claim unexecuted checks.
- Preserve unrelated work; do not delete files without a valid reason.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
