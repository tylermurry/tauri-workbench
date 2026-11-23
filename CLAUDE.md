# Working on the Workbench UI

Read [DESIGN.md](DESIGN.md) before implementing or reviewing a UI change. It is the complete Workbench design specification, including tokens, layout, component recipes, and interaction rules.

1. Find the relevant example in Design System → Kitchen Sink and inspect the wrappers in `src/components/ui`.
2. Compose shared controls with semantic tokens from `src/styles/themes.css`. Follow the wrappers' variants, slots, labeling, and Base UI trigger composition.
3. Keep the interface compact, preserve keyboard focus, and check both appearances at 1280×800 and 900×650.
4. Ask before adding another component library. Keep feature and demo state outside shared controls.

Run `bun run typecheck`, `bun run test`, and `bun run build` for frontend changes.
