# Personal OS redesign implementation plan

Direction: **Personal OS — Engineering Workspace**. This replaces the earlier Hybrid Professional visual direction while preserving the technical foundation.

## Completed implementation

1. Inspect the existing repository and retain validated profile data, MDX, routes, schemas, filters, themes, print résumé and CI.
2. Replace the traditional header/footer with a persistent grouped sidebar, top bar, main view and status bar.
3. Build the Overview dashboard with identity, system profile, six capabilities, project applications, technology ecosystem, professional record, lab and functional quick actions.
4. Adapt secondary views through shared shell styling and add real `/stack` and `/architecture` pages.
5. Implement persisted sidebar preference, dynamic breadcrumbs, a real Panama clock, compact-rail tooltips and modal mobile navigation.
6. Extend tests for sidebar persistence, route context, timezone, modal focus, sidebar search, new routes and sitemap coverage.
7. Update design documentation, architecture notes and the portfolio’s own case study.

## Final verification

- Completed: formatting, lint, strict types, 15 unit tests and production build after visual fixes.
- Completed: 29 E2E tests passed, with three platform-specific/duplicate cases intentionally skipped; axe scans passed in both themes.
- Completed: desktop/tablet/mobile visual review and overflow checks at all six required viewport widths.
- Completed: Lighthouse measurements for Overview. Mobile performance is 93 (below the 95 target); desktop is 100. Both received 100 for accessibility, best practices and SEO. The remaining mobile performance gap is tracked in the roadmap.

Publication and external deployment remain outside the authorized local redesign.
