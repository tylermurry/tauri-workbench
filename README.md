# Tauri Workbench

A Tauri 2 starter for compact desktop applications. Open **Welcome → Getting started** for setup and first steps. **Design System** contains the palette, type scale, and Kitchen Sink demos for desktop controls, menus, forms, overlays, data views, and status feedback.

Workbench opens directly to Getting started. Collapse the left panel to an icon rail, toggle the right panel and bottom dock from the toolbar, or try **Split view** in Kitchen Sink.

<img width="1468" height="1067" alt="image" src="https://github.com/user-attachments/assets/01ecbdab-7541-4b02-9fe3-82dfed0805c7" />

## Design specification

[DESIGN.md](DESIGN.md) is the complete design reference. It covers light and dark tokens, desktop density, layout, component choices, interaction states, and a reusable prompt for new screens. [CLAUDE.md](CLAUDE.md) points Claude Code to the spec and repository conventions.

## Run locally

Install Bun 1.3.14, Node 22.12 or later, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your platform.

```sh
bun install --frozen-lockfile
bun run tauri dev
```

Use `bun run dev` to preview the same interface in a browser. Run `bun run typecheck`, `bun run test`, and `bun run build` for frontend checks. Run `bun run tauri build` to create the platform's standard release bundle.

## Reuse the starter

1. Clone or copy the source. On GitHub, you can use **Use this template** once the source repository is marked as a template.
2. Keep `src/components/ui`, `src/styles/themes.css`, the shared styles and appearance helpers, `DESIGN.md`, and `CLAUDE.md`.
3. Replace `src/app/App.tsx` and its navigation with your application. Remove the demo and foundation pages in `src/pages` and update the page layout rules in `src/styles/layout.css` to fit your application.
4. Update the Tauri identifier, product name, and icons under `src-tauri` for your app.
5. Ask Claude Code to build your first screen using the local components and design instructions.

## Design-system experiment

In a disposable clone or copy, run `bun install --frozen-lockfile`. Open Claude Code in that directory and paste this prompt.

```text
Build a Connection Manager screen in Tauri Workbench. Read DESIGN.md and
CLAUDE.md first. Use Kitchen Sink as a reference and compose the existing
controls in src/components/ui with the existing semantic theme tokens.
Keep DESIGN.md and src/styles/themes.css intact.

Add a Connection Manager entry under Design System. In the workspace, show a compact
list of sample connections with a name, type, and readable status. Add a
search field that filters by name or host and a primary New connection button.
Show an empty state with a way to clear the search when no connections match.

Selecting a connection opens its details in the right panel. Let users edit
the name, type, host, and port, and save or cancel. Validate the required fields
and show errors next to the relevant inputs. Keep the actions reachable while
the details scroll. Use in-memory sample data for the list and edits.

Apply the selected-row treatment from DESIGN.md across the entire row and
preserve it on hover. Keep selection and editing usable with a keyboard.
Check light and dark appearances at 1280×800 and 900×650. Run
bun run typecheck, bun run test, and bun run build. Report what you verified.
```

1. Run `bun run tauri dev` and open **Design System → Connection Manager**.
2. In both light and dark appearances, check the screen at 1280×800 and 900×650. Compare list density, selected-row styling, and inspector spacing with [DESIGN.md](DESIGN.md). Check that the primary action and inspector controls stay reachable at the smaller size.
3. Use the keyboard to select a row and edit its details. Try saving with a required field blank, then fix it and save. Create a connection, cancel an edit, and search for a term with no matches to check recovery.
4. Run `git status --short` and review `git diff` and any new files. Confirm the screen uses existing controls and that `DESIGN.md` and `src/styles/themes.css` are unchanged.
