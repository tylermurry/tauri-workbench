# Tauri Workbench

A Tauri 2 starter for compact desktop applications. Open **Foundations** for the palette and type scale. Under **Demos**, open **Kitchen Sink** to try desktop controls, menus, forms, overlays, data views, and status feedback in one place.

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

From a disposable copy, give Claude Code the **Connection Manager** prompt in [SPEC.md](SPEC.md). Verify that the generated screen uses existing controls and works at 1280×800 and 900×650 in both appearances. Compare the density, selected-row treatment, and inspector against the rules in DESIGN.md. Review the diff to confirm that the design specification and shared theme stayed intact.
