# ADR 0004 — Validate on the server, interact with plain data

Status: Accepted

## Context

The first Lighthouse mobile audit scored 92 for performance. Inspection showed that command metadata imports also pulled runtime Zod validation into the browser. The full Motion feature set was loaded eagerly around the hero.

## Decision

Build command items on the server and pass serializable data to the header. Pass validated projects to the explorer and isolate filtering in a pure module with type-only schema imports. Load Motion DOM features asynchronously through LazyMotion and animate only the illustration, keeping the main text outside the animation boundary.

## Trade-offs

Server/client prop boundaries become explicit. Content validation still fails the build for invalid metadata, while the browser receives only data needed for interactions. An asynchronous animation feature chunk is loaded after the initial module. Performance improvements must be verified through measurement rather than inferred from bundle structure.
