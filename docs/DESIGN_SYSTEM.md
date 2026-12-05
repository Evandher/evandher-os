# Design system — interactive desktop

## Direction

Evandher OS is a usable personal desktop in the browser. A quiet graphite canvas, original typographic wallpaper, restrained app colors and fine window chrome keep the engineering work central. This supersedes the sidebar dashboard shell; the modular dashboard remains an Overview application.

## Desktop composition

A 46px menu bar holds identity, applications, current app, real Panama time, Settings and commands. Six desktop shortcuts expose the core content. The Welcome app introduces the engineer with real links to Projects and About. Independent windows cascade above the wallpaper; a dock indicates running, active and minimized applications. Additional running apps join the dock.

Windows have a title, keyboard move handle, layout menu, minimize/maximize/close controls and a southeast resize handle. Double-clicking the titlebar toggles maximization. Snap left/right and restore are available through the layout menu. Content readers include route context, reload and a direct public link.

The launcher searches app names/descriptions. Terminal provides help, profile, content commands, history recall and clear. Settings exposes theme, show desktop and reset layout. Every control changes actual state; no operational health or fabricated telemetry is displayed.

## Tokens and typography

`globals.css` owns semantic colors and shared primitives. `workspace.css` styles content modules. `desktop.css` defines wallpaper, window chrome, dock, local applications and responsive behavior. Dark and light themes share semantic tokens: background, surface, elevated, border, text, muted, accent and success. Project colors communicate identity rather than unverified release status.

Locally bundled Geist Sans and Mono distinguish prose from technical metadata. Content remains professional English. Small labels supplement accessible control names. Conceptual project covers remain clearly distinguished from screenshots.

## Responsive and input behavior

At 700px and above, windows move and resize within the available desktop stage. Below 700px, only the active app fills that stage; dock switching and minimize/close remain available. Drag, resize, layout and maximize controls are hidden on phones. The dock scrolls when many apps are open. Content readers use their own responsive document width.

Keyboard move/resize handles use arrow keys in 16px steps. Ctrl/Cmd+K works inside app documents as well as the desktop. Native dialogs trap Tab/Shift+Tab and close on Escape. Focus, accessible names, skip navigation, semantic headings, theme pressed states and visible focus are required.

## Persistence and motion

Window geometry, open apps, layout modes and minimized state persist locally. Filters, scroll and terminal history survive switching/minimization within the current session but are not saved across reload. Reset clears the desktop layout. Theme synchronizes across open readers. Route transitions respect reduced motion; window gestures track the pointer directly.

Résumé printing takes place inside its document and removes interface controls. QA target widths are 360, 390, 768, 1024, 1440 and 1920px.

## Language controls

The menu bar and Settings expose ES / EN with language names and pressed states. Translation uses the existing tokens and typography; longer Spanish text wraps within the same window layouts. Language changes preserve open windows, filters and current routes. Technical names and user input remain unchanged. Review both themes and phone layouts when editing either language.
