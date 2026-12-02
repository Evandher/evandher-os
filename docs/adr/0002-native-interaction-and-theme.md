# ADR 0002 — Native interactions and pre-paint theme

Status: Accepted

## Decision

Use native dialog/combobox/listbox for commands and semantic disclosure for mobile navigation. A synchronous head script applies persisted theme; subscriptions synchronize OS and storage changes.

## Trade-offs

Requires modern dialog support. A restrictive CSP will need script hashes/nonces. Server content stays independent of theme storage, preserving hydration stability. Reduced motion remains respected.
