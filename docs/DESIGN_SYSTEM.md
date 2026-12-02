# Design system — Personal OS

The current direction is **Personal OS — Engineering Workspace**. It replaces the earlier Hybrid Professional visual direction. The experience is a browser-based personal engineering environment, with familiar routes inside persistent application chrome.

## Application shell

Desktop has a 242px graphite sidebar, 64px top bar, modular workspace and 30px status bar. The sidebar collapses to a 76px rail and remembers the preference locally. Tablets use that compact rail; mobile screens at 720px and below use a native navigation dialog. The top bar holds dynamic breadcrumbs, a command trigger and real Panama time. Navigation is grouped into Workspace, Engineering and Connect.

The status bar identifies static content, location and the actual package version. It never implies live infrastructure monitoring. No build time, uptime or operational health is fabricated. GitHub appears only when configured.

## Semantic tokens

`globals.css` owns the shared content/component foundation. `workspace.css` adds shell, module and responsive composition rules. Both use semantic tokens rather than per-page color copies.

| Token          | Dark value | Role                               |
| -------------- | ---------- | ---------------------------------- |
| `--background` | `#0C0D10`  | Workspace canvas                   |
| `--sidebar`    | `#101216`  | Persistent navigation              |
| `--surface`    | `#15171C`  | Content modules                    |
| `--elevated`   | `#20232A`  | Active/raised controls             |
| `--border`     | `#292D35`  | Fine separators                    |
| `--text`       | `#E8EAF0`  | Primary copy                       |
| `--muted`      | `#9CA3AF`  | Supporting copy                    |
| `--accent`     | `#8B9DBF`  | Selection, emphasis and focus      |
| `--success`    | `#73C99B`  | Explicitly configured availability |

Light mode overrides semantic tokens. Warm bakery and muted green finance covers remain conceptual project identities rather than status indicators. Radius is generally 9px for workspace modules and 5–6px for controls. Module gaps are 18–22px. Workspace gutters scale from 42px on wide displays to 16px on phones. Existing long-form typography and print tokens remain available.

## Typography

Locally bundled Latin variable subsets of Geist Sans and Geist Mono preserve the existing font identity. Prose and supporting module copy remain distinct from small monospaced technical metadata. Fluid headlines are contained within the identity module, not a full-width landing-page hero. UI density should remain readable; small metadata cannot carry the sole meaning of a control.

## Overview composition

The 12-column dashboard intentionally gives modules different visual weight:

- Identity spans eight columns alongside a four-column system profile on desktop.
- Six capabilities sit beside a smaller quick-actions module.
- Project applications use one prominent visual identity and three compact application records.
- Technology launchers and the documented professional record form a separate row.
- Lab notebooks use dashed separators and a quieter surface to distinguish exploration.

Only real project/notebook counts are shown, derived from content arrays. Professional records use supplied experience, education, study status and this portfolio project, with no invented chronology. Knowledge groups distinguish professional context, broader knowledge and current learning. There are no arbitrary proficiency percentages or fictional activity charts.

## Responsive behavior

- Wide desktop: expanded or user-collapsed navigation and a roomy modular grid.
- Compact desktop/tablet: 76px icon rail, keyboard/mouse tooltips and adapted module spans.
- Mobile: modal navigation, stacked modules, visible commands and a compact clock/status bar.

Shell breakpoint: 720px. Compact desktop breakpoint: 1100px. Dashboard refinements apply at 900px, 1250px and 1700px. Shared content styles retain their existing responsive rules. QA covers 360, 390, 768, 1024, 1440 and 1920px.

## Controls and accessibility

Sidebar links expose accessible names and active state in every layout. Rail tooltips appear on focus/hover and dismiss with Escape. Modal navigation and commands trap Tab/Shift+Tab, make the background inert and return focus when closed. Searching from the mobile sidebar closes it before opening the single palette. Native selects retain explicit labels and real reset behavior.

Theme controls expose pressed states. Sidebar and theme preferences apply before paint and synchronize across tabs. The local clock begins with a deterministic server placeholder, uses America/Panama and does not announce every tick to screen readers. Skip navigation, semantic headings and visible focus remain required.

## Motion and print

The shell persists during route changes. The route template adds a short translation-only Motion transition with asynchronously loaded features; content stays visible and text contrast remains constant. Reduced motion disables the transform. The résumé print view removes sidebar, top bar and status bar, preserves its A4 layout and retains browser PDF export.
