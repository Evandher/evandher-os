# Architecture

## Rendering and components

App Router uses Server Components for routes, shared sections, MDX and SEO. Known slugs use `generateStaticParams`; `dynamicParams = false` returns 404 for unknown content. Error/global-error/not-found boundaries provide recovery. Standard Next.js output supports Vercel and metadata images without static-export restrictions.

`layout/` holds the persistent Personal OS shell; `sections/` holds the modular overview and shared content; `projects/` holds cards/covers; `interactive/` holds browser behavior; `ui.tsx` holds small primitives. Server-rendered route content is passed as children to the client shell, keeping long-form MDX on the server. The shell sits outside `app/template.tsx` so it survives client navigation.

Navigation is grouped centrally into Workspace, Engineering and Connect. It powers sidebar links, command items, breadcrumb labels and static sitemap entries. `/stack` categorizes knowledge and learning; `/architecture` documents the implementation of this application, not unverified architectures of other projects.

## Content and configuration

Zod validates listing metadata at build/module evaluation time. Shared arrays drive cards, filters, commands, routes and SEO; slug validation catches duplicates. Local MDX compiles through `@next/mdx` with an explicit server-only registry. Tests verify registry/file parity and case-study headings.

The explicit registry requires a code edit for new content but keeps builds predictable. Metadata is separate from writing so filters do not ship MDX. No database or remote CMS exists.

The root layout builds validated navigation commands on the server and passes plain data into the header. The project explorer also receives validated listing data as props. Its pure filtering module imports schemas only as erased types. This boundary keeps Zod and metadata validation out of browser bundles.

`site.ts` holds identity, contacts, availability, navigation, PDF path and public URL validation; `profile.ts` holds professional data. Empty contacts do not render; invalid configuration fails validation. `NEXT_PUBLIC_SITE_URL` must be an HTTPS origin. Without it, canonicals and sitemap entries are omitted.

## Interactions

Native modal dialogs supply background inertness for commands and mobile navigation. An explicit Tab/Shift+Tab boundary complements native focus handling. The command combobox supports arrows, Enter, Escape and focus restoration. Mobile navigation closes on route selection or Escape. Its search shortcut transfers focus to the single global command palette only after the navigation dialog closes.

A synchronous head script applies theme and sidebar preference before paint. Browser subscriptions synchronize storage, controls and OS preference. Server and initial client snapshots use deterministic defaults; storage failures still allow session interactions. The Panama clock uses a deterministic server snapshot and a client subscription, avoiding hydration mismatches. It uses `America/Panama` explicitly and has no live-region announcements on each tick.

Desktop navigation expands or collapses with a persisted preference. Tablets use a compact icon rail; keyboard/mouse tooltips render through a portal and dismiss with Escape. Mobile navigation is an accessible dialog. Version information comes from the real package manifest. Static-content labels describe rendering mode and do not claim service health or uptime.

## Performance and security

Static content avoids runtime fetching. `next/font/local` bundles the Latin variable subsets of Geist Sans/Mono from Fontsource, reducing the cost of full-character-set fonts and avoiding remote font calls. Lightweight CSS/SVG covers have predictable dimensions. MDX stays out of interactive bundles; framework routes split code. There are no analytics or trackers. Optimize further from measured production performance.

Motion uses `LazyMotion` with an asynchronously loaded DOM feature bundle. A route template applies a short translation-only transition, keeping content visible and preserving contrast throughout. The shell remains fixed outside that transition. Reduced motion disables transforms.

No secrets, authentication or writable API exists. Headers disable framing, MIME sniffing and unnecessary device access. Trusted MDX is reviewed as code. React escapes text; JSON-LD escapes `<`. A restrictive CSP requires deliberate nonce/hash handling for Next.js and the theme script and is deferred.

CI installs from the frozen lockfile, checks formatting/lint/types/unit tests, builds and runs Chromium E2E. Vercel uses the standard Next.js preset and Node 22. Publication requires owner authorization.
