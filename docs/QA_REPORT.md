# Quality assurance — interactive desktop

## Bilingual update — December 4, 2026

Added English/Spanish presentation with 602 reviewed Spanish entries, ES / EN controls in the menu bar and Settings, browser-language default and persisted preference. App documents synchronize the language. Stable React keys, routes, filter values, callbacks and window state are preserved. Server Components and MDX remain server compiled; there is no external translation service.

`pnpm check` passed: Prettier, zero-warning ESLint, strict types, 23 unit tests in four files and production build (45 static outputs). The local public-origin metadata warning remains expected; Vercel already has its production origin configured.

Final `pnpm test:e2e`: 26 passed, two intentional mobile skips, zero failures, 54.9 seconds. New flows verify switching both ways, reload persistence, existing and newly opened frame synchronization, retained project filters and document identity, Spanish search/commands, translated quote recipient/subject/body, MDX and résumé qualifications. Existing English journeys still pass.

Axe WCAG scans passed in both languages and themes on desktop/mobile. Spanish scans cover Welcome, Settings, Terminal and all 18 content readers. The existing six-width sweep passed. Representative Spanish desktop/mobile screenshots in both themes were inspected; translated pages had no horizontal document overflow. A rendered-copy audit found only intentionally retained technical/product names after translation. No manual screen-reader or Firefox/WebKit audit was performed.

English is the static HTML/metadata baseline; the selected browser language applies at hydration. The same URLs serve both languages, with no additional locale URLs or duplicate sitemap entries. Names, code, user terminal input and language-neutral form values remain unchanged. Lighthouse was not rerun.

This update is local and has not been committed, pushed or deployed. The existing Vercel Git integration will deploy it after it is pushed to main.

## Services addition — December 3, 2026

Added `/services` and its noindex application reader, with eight icon cards, existing design tokens/components and a Request a quote mailto action addressed to the owner-confirmed email. Registered Services in the launcher, dock, command palette, Welcome links and sitemap. Profile positioning now uses Full Stack Software Engineer.

`pnpm check` passed: formatting, zero-warning lint, strict types, 20 unit tests and a production build with 45 static outputs (21 public pages and 18 readers plus generated resources). The expected unconfigured public-origin metadata warning remains.

`pnpm test:e2e`: 20 passed, two intentional mobile skips, zero failures. The new flow verifies Services opening from Welcome, eight offers, profile positioning, mailto recipient/subject/body and dock restoration. Existing journeys remain green. Axe includes Services in dark/light content scans for desktop and mobile. Responsive sweeps include Services at 360/390/768/1024/1440/1920px; desktop and phone screenshots were visually inspected. No email was sent; the CTA opens the visitor's configured email application.

React review: the page remains a Server Component, reuses existing UI and semantic tokens, uses stable card keys and decorative accessible icons, adds no effects/dependencies and does not ship service content through a new client boundary. No pricing, backend service or publication was added.

## Previous desktop baseline

Validation: December 1, 2026 (America/Panama), Windows, Node 22.14.0, pnpm 10.20.0, Next.js 16.4.6, Playwright 1.65.1. Checks used a local production build.

## Formatting, lint and types

`pnpm check` passed: Prettier, ESLint with zero warnings, route generation, strict TypeScript, unit tests and production build. No lint/type checks were suppressed.

## Unit tests

20 tests passed in three files. Coverage includes content contracts, configuration, sitemap, filtering, window lifecycle, layout clamping, sanitized restoration and safe terminal commands including shell/code/prototype-key input.

## Production build and routes

43 static outputs: 20 public pages, 17 noindex application readers and generated resources/not-found. Known detail/reader routes are generated at build time. Public sitemap entries exclude readers. Unknown routes and detail slugs return real 404s.

The missing public HTTPS origin still produces the expected metadataBase warning. Configure NEXT_PUBLIC_SITE_URL before publication; canonicals/sitemap entries are omitted until then.

## End-to-end checks

Final suite: 18 passed, two intentionally skipped, zero failed. Mobile skips desktop window geometry and the viewport sweep already covered by desktop Chromium.

Verified flows: Welcome links, launcher, palette shortcuts from inside app documents, keyboard command selection, route changes, independent Projects/Terminal state, combined filters/reset, safe terminal output, maximize/snap, keyboard move/resize, pointer drag, minimized restoration, close, saved layout reload, theme synchronization/persistence, show desktop/reset, résumé print action, readers/public routes/internal links and real 404 responses.

An initial direct-route load could finish the embedded document before React attached its load listener. A readiness check fixes that race. The terminal input now has an explicit accessible label. Mobile chrome hides desktop geometry controls, and native layout menus dismiss with Escape/outside pointer interaction.

## Accessibility

Chromium axe scans with WCAG 2 A/AA, 2.1 AA and 2.2 AA tags passed for all 17 content readers plus Welcome, Terminal and Settings desktops, in dark and light themes, on desktop and mobile profiles. This does not establish full WCAG compliance. No manual screen-reader audit or Firefox/WebKit validation was performed.

## Responsive and visual review

The automated sweep covers 360, 390, 768, 1024, 1440 and 1920px. Desktop and representative project/about/architecture/résumé readers fit without horizontal document overflow. Screenshots record all six desktop widths. Representative Welcome, overlapping applications and mobile Terminal captures were inspected. Phones show one app at a time; desktop windows retain independent geometry.

Ignored artifacts: `test-results/`, `playwright-report/`, `.qa/desktop-apps.png`, `.qa/desktop-mobile.png` and `.qa/desktop-home.png`.

## Performance and limits

Lighthouse was not rerun for the interactive desktop. Scores from the previous sidebar/dashboard interface are historical and do not apply. Multiple open content apps use independent documents and consume additional memory/runtime resources. Production performance, cross-browser behavior and screen-reader journeys remain to be measured/reviewed.

Window layout and theme persist. Filters, scroll and terminal history survive switching/minimization within the session; they are not restored across reload. Terminal history stays in memory and is capped at 50 entries. No system commands, filesystem access or arbitrary code execution exist.

No repository publication or deployment was performed.
