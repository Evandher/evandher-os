# Architecture

## Desktop and rendering

Next.js App Router prerenders 21 public pages and 18 application readers. Server Components own profile content, MDX, metadata and validated listings. The root DesktopShell chooses the desktop or the minimal ApplicationDocument by route. The desktop stays outside the route transition template.

DesktopEnvironment manages one instance per application. A reducer holds window geometry, mode, minimized state and stacking order. Windows render in stable registry order; z-index reflects focus without moving iframe DOM nodes. Pointer capture handles dragging/resizing, with arrow-key handles as alternatives. Geometry is clamped to the available stage. Screens below 700px show only the active full-stage application.

Welcome, Terminal and Settings are local applications. Other apps load explicit same-origin `/apps/*` readers. The readers reuse the same Server Component pages and MDX registry, rather than fetching arbitrary URLs. Embedded documents retain filters and scroll when focus changes or windows minimize. Closing an app discards that session state. Reload restores window layout, not filters, scroll or terminal history.

## Routing and bridge

Public URLs remain shareable and contain server-rendered route content for the initial desktop window. Browser navigation opens the appropriate application. Overview has its own `/overview` route. Readers have noindex metadata, canonical public URLs when configured, and no sitemap entries. Explicit static paths reject unknown readers and detail slugs with 404.

Reader navigation and Ctrl/Cmd+K use postMessage. The parent verifies both event.origin and event.source against registered app frames. Destinations must match the exact known route allowlist. Internal links open the appropriate desktop app; HTTPS external links open separately. Trusted local pages are the only embedded content.

## Data and persistence

`config/site.ts` holds identity, navigation and verified contacts; `config/desktop.ts` defines apps. The root layout builds terminal profile data and commands on the server. Zod validates listing metadata; an explicit server-only MDX registry keeps executable content out of client bundles. No database, authentication or remote CMS is required.

`evandher-desktop-v1` stores only known app IDs/routes, finite geometry, allowed modes and minimized/active state. Restoration bounds entries and rejects malformed records, unknown routes and duplicates. Theme is stored separately. Browser storage failures leave the session usable. Terminal commands are a fixed allowlist, interpreted as text with no eval, shell, API or filesystem execution. In-memory history is limited to 50 entries.

## Focus, themes and printing

Native launcher and command dialogs provide modal focus containment, Escape and focus return. Active windows receive focus without displacing an already focused descendant. Layout menus dismiss on Escape/outside pointer interaction. The guided terminal receives input focus when activated. Theme changes synchronize into same-origin app documents through browser storage events; system preference changes are subscribed. The Panama clock uses America/Panama and a deterministic server placeholder.

The résumé prints from its reader document, excluding desktop chrome. Reduced motion disables route transforms. Local Geist font subsets avoid external font requests.

## Security and deployment

No secrets or writable API exists. Trusted MDX is reviewed as code. React escapes text and JSON-LD escapes `<`. X-Frame-Options SAMEORIGIN enables the local app readers while preventing cross-origin embedding. MIME sniffing and unnecessary device access remain disabled. A strict CSP with deliberate script hashes/nonces is deferred.

CI checks formatting, lint, types, units, build and Chromium E2E. Set a real HTTPS NEXT_PUBLIC_SITE_URL before publication. No public deployment or repository publication is authorized by the local redesign.

## Bilingual presentation

`LanguageProvider` resolves English/Spanish from `evandher-language` or browser preference and updates the document language. Native storage events synchronize app frames; a same-document event updates the desktop. Server snapshots remain deterministic. `Localized` maps presentation nodes through a reviewed local Spanish dictionary, keeping React ownership, element keys, callbacks, route paths and filter values intact. It does not mutate rendered DOM or call a translation service. Each interactive rendering boundary participates; Server Components and MDX stay server compiled. Code and user terminal input are excluded.

The same URLs support both languages; static metadata and server HTML retain English as their baseline. Translated UI appears when the desktop hydrates. This does not introduce Spanish-specific SEO routes or duplicate sitemap entries. Any future locale-specific indexing should be designed separately.
