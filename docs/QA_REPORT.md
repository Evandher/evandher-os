# Quality assurance — Personal OS workspace

Validation date: December 1, 2026 (America/Panama).

This report covers the **Personal OS — Engineering Workspace** redesign. The earlier presentation-led version is documented separately in [the historical baseline](QA_BASELINE.md). Scores from that earlier interface are not the current design’s scores.

Environment: Windows, Node.js 22.14.0, pnpm 10.20.0, Next.js 16.4.6, Playwright 1.65.1, Chromium 159 and Lighthouse 12.8.2. Checks used a local production build.

## Formatting

`pnpm format:check` passed. Source, tests, configuration and documentation follow Prettier formatting.

## Lint

`pnpm lint` passed with zero errors and zero warnings. No lint rules were disabled to conceal failures.

## Type checking

`pnpm typecheck` passed, including route type generation and strict `tsc --noEmit`.

## Unit tests

`pnpm test`: **15 passed in 2 files**. Existing schema, metadata, configuration and filtering tests remain. Sitemap expectations now include all **17 public content pages**, including the new `/stack` and `/architecture` routes.

## Production build

`pnpm build` passed and generated **23 static outputs**. Known project and lab detail routes remain generated at build time. No database or external runtime content dependency was introduced.

The missing `NEXT_PUBLIC_SITE_URL` still produces the expected metadataBase warning and localhost social-image fallback. Set the actual HTTPS origin and rebuild before publication; canonical URLs and sitemap entries are deliberately omitted until that real URL is configured.

## End-to-end tests

Final full run: **29 passed, 3 intentionally skipped, 0 failed** in 35.5 seconds.

The three skips are platform-specific or duplicate coverage: desktop skips the mobile-dialog scenario; mobile skips desktop sidebar collapse and the viewport sweep already covered by the desktop Chromium project.

Existing flows continue to pass: home rendering, navigation, combined project filters, empty states, command search, keyboard selection, theme persistence/system synchronization, honest contact configuration, résumé printing, real 404s, all public routes and internal links. No console errors, uncaught page errors or hydration errors were found in the public-route traversal.

New shell scenarios verify:

- Collapsing, reloading and expanding the sidebar with persisted preference.
- Keyboard tooltip visibility and Escape dismissal on the compact rail.
- Active navigation state after opening a project view.
- Dynamic project breadcrumbs.
- America/Panama time against a fixed UTC clock, including tick progression.
- Opening the single command palette from sidebar search, including mobile focus transfer.
- Mobile navigation focus containment across repeated Tab presses, Escape closure and focus return.
- The new System Architecture command and destination.

## Accessibility

axe scans passed across all **17 public content pages** and the command palette, in both dark/light themes and desktop/mobile profiles, using WCAG 2 A/AA, WCAG 2.1 AA and WCAG 2.2 AA tags.

The mobile dialog initially allowed the browser’s tab cycle to move beyond its last control. Explicit first/last focus handling was added to both dialogs. The focus-containment test then passed. Keyboard/mouse tooltips render outside the scrolling rail and dismiss with Escape.

Automated scans do not establish full WCAG conformance. No manual screen-reader audit or Firefox/WebKit run was performed.

## Responsive layout and visual review

The automated sweep detected no horizontal overflow at **360, 390, 768, 1024, 1440 and 1920px** across Overview, projects, about, experience, lab, contact, résumé, stack, architecture and representative detail pages.

Final screenshots were captured at all six widths. Additional desktop/mobile captures cover the secondary views, both themes, command palette, compact sidebar and mobile navigation. Representative screenshots were inspected for:

- Dashboard module hierarchy and readable text wrapping.
- Expanded sidebar, compact tablet rail and mobile dialog.
- Focus-triggered tooltips and light-theme controls.
- Project application identity and cover content.
- Detail reading surfaces, technical categories and print résumé.

Visual fixes included a real compact rail at tablet widths, a denser tablet capability grid, a fully visible Amirra cover and removal of unused space in its application module. The education profile explicitly retains its in-progress status. Eighty-three obsolete presentation-style rules were removed rather than leaving the previous navbar/hero/footer design dominant.

Final images are in ignored `.qa/workspace/`; the E2E viewport captures and HTML report are in `test-results/` and `playwright-report/`.

## Résumé print view

The E2E print action and print-media checks passed. A separate browser inspection confirmed that the sidebar, top bar, status bar and résumé toolbar all compute to `display: none` in print media, with no horizontal overflow. `.qa/workspace/resume-print.png` records this state. No downloadable PDF or external PDF service is simulated.

## Lighthouse

Final Overview measurements on the local production server:

| Metric                   | Mobile  | Desktop |
| ------------------------ | ------- | ------- |
| Performance              | **93**  | **100** |
| Accessibility            | **100** | **100** |
| Best Practices           | **100** | **100** |
| SEO                      | **100** | **100** |
| Largest Contentful Paint | 3.2 s   | 0.7 s   |
| Total Blocking Time      | 50 ms   | 0 ms    |
| Cumulative Layout Shift  | 0       | 0       |

These are local lab measurements of Overview only, not field data or deployed-site guarantees. **Mobile performance remains below the 95+ target.** That target is not reported as achieved. The final pass prioritizes the primary sans font, loads the mono font without an eager preload and removes obsolete presentation CSS. Further improvement needs focused production profiling rather than a claimed score.

Raw final reports:

- `.qa/workspace/lighthouse-mobile-final.report.html`
- `.qa/workspace/lighthouse-mobile-final.report.json`
- `.qa/workspace/lighthouse-desktop-final.report.html`
- `.qa/workspace/lighthouse-desktop-final.report.json`

## Dependency audit

`pnpm audit --prod --audit-level=moderate` completed on December 1 and reported **no known vulnerabilities**. No dependencies were added for the redesign. This reflects known advisories at execution time, not undiscovered defects.

## Implementation issues resolved

- Node’s ESM runner required a JSON import attribute for the real package-version import. The explicit `with { type: "json" }` keeps Next.js, TypeScript and browser test imports compatible.
- Native modal background inertness was complemented with explicit Tab/Shift+Tab wrapping.
- Mobile sidebar search now waits for navigation-dialog closure before opening the palette, preserving correct focus.
- Sidebar preference is applied before paint and synchronized through browser subscriptions.
- The local clock uses a deterministic server placeholder, avoiding hydration mismatches.
- Tablet layout and project cover clipping were corrected after screenshot inspection.

## Documentation and release limits

README, design system, architecture notes, content guide, roadmap, agent instructions, the portfolio case study and a new architectural decision record reflect the new direction. [The implementation plan](IMPLEMENTATION_PLAN.md) records the completed refactor and validation.

The hosted GitHub Actions workflow was not run, and no GitHub publication or Vercel deployment was performed. The source remains local. The application’s standard Next.js/Vercel deployment path is unchanged.

Owner configuration still needed: verified contact channels, real public HTTPS URL, any explicitly enabled availability, optional real résumé PDF and evidence for project sections marked pending documentation. Employment dates, certification status and unknown project outcomes were not invented.
