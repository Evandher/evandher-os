# Evandher OS

A Personal OS — Engineering Workspace for Evandher Abad, Software Engineer based in Panama. An interactive desktop opens independent applications for projects, experience and engineering notebooks.

## Features

- Overview dashboard, about, projects, services, experience, technology stack, system architecture, lab, contact and print-ready résumé.
- Desktop icons, searchable application launcher and dock; move, resize, snap, maximize, minimize, restore and close windows.
- Live Panama clock, package version, guided terminal and desktop Settings.
- Four MDX project case studies and four experiment notebooks.
- Combined category, technology and status filters.
- Ctrl+K / Cmd+K command palette with keyboard navigation and focus management.
- Dark, light and system themes; saved window positions, open apps and minimized state.
- Responsive layouts, reduced motion, semantic landmarks and visible focus.
- Per-page metadata, generated social image, favicon, sitemap support and JSON-LD.
- Vitest, Playwright, axe accessibility checks and GitHub Actions.

## Stack

Next.js 16 App Router, React 19, strict TypeScript 5.9, Tailwind CSS 4, Motion, Lucide React, MDX, Zod and pnpm. Local Latin subsets of Geist Sans/Mono from Fontsource are loaded through `next/font/local`, avoiding third-party font requests. Resolved versions are in `pnpm-lock.yaml`. ESLint 9 and TypeScript 5.9 stay within the installed Next.js lint plugins’ compatibility ranges; upgrade these together when their peer ranges allow it.

## Local development

Requires Node.js 22.14+ (Node 22 recommended) and pnpm 10.20.0.

```powershell
corepack enable
pnpm install --frozen-lockfile
Copy-Item .env.example .env.local
pnpm dev
```

Open [localhost:3000](http://localhost:3000). No database, secret, account or external service is required.

## Scripts

| Script              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `pnpm dev`          | Development server                            |
| `pnpm build`        | Production build and static generation        |
| `pnpm start`        | Serve production output                       |
| `pnpm lint`         | ESLint with zero warnings                     |
| `pnpm typecheck`    | Route types and strict TypeScript             |
| `pnpm format`       | Format source and documentation               |
| `pnpm format:check` | Verify formatting                             |
| `pnpm test`         | Unit/content-contract tests                   |
| `pnpm test:e2e`     | Chromium desktop and mobile tests             |
| `pnpm check`        | Formatting, lint, types, unit tests and build |

## Repository structure

```text
src/
  app/                 Routes, metadata, errors, SEO resources
  components/
    interactive/       Browser interactions
    desktop/           Window manager, dock, launcher, terminal and app bridge
    projects/          Cards and conceptual covers
    sections/          Overview dashboard, shared sections and engineering map
    ui.tsx             Small UI primitives
  config/site.ts       Identity, links, availability, navigation, public URL
  content/{projects,lab}/  Long-form MDX
  data/                Listings, experience, education and technologies
  lib/                 Schemas, filtering, MDX registry, metadata
  styles/              Tokens, layouts, responsive and print styles
tests/{unit,e2e}/       Data, interaction, accessibility and viewport tests
docs/                  Architecture, design, content, roadmap, QA and ADRs
.github/workflows/     CI quality checks
```

Server Components are the default. Known project/lab routes are prerendered. A client desktop receives server-rendered content; MDX stays on the server. Allowlisted `/apps/*` readers preserve each application’s local state across focus and minimization. These readers are noindex and excluded from the sitemap. Public routes remain shareable. There is no database or remote CMS. See [architecture](docs/ARCHITECTURE.md) and the [redesign implementation plan](docs/IMPLEMENTATION_PLAN.md).

## Languages

The portfolio supports English and Spanish. The ES / EN selector appears in the menu bar and Settings. It uses the visitor’s browser language initially and remembers an explicit selection locally. Same-origin app documents synchronize changes without resetting windows or filters. English remains the static server-rendered baseline; this is a browser language preference, not separate locale URLs.

Spanish copy lives in `src/locales/es.json`. `Localized` translates React presentation text and accessible labels while preserving IDs, route paths, form values, component keys and handlers. Keep technical names/code and user-entered terminal commands unchanged. New display copy needs a dictionary entry; dynamic window/count labels use the patterns in `src/lib/i18n.ts`. Quote email subject/body also follow the selected language. Terminal commands accept English and Spanish aliases.

## Configuration and content

Edit `src/config/site.ts` for verified email, GitHub, LinkedIn, availability and an optional real résumé PDF path. Empty channels are omitted. The verified email receives service quote requests through a prefilled mailto link. Missing channels remain omitted, with no simulated form. Printing works without a PDF download.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS production origin before publishing. Without it, canonical URLs and sitemap entries are omitted rather than invented. Next.js may resolve social images against localhost during local builds; configure the real URL for production.

Experience and technical categories live in `src/data/profile.ts`. Listings live in `src/data/projects.ts` and `src/data/lab.ts`; MDX is registered in `src/lib/mdx.ts`. See [content guide](docs/CONTENT_GUIDE.md). Visible website copy is English. Illustrations are conceptual, not screenshots. Missing facts remain pending documentation; future work is marked planned.

## Testing

```powershell
pnpm check
pnpm exec playwright install chromium
pnpm test:e2e
```

E2E starts a production server on port 3000. Stop development servers on that port first. Tests cover all public routes, internal links, browser errors, 404s, filters, palette, theme persistence, contact and printing. axe scans all content readers and the Welcome, Terminal and Settings desktops in both themes. Window lifecycle, geometry, persistence, safe commands and frame theme synchronization are tested. Responsive checks cover 360/390/768/1024/1440/1920px and save screenshots in ignored `test-results/`.

Automated scans do not establish full WCAG compliance. See actual results and limits in [QA report](docs/QA_REPORT.md). Lighthouse targets are 95+, not claimed scores.

## Publish to GitHub

Review changes before publication. No repository has been published by this implementation.

```powershell
git status
git add .
git commit -m "feat: build Evandher OS portfolio"
# Create an empty GitHub repository; substitute its actual URL:
git remote add origin <your-repository-url>
git push -u origin main
```

If `origin` exists, inspect `git remote -v` and use it. Substitute the current branch name if different. Never commit `.env.local`, credentials or client information. CI runs on pull requests and pushes to `main`.

## Deploy to Vercel

1. Review content and configure verified contact channels.
2. Push reviewed source to your GitHub repository and import it in Vercel.
3. Select Next.js, Node.js 22 and this repository as project root.
4. Use `pnpm install --frozen-lockfile`, `pnpm build` and default output settings.
5. Set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS production origin. If the first deployment assigns the URL, add it and redeploy afterward.
6. Check production routes, canonical URLs, social preview, contacts, robots, sitemap and print preview. Measure production Lighthouse scores.

No custom domain or deployment is assumed. Standard Vercel Git integration can deploy later reviewed commits.

## Documentation and asset licenses

- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Content guide](docs/CONTENT_GUIDE.md)
- [Roadmap](docs/ROADMAP.md)
- [ADRs](docs/adr/0001-static-content-and-rendering.md)
- [Agent instructions](AGENTS.md)

Lucide uses ISC; Geist fonts use SIL OFL 1.1. Licenses are included in the packages. Cover illustrations are original CSS/SVG. No stock photography or copied product assets are used.
