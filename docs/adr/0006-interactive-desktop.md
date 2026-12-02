# ADR 0006 — Interactive personal desktop

Status: Accepted. Supersedes the sidebar shell and no-terminal decision in ADR 0005.

## Context

The owner clarified that Evandher OS should simulate using an operating-system desktop, including independent windows. Existing content, public routes, metadata, filters and factual defaults remain valuable.

## Decision

Use a persistent custom window manager with desktop shortcuts, dock, launcher, guided terminal and Settings. Support move/resize, focus, snap, maximize, minimize/restore and close. Save only sanitized layout data locally. Use a single active full-stage app on phones.

Content applications embed explicit same-origin static reader documents, reusing the existing Server Component pages. This preserves independent app state without converting MDX to client components. Stable app DOM order prevents frame reloads on focus changes. Public routes remain shareable and server rendered; readers are noindex and excluded from the sitemap. X-Frame-Options becomes SAMEORIGIN.

The bridge verifies origin, registered source frame and exact known routes. Terminal accepts a small allowlist of portfolio commands without execution capabilities.

## Trade-offs

Independent documents add framework/runtime overhead per open content app and require explicit focus, theme and navigation bridging. More open apps consume more memory. Closing apps releases their session state. Cross-browser and screen-reader review remains necessary; historical Lighthouse scores do not apply to this desktop.
