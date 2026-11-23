---
version: alpha
name: Workbench
description: >-
  A compact desktop design system for tools used in long sessions. Cool neutral
  surfaces separate the operating context from the work. Small controls, familiar
  symbols, and a restrained blue accent make location, selection, and available
  actions easy to scan.
colors:
  background: "#191b20"
  sidebar: "#1e2128"
  card: "#232730"
  secondary: "#2c313c"
  popover: "#272c36"
  muted: "#292e38"
  hover: "#323947"
  foreground: "#e9edf5"
  secondary-foreground: "#b0bacb"
  muted-foreground: "#929fb4"
  border: "#2a2f3a"
  input: "#383f4e"
  field: "#1c2028"
  primary: "#84a7ff"
  primary-hover: "#a0bdff"
  primary-foreground: "#101b34"
  accent: "#2d3c5d"
  accent-foreground: "#c7d7ff"
  ring: "#99b8ff"
  destructive: "#ff9c9e"
  danger-surface: "#492d37"
  success: "#81d4b4"
  success-surface: "#253d38"
  warning: "#edbd80"
  warning-surface: "#44372c"
  scrim: "#0c111bb0"
  light-background: "#edf0f5"
  light-sidebar: "#e9edf4"
  light-card: "#fbfcff"
  light-secondary: "#e8edf5"
  light-popover: "#ffffff"
  light-muted: "#eff2f8"
  light-hover: "#e4eaf4"
  light-foreground: "#222c3f"
  light-secondary-foreground: "#4e5d74"
  light-muted-foreground: "#5d6b83"
  light-border: "#dfe5ef"
  light-input: "#cbd4e3"
  light-field: "#ffffff"
  light-primary: "#285bc4"
  light-primary-hover: "#204caa"
  light-primary-foreground: "#ffffff"
  light-accent: "#e1eaff"
  light-accent-foreground: "#244c9e"
  light-ring: "#3462ca"
  light-destructive: "#a32a3d"
  light-danger-surface: "#fae5e8"
  light-success: "#176451"
  light-success-surface: "#dcf1e9"
  light-warning: "#775019"
  light-warning-surface: "#f6ead6"
  light-scrim: "#1d2c4966"
typography:
  page-title: {fontFamily: Inter, fontSize: 20px, fontWeight: 650, lineHeight: 1.3, letterSpacing: -0.025em}
  dialog-title: {fontFamily: Inter, fontSize: 17px, fontWeight: 650, lineHeight: 1.3}
  section-title: {fontFamily: Inter, fontSize: 14px, fontWeight: 650, lineHeight: 1.3}
  subsection: {fontFamily: Inter, fontSize: 13px, fontWeight: 650, lineHeight: 1.3}
  body: {fontFamily: Inter, fontSize: 13px, fontWeight: 400, lineHeight: 1.5}
  control: {fontFamily: Inter, fontSize: 13px, fontWeight: 550, lineHeight: 1.5}
  label: {fontFamily: Inter, fontSize: 12px, fontWeight: 550, lineHeight: 1.5}
  navigation: {fontFamily: Inter, fontSize: 12px, fontWeight: 500, lineHeight: 1.5}
  metadata: {fontFamily: Inter, fontSize: 11px, fontWeight: 400, lineHeight: 1.5}
  group-label: {fontFamily: Inter, fontSize: 10px, fontWeight: 700, lineHeight: 1.3, letterSpacing: 0.07em}
  code: {fontFamily: JetBrains Mono, fontSize: 12px, fontWeight: 400, lineHeight: 1.7}
rounded:
  checkbox: 4px
  control: 5px
  panel: 8px
  full: 9999px
spacing:
  adjacent: 4px
  related: 8px
  inset: 12px
  section: 16px
  pane: 24px
  page: 32px
  control: 32px
  control-compact: 26px
  navigation-row: 30px
  toolbar: 48px
  status-bar: 27px
  sidebar: 220px
  sidebar-compact: 188px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
  button-outline:
    backgroundColor: "{colors.field}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
  field:
    backgroundColor: "{colors.field}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
  selected-row:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    typography: "{typography.navigation}"
    rounded: "{rounded.control}"
  overlay:
    backgroundColor: "{colors.popover}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.panel}"
  panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.panel}"
---

# Workbench design specification

Read this file before building or changing a Workbench interface. It defines the visual language, layout, interaction rules, and component choices for a compact Tauri desktop application. [CLAUDE.md](CLAUDE.md) is the entry point for Claude Code. [README.md](README.md) covers the starter and includes a worked example prompt.

The front matter records the design tokens in a format an agent can scan. Runtime values come from [themes.css](src/styles/themes.css). [globals.css](src/styles/globals.css) maps those values into Tailwind, [components.css](src/styles/components.css) defines shared control styles, and [layout.css](src/styles/layout.css) implements the explorer shell. Resolve discrepancies against the running styles before changing a value.

## Overview

Workbench combines the pane grouping and scanability of desktop IDEs with a restrained interface that stays legible in long sessions. Its visual identity comes from cool neutral surfaces, narrow borders, compact controls, and blue reserved for action, selection, and focus. The design borrows principles of density and restraint from JetBrains Islands and Linear. The token and prose structure follows the approach used by getdesign.md. [JetBrains UI guidelines](https://plugins.jetbrains.com/docs/intellij/ui-guidelines-welcome.html) · [Linear design analysis](https://getdesign.md/linear.app/design-md) · [DESIGN.md format](https://getdesign.md/what-is-design-md)

- Give the current location, selected object, and available primary action distinct visual treatments.
- Keep the work surface quiet. Use subtle shifts in background and 1px rules to show how adjacent panes relate.
- Align titles, labels, controls, and column text to predictable edges. Use spacing and weight for hierarchy before adding color.
- Put frequent actions close to the affected content. Use menus for secondary commands and dialogs for decisions that need focused attention.
- Use real labels and data in demonstrations. Show how a component behaves under normal use, including recovery states where they matter.

## Colors

The YAML defines Dark as the base palette and records matching Light roles with the `light-` prefix. In UI code, use the unprefixed CSS variable in either appearance. Switch theme at the root so component trees and their portal content inherit the same palette.

| Role | CSS tokens | Application |
| --- | --- | --- |
| Window canvas | `--background` | The continuous surface behind the toolbar, pane gutters, and status bar. |
| Secondary pane | `--sidebar` | Navigation rail, inspectors, and catalog example wells. |
| Work surface | `--card`, `--foreground` | Main pane and table surface. |
| Raised surface | `--popover`, `--foreground` | Dialogs, menus, popovers, tooltips, and toasts. |
| Input surface | `--field`, `--input` | Editable controls and outlined actions. |
| Neutral fills | `--secondary`, `--muted`, `--hover` | Secondary actions, quiet support surfaces, and neutral hover. |
| Text hierarchy | `--foreground`, `--secondary-foreground`, `--muted-foreground` | Primary content, control labels, and supplemental metadata. |
| Structure | `--border` | Panel outlines, dividers, table rules, and quiet separation. |
| Primary action | `--primary`, `--primary-hover`, `--primary-foreground` | Primary control fill and label. Use `--primary` for links and active indicators. |
| Selection | `--accent`, `--accent-foreground` | Selected rows, pressed options, highlighted menu items, and text selection. |
| Keyboard focus | `--ring` | Visible 2px focus outline with 2px clearance. |
| Success | `--success`, `--success-surface` | Completed states and positive confirmation. |
| Warning | `--warning`, `--warning-surface` | Review, caution, or degraded operation. |
| Error or destructive action | `--destructive`, `--danger-surface` | Invalid fields, repairable failures, blocked states, and irreversible actions. |

Use paired status text and fill. Put a readable label on every meaningful status. Use `border-border` for a container and `border-input` for an editable boundary. Treat `--primary-hover` as part of the primary button pair. Retain selection colors when a selected row is hovered. When a light pane has the same apparent brightness as an adjacent surface, keep the divider so the boundary still reads.

## Typography

Workbench uses the Inter/system UI stack for the interface and the JetBrains Mono/SF Mono/Consolas stack for technical text. The stacks are defined in CSS. System fallbacks are expected when the preferred fonts are absent.

| Use | Size and weight | Treatment |
| --- | --- | --- |
| Page heading | 20px / 650 | One per view. Use the object, location, or component name. |
| Dialog heading | 17px / 650 | Name the action or place the decision in context. |
| Section heading | 14px / 650 | Use for meaningful groups inside a view. |
| Subsection heading | 13px / 650 | Use for small nested areas, form sections, and inspector groups. |
| Body | 13px / 400 | Use 1.5 line height for descriptions and general UI text. |
| Controls | 13px / 550 | Use sentence case and short verbs. Compact controls use 12px. |
| Field label | 12px / 550 | Use secondary text. Keep the label visible after entry. |
| Navigation | 12px / 500 | Use the same weight for the active row. |
| Metadata | 11px / 400 | Use for status-bar information, timestamps, and minor details. |
| Sidebar group | 10px / 700 | Use uppercase and 0.07em tracking for topic labels. |
| Code and keys | 12px / 400 | Use monospace for shortcuts, paths, literal code, and IDs. |

Use sentence case for actions, headings, messages, and form labels. Prefer “Save changes” or “Reconnect” when the user can anticipate the result. Write status text as short, specific phrases. Wrap descriptions and important values. For a dense row, truncate a long display value only when the complete value is available nearby, in an inspector, or on focus and hover.

## Layout and spacing

The shell has a shared 48px toolbar and a 27px status row around the navigation, flexible workspace, and optional right panel. The panes share top and bottom edges with 8px gutters. Each sidebar starts at 220px, or 188px at window widths up to 950px. Collapsing the left sidebar leaves a 30px icon rail with a tooltip for each destination. Drag a divider or focus it and use the arrow keys to resize a pane. Validate at 1280×800 and at the 900×650 minimum.

| Interval | Use |
| --- | --- |
| 4px | Small dividers, marks, tight icon or inline text relationships. |
| 8px | Related controls, small stacks, popup insets, and pane gutters. |
| 12px | Form groups, small panel padding, and compact toolbars. |
| 16px | Example wells, adjacent form columns, and distinct groups. |
| 24px | Dialog insets, empty states, and separation between sections. |
| 32px | Main page inset and strong separation between work areas. |

A standard control is 32px high, a compact action is 26px high, and a navigation row is 30px high. Use comparable heights for controls that share a row. Size icon buttons to the height of their adjacent controls. Give an icon-only action an accessible name. Use Lucide at 16px for regular actions, 15px for dense navigation and menu items, and 12–13px for minor indicators.

Keep the shell toolbar and status bar fixed within the app grid. Sidebar and work area should scroll independently. The main pane stops at its scroll bounds. In the work area, allow long forms or lists to scroll without displacing global controls. Use `minmax(0, 1fr)` for shrinking tracks and `min-width: 0` for items that contain variable-length text. Allow toolbars to wrap secondary actions before they clip a primary action.

Kitchen Sink’s Split view uses independently scrolling topic and content panes. The optional bottom dock uses a separate row above the status bar. Preserve room for the workspace as the dock grows.

Use a left-aligned page header and readable example width. The explorer caps pages at 1104px. On a tool screen with a list and inspector, align their top edges and use the list for scanning and selection. Put full values and editing in the inspector. Keep inspector actions reachable while its content scrolls. Align a table's header and body cells and use explicit horizontal scrolling when the minimum usable column widths genuinely exceed the pane.

## Elevation and depth

Persistent surfaces separate through background roles, gutters, and 1px borders. Use an 8px radius for the inset sidebar, workspace, and raised surfaces, 5px for rectangular controls, and 4px for checkboxes. Reserve round shapes for radio dots, avatar masks, progress tracks, switch parts, and genuinely circular indicators.

Menus and popovers use the shared `--elevation` shadow, the `--popover` background, and a `--border` outline. Anchor flyouts to their trigger and use the available viewport for sizing. Keep the floating surface readable in both themes. Use `--scrim` for modal backdrops so the underlying context remains recognizable. The standard dialog is up to 420px wide with a 16px viewport margin, 24px inset, constrained height, and scrollable content.

## Components

Use the locally owned controls in [src/components/ui](src/components/ui) first. The sidebar opens on Welcome → Getting started and groups Overview, Colors, Typography, and Kitchen Sink under Design System. Kitchen Sink gathers working examples under in-page topics with shortcuts to each section. The previews show how Workbench applies the same tokens to desktop controls, menus, data views, and application states. [shadcn/ui components](https://ui.shadcn.com/docs/components)

### Shared treatment

| Pattern | Specification |
| --- | --- |
| Primary button | Use `Button` with the default variant for the main action. The standard size is 32px, 5px radius, 11px inline padding, and 6px between icon and label. Use the primary fill and foreground pair. |
| Outline button | Use `variant="outline"` for a discrete secondary action with an input-colored border and field fill. Use the secondary variant for nearby actions that benefit from a quiet filled surface, and ghost for tertiary commands. |
| Field | Use the `Input`, `Textarea`, or `Select` wrappers where appropriate. Give each control a visible label, a 1px input border, an accessible description when needed, and a focus ring. |
| Selected row | Use a soft accent fill and accent foreground for the entire row, including any icon. Preserve the selected colors on hover. Expose current navigation with `aria-current="page"`. A list or table should use selection semantics appropriate to its role. |
| Overlay | Use shared popup, dialog, and menu wrappers. Preserve Base UI positioning, accessible names, Escape handling, focus movement, and focus return. |
| Panel | Use a primary work surface for the main region and the sidebar role for secondary panes. Container styling uses an 8px radius, 1px border, and no elevation. |

### Actions

| Component | Workbench application |
| --- | --- |
| Button | Use the default variant for the main action, secondary or outline for alternatives, ghost for low-emphasis actions, and destructive with an explicit verb. Keep in-progress wording in the control and prevent duplicate submission. |
| Button Group | Put related actions on the same row, in reading order, with shared height. Group tightly only when their actions apply to the same object. |
| Toggle | Use a pressed state for a reversible mode such as showing hidden items. Give the action a name and preserve the same dimensions in both states. |
| Toggle Group | Use a tight segmented row for peer modes. Apply selected fill and an accessible pressed state. Label the group and each icon-only option. |

### Forms and inputs

| Component | Workbench application |
| --- | --- |
| Calendar and Date Picker | Keep date navigation compact. Clearly distinguish today, selected dates, disabled dates, and a selected range. Add visible input formatting guidance when typing is supported. |
| Checkbox | Use for independent options. Show checked and indeterminate states explicitly. Pair the 16px control with a clickable label. |
| Combobox | Use for a long option set that benefits from filtering. Distinguish empty results from loading and preserve a visible active option during keyboard navigation. |
| Field and Label | Stack the label, control, and helper or error message as one group. Use a programmatic label and connect guidance with `aria-describedby`. |
| Input and Input Group | Use one line per value. Put leading icons inside the field only when they clarify intent. Keep icon-only actions independently labeled and keyboard reachable. |
| Input OTP | Keep slots aligned and give the whole control a visible label. Support paste, expected input mode, and an error message separate from the slots. |
| Native Select and Select | Use for a compact choice from known values. Plain select works for short lists. Use a styled Select when it needs to align with Workbench controls in a denser form. |
| Radio Group | Use when the user needs to compare visible, mutually exclusive options. Label the group and show each option beside its control. |
| Slider | Use for a bounded value that benefits from visual adjustment. Show the current value and provide keyboard access and a precise input when needed. |
| Switch | Use for on/off settings that take effect when changed. Use a consistent 30×17px track. Make the label describe the setting. |
| Textarea | Use for multi-line content. Start with a 76px minimum, allow vertical resizing, and keep surrounding fields aligned. |

### Navigation

| Component | Workbench application |
| --- | --- |
| Breadcrumb | Show ancestors in secondary text and the current location at higher emphasis. Link ancestors when they are actionable. Keep the last item readable at narrow widths. |
| Command | Use for cross-workspace commands or navigation. Group results by intent, show keyboard hints only for working shortcuts, and place focus in search when opened. |
| Menubar | Group persistent commands by user intent. Prefer the platform menu when an application already provides one. |
| Navigation Menu | Use for grouped destinations when a flat rail cannot show them clearly. Keep destinations distinct from commands and maintain keyboard access. |
| Pagination | Show where the user is within a result set and disable unavailable directions. Keep the control beside the list it changes. |
| Sidebar | Group destinations by topic. Use simple rows, an independently scrolling list, visible selection, and labeled collapsible headers for long catalogs. |
| Tabs | Use for peer views of one object or scope. Apply a 2px primary underline and preserve space for changing labels. Keep the active panel attached to its tab list. |

### Overlays and menus

| Component | Workbench application |
| --- | --- |
| Alert Dialog | Confirm consequential operations. Name the action, explain its effect, and make Cancel easy to reach. Use the destructive variant when the confirmed operation is destructive. |
| Context Menu | Offer commands for the clicked item. Keep important commands reachable through a discoverable path as well. |
| Dialog | Use for short focused edits and decisions. Include a title, concise description when needed, and a right-aligned footer with cancellation before the main action. |
| Drawer and Sheet | Use for temporary adjacent content when a centered overlay would interrupt a spatial workflow. Give the panel a clear title, close action, and an independently scrolling body. |
| Dropdown Menu | Use for commands and secondary actions. Keep rows around 28px, group related commands, and separate a destructive command from routine ones. |
| Hover Card | Use for optional preview details. Make important information available through focus or a persistent route as well. |
| Popover | Use for lightweight anchored context or short, reversible adjustments. Keep the content close to the trigger and close it when the user leaves the context. |
| Tooltip | Use short supplemental text. Preserve the accessible name on the trigger, and make essential instructions visible in the view. |

### Feedback and status

| Component | Workbench application |
| --- | --- |
| Alert | Put actionable feedback near the affected content. Pair an icon and clear title with a specific recovery step. |
| Badge | Use the compact 21px badge for short states and categories. Prefer neutral variants for metadata and reserve semantic colors for meaningful statuses. |
| Empty | Explain the current condition and give one useful action when available. Distinguish an empty collection from filtered results or a loading error. |
| Progress | Use a 6px track and a visible label. Show the value when measured. Keep busy styling on the affected region and preserve the user's current context. |
| Skeleton | Match the size and shape of the incoming content. Mark the changing region busy and keep layout stable. |
| Spinner | Use for indeterminate activity. Pair it with a short visible label or a status name and respect reduced motion. |
| Toast | Use for brief confirmations or supplemental feedback. Keep a persistent inline message when the user needs to act or diagnose a failure. |

### Layout and structure

| Component | Workbench application |
| --- | --- |
| Accordion and Collapsible | Collapse secondary content around descriptive headers. Preserve the selected descendant's discoverability in a collapsed navigation group. |
| Aspect Ratio | Reserve stable room for media. Choose the aspect ratio based on the content being represented and preserve the user's view when loading finishes. |
| Card | Group related content on a quiet pane surface. Use an 8px corner and a single border. Use a list, table, or pane for a sustained stream of similar small items. |
| Direction | Set reading direction high enough for nested controls and overlay portals to inherit it. Use logical insets and preserve logical icon and text order. |
| Resizable | Use the gap between panes as the drag target and show a resize cursor over it. Provide minimum pane sizes and keyboard adjustment. Keep important actions usable at both panel extremes. |
| Scroll Area | Keep overflow at the pane that owns the content. Preserve keyboard scrolling and an accessible focus path into the scrollable region. |
| Separator | Use one quiet border or separator between functional groups. Keep decorative rules outside the accessibility tree. |

### Data and content

| Component | Workbench application |
| --- | --- |
| Avatar | Use a simple round image or initials for people and accounts. Pair with a text identity when identity matters. |
| Carousel | Use for ordered content previews where a strip saves space. Provide labeled controls and visible progress through the items. |
| Chart | Choose a display suited to the question. Use readable units, labels, and contrast in both themes. Keep a textual summary when an important conclusion depends on the chart. |
| Code Block and Kbd | Use monospace. Keep code copyable, preserve indentation, and let long lines scroll. Use distinct keycaps for individual keys, with shortcuts shown only when supported. |
| Data Table and Table | Use actual table semantics. Keep titles left-aligned, numeric values right-aligned, and cells compact. Explain sorting, filtering, empty, and selected states through text or accessible attributes. |
| Item | Align leading symbols, primary text, secondary text, and trailing metadata consistently when items form a list. Set one clear primary link or action per item. |
| Typography | Use the established scale and semantic headings. See Design System → Typography for the running examples. |

### Conversation and workflows

| Component | Workbench application |
| --- | --- |
| Attachment | Show filename and relevant file metadata. Provide a named action for opening or removing the file when available. |
| Bubble and Message | Keep speaker and message text easy to distinguish. Use quiet surfaces and consistent widths, with room for long words and code. |
| Marker | Associate the marker with a readable event or state. Color and icons reinforce the label. |
| Message Scroller | Preserve scroll position when the reader looks back. Offer a direct way to return to new items. |
| Questionnaire | Group and label related questions. Preserve answers during navigation and show unambiguous validation and progress when applicable. |
| Trace | Show step names and outcomes with readable status and timing. Put supporting details behind a control so the main sequence stays scannable. |

For a component without a local wrapper, inspect its Base UI edition and install or compose it when the feature requires it. Map its surfaces, variants, focus, and states to existing Workbench styles. Keep feature data and demo state outside `src/components/ui`.

## Interaction and accessibility

| State | Treatment |
| --- | --- |
| Rest | Show the label and boundary appropriate to the control. Preserve hierarchy among primary, secondary, and tertiary actions. |
| Hover | Use `--hover` for neutral actions and the designated primary or destructive treatment for emphatic actions. Keep selected items recognizable. |
| Focus visible | Keep the global 2px ring with 2px offset. For composite menus, show the primitive's highlighted option in place of an independent ring on each menu item. |
| Pressed or selected | Pair the accent fill with an explicit active indicator and accessible current, selected, or pressed state. |
| Open | Keep the expanded trigger recognizable, associate it with the accessible overlay, and restore its focus on dismissal. |
| Disabled | Apply disabled semantics and the shared reduced opacity. Explain an unavailable important action through nearby text when the reason is actionable. |
| Busy | Set `aria-busy` or a suitable status. Keep size and layout stable and cap animation to the affected surface. |
| Invalid | Use the destructive field border with `aria-invalid`, specific helper text, and the relationship between control and error. Keep the user's input available to correct. |

Use native form elements and Base UI keyboard behavior wherever possible. Compose triggers with `render={<Button />}` so there is a single interactive element. Use live updates only for meaningful feedback and keep announcements short. Test focus return, Escape, keyboard traversal, and reduced-motion behavior for affected components. Treat icon-only and pointer-only demos as controls that need a reliable keyboard path.

## Appearance and native window behavior

Dark is the initial appearance when no saved preference exists. Light and Dark apply immediately. System follows the platform preference and updates while the app runs. The HTML starts dark, the appearance bootstrap applies the stored preference before React initializes, and the appearance hook keeps the root class and data attribute in sync. Persist the appearance choice locally. Put charts, dialogs, portals, native fields, and focus states through the same appearance checks as the shell.

On macOS, the app toolbar occupies the native title-bar area and retains the native close, minimize, and zoom buttons. Reserve 86px at the leading edge for these controls. Non-interactive toolbar areas move the window. Native HUD vibrancy and a 90% theme tint give the frame a soft frosted finish around the opaque sidebar and workspace. Reduced transparency uses the solid canvas. Windows and Linux use their native title bars above the app toolbar. The browser preview uses the toolbar without a traffic-light inset.

The desktop app opens directly to Getting started in the resizable workspace. Restore its saved bounds and maximized state when its saved title bar is on-screen. Use the centered 1280×800 default on first launch or if the saved title bar is off-screen.

Place the left-panel toggle, Back, and Forward in order at the start of the toolbar, followed by the Workbench mark and name. Place appearance settings, the bottom dock toggle, and the right-panel toggle at the trailing edge. Give each control an accessible name. Disable Back or Forward when that direction has no page in the current session. Navigating to a new page after going Back replaces the forward branch. Remember sidebar visibility and dock height across launches. Sidebar widths belong to the current session. The expanded left panel contains the menu. The right panel and bottom dock show their titles and start closed on first use. The status bar shows the current appearance and the Tauri Workbench label. Keep local commands in their pane.

## Do and avoid

| Do | Avoid |
| --- | --- |
| Compose local controls and semantic utility classes. | Hardcoded page colors, duplicate primitives, or a parallel component library. |
| Use compact grouping, quiet hierarchy, and consistent insets. | Marketing heroes, oversized cards, gradients, glass effects, and filler badges. |
| Pair status color with a label or icon and communicate recovery nearby. | Color-only cues and toasts as the sole source of durable error information. |
| Keep a primary action visible and place less-used commands in context. | Rows full of equal-weight buttons or icon-only actions without labels. |
| Exercise all input and focus states under both appearances. | Hardcoded dark styles, clipped rings, and interactions available only on hover. |
| Keep examples task-sized and functional. | Product-sized mock applications inside the explorer and controls that imply unsupported behavior. |

## Claude Code handoff

1. Read this file and [CLAUDE.md](CLAUDE.md). Identify the task, primary action, required information, and meaningful UI states.
2. Inspect the relevant explorer entry and local wrapper. Check the wrapper's real variants, slots, attributes, and event model.
3. Compose the view using the existing tokens and controls. Start with clear landmarks and headings, then use layout and spacing to support the task.
4. Check the interaction states that apply, especially keyboard focus, validation, empty results, and recovery. Verify both appearances at 1280×800 and 900×650.
5. Run `bun run typecheck`, `bun run test`, and `bun run build`. When a change affects the shell or native behavior, verify it in a Tauri window.

A reusable prompt for a new screen:

> Build a Workbench screen for **[task]**. Read DESIGN.md and CLAUDE.md first. Use the existing component wrappers and semantic tokens. Make **[primary action]** discoverable, expose **[required information]**, and cover **[relevant states]**. Keep keyboard use and both appearances working at 1280×800 and 900×650. Report what you verified.
