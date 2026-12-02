# Quality assurance — interactive desktop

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
