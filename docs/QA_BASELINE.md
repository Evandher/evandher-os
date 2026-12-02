> Historical baseline from November 30, 2026, before the Personal OS redesign. Current results are in QA_REPORT.md.

# Quality assurance report

Validation date: November 30, 2026 (America/Panama).

Environment: Windows, Node.js 22.14.0, pnpm 10.20.0, Next.js 16.4.6, Playwright 1.65.1, Chromium 159 and Lighthouse 12.8.2. These are local production-build checks, not a deployed-site audit.

## Formatting

`pnpm format:check` passed. Prettier covers source, configuration, tests and documentation.

## Lint

`pnpm lint` passed with zero errors and zero warnings. ESLint 9.39.1 is selected to remain within the installed lint plugins’ peer ranges. npm marks that older major deprecated; upgrading is tracked together with plugin compatibility.

## Type checking

`pnpm typecheck` passed: route type generation followed by strict `tsc --noEmit`.

## Unit tests

`pnpm test` passed: **15 tests in 2 files**. Coverage includes metadata schemas, duplicate/unsafe slugs, MDX registry parity, case-study sections, combined filters, immutability, contact validation, HTTPS origin handling, canonical metadata, sitemap and robots configuration.

## Production build

`pnpm build` passed. Next.js generated **21 static outputs**, including all 15 public content pages, not-found and SEO resources. All known project and lab detail routes are prerendered.

The build warns that `metadataBase` is absent and uses localhost for social images. This is expected with the supplied configuration: no real public URL was provided. Before publishing, set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS production origin and rebuild. Canonicals and sitemap entries are deliberately omitted until configured.

## End-to-end tests

Final `pnpm test:e2e` run: **23 passed, 1 intentionally skipped, 0 failed** in 32.9 seconds. The skipped case duplicates the six-width viewport sweep in the mobile project; the desktop Chromium project already checks every requested width.

Verified flows:

- Home rendering and navigation to selected work.
- Desktop navigation and mobile menu navigation/closure.
- Combined category/technology/status filtering, empty state and reset.
- Command shortcut, search, arrow navigation, Enter, Escape and focus restoration.
- Persistent light/dark preference, palette theme command and OS-following system theme.
- Configured-contact behavior, no fake form and no empty/placeholder links.
- Résumé print action and print-media visibility.
- Real HTTP 404 responses for unknown routes and unknown content slugs.
- Every public content route, one H1 per page and successful internal link responses.
- No console errors, uncaught page errors or hydration errors on the checked public-route traversal.
- Case-study structure and experiment notebook details.

## Automated accessibility

axe 4.14.1 scans passed on all 15 public content pages and the command palette in **dark and light themes**, under desktop and mobile profiles. Tags include WCAG 2 A/AA, WCAG 2.1 AA and WCAG 2.2 AA. No violations were reported by these scans.

Keyboard interaction, dialog focus entry/return, Escape behavior and print-media visibility were exercised in browser tests. Automated scans are not a declaration of full WCAG conformance. Manual screen-reader testing and Firefox/WebKit checks were not performed.

## Responsive and visual review

No horizontal overflow was detected at **360, 390, 768, 1024, 1440 and 1920px** across the home, project listing, about, experience, lab, contact, résumé and representative project/experiment detail pages.

Full-page home screenshots were captured at all six widths by the E2E suite. A separate local QA pass captured all 15 public pages at 390px and 1440px, plus light-mode home and palette states. Additional viewport screenshots show the final hero at both widths.

Representative screenshots were visually inspected for home, about, selected work, professional experience, lab, contact, résumé, project details, experiment details and the light command palette. Final desktop/mobile hero captures were inspected after the font optimization. Layout, text wrapping, spacing and the distinctions between professional content, personal projects and experiments were reviewed.

Artifacts are local and ignored by Git:

- `.qa/screenshots/` — page and hero screenshots.
- `test-results/` — viewport screenshots and test artifacts.
- `playwright-report/index.html` — browser test report.

## Lighthouse performance

Final homepage measurements against `http://127.0.0.1:3000`, using the production server and default Lighthouse mobile simulation / desktop preset:

| Metric                   | Mobile  | Desktop |
| ------------------------ | ------- | ------- |
| Performance              | **95**  | **100** |
| Accessibility            | **100** | **100** |
| Best Practices           | **100** | **100** |
| SEO                      | **100** | **100** |
| Largest Contentful Paint | 2.9 s   | 0.7 s   |
| Total Blocking Time      | 80 ms   | 0 ms    |
| Cumulative Layout Shift  | 0       | 0       |

These are single local laboratory runs, not field measurements or guarantees for a future deployment. Only the homepage received Lighthouse scoring. Public-domain canonical/indexing configuration still needs completion despite the local SEO score.

Raw HTML/JSON reports:

- `.qa/lighthouse-mobile-final.report.html`
- `.qa/lighthouse-mobile-final.report.json`
- `.qa/lighthouse-desktop-final.report.html`
- `.qa/lighthouse-desktop-final.report.json`

The first mobile audit scored 92. Separating server-side validation from client data and loading Motion features asynchronously reduced script transfer from **231,688 to 201,774 bytes**. Replacing full-character-set font assets with local Latin subsets reduced font transfer from **141,638 to 53,464 bytes**, bringing the final mobile score to 95. Animation was moved away from the primary text and changed to translation so opacity never reduces text contrast.

## SEO resources and HTTP headers

Direct local requests returned HTTP 200 with the expected content types for `/robots.txt`, `/sitemap.xml`, `/icon.svg` and `/opengraph-image`. The generated social image is a real PNG. Responses include `X-Frame-Options: DENY`; the configuration also sets MIME-sniffing, referrer and device-permission headers.

Unit tests verify that a configured HTTPS origin generates all 15 unique sitemap URLs and matching canonical metadata. No custom domain is invented.

## Dependency audit

`pnpm audit --prod --audit-level=moderate` completed after the final font dependency change and reported **no known vulnerabilities**. This reflects registry advisories at execution time, not a guarantee against undiscovered defects.

## Issues found and resolved

1. Sandbox-restricted npm/browser downloads required approved network execution; Next.js compilation also needed execution outside the isolated process environment. The resulting production build succeeded.
2. The newest TypeScript/ESLint majors exceeded lint plugin peer ranges. Compatible versions were selected without disabling checks.
3. The installed Lucide version no longer exports the old brand icon names. Available engineering/work icons and text labels replaced them.
4. Filter labels were made explicit through IDs and `aria-labelledby`, fixing exact-label browser interaction.
5. Light-theme decorative cover labels lacked contrast. Their opacity was corrected.
6. A fade could temporarily reduce light-theme text contrast. Translation-only motion preserves contrast throughout the transition.
7. Client imports initially included runtime content validation. Server-generated command/project props now keep Zod outside interactive bundles.
8. Full font character sets cost more than the English/Latin content required. Local variable Latin subsets retain the design with smaller downloads.

## CI and deployment limits

The GitHub Actions workflow is configured with frozen dependency installation, formatting, lint, types, unit tests, build and Chromium E2E. Its action versions were checked against official repositories. **The hosted workflow itself was not executed**, because this work was not pushed to GitHub.

No GitHub publication, Vercel deployment, custom domain setup or production field measurement was performed. The repository remains local on `main`. README contains the publication and deployment steps.

## Owner data still needed

- Verified email, GitHub and LinkedIn URLs.
- Actual HTTPS production URL.
- Explicit choice to enable job availability, if desired.
- Employment dates, only if the owner wants to publish them.
- Verified project stacks, release/implementation details, screenshots, repository/demo links and outcome evidence.
- Optional real résumé PDF if a download is desired; browser printing already works.

Current case studies clearly mark unknown evidence pending documentation. Planned projects and study-in-progress credentials are not presented as delivered work or earned qualifications.
