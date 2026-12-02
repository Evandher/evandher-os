# ADR 0005 — Persistent Personal OS engineering workspace

Status: Superseded by [ADR 0006](0006-interactive-desktop.md). Supersedes the presentation-led shell and mobile disclosure portions of ADR 0002, and the illustration-only animation placement in ADR 0004.

## Context

The design direction changed from Hybrid Professional + Personal OS to Personal OS — Engineering Workspace. The existing routes, content model, interactions, tests and deployment architecture remain applicable. Reinitializing the project would discard useful verified work.

## Decision

Replace the traditional navbar/hero/footer hierarchy with a persistent application shell: grouped sidebar, contextual top bar, server-rendered main view and a discreet status bar. Rebuild Overview as asymmetric modules for identity, system profile, capabilities, project applications, technical knowledge, documented professional record, lab and real quick actions.

Keep navigation groups, profile data and the package version centralized. Add technology-stack and system-architecture views with real content. Keep sidebar/theme preferences in local storage, apply them before paint and synchronize preference changes across tabs. Use a native mobile dialog with explicit focus wrapping; use accessible portal tooltips on the compact rail. Generate the Panama clock only on the client after a stable server placeholder.

## Trade-offs

The persistent shell is a client boundary, but it receives validated plain data and server-rendered children; MDX and Zod remain outside its browser dependencies. The shell requires more layout CSS than a traditional portfolio. Tablet and mobile need distinct navigation behaviors. Motion is confined to route translation without opacity changes, preserving text contrast. Status information identifies static content and the real package version rather than inventing operational health or build telemetry.

No terminal is added: conventional navigation and commands cover the required interactions without adding a second command language.
