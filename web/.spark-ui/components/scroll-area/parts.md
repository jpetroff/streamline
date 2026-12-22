# ScrollArea parts

Pass overrides through `parts` on `ScrollArea`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `ScrollArea.Root` — Root dimensions, classes, scroll callbacks and options.
- `parts.viewport` → `ScrollArea.Viewport` — Viewport dimensions, accessible label and keyboard focus props.
- `parts.content` → `ScrollArea.Content` — Inner content layout props.
- `parts.verticalScrollbar` → `ScrollArea.Scrollbar` — Vertical scrollbar props.
- `parts.verticalThumb` → `ScrollArea.Thumb` — Vertical drag thumb props.
- `parts.horizontalScrollbar` → `ScrollArea.Scrollbar` — Horizontal scrollbar props.
- `parts.horizontalThumb` → `ScrollArea.Thumb` — Horizontal drag thumb props.
- `parts.corner` → `ScrollArea.Corner` — Scrollbar corner props.

## Custom composition

- `ScrollArea` exposes `Content`, `Context`, `Corner`, `Root`, `RootProvider`, `Scrollbar`, `Thumb`, `Viewport`

Nesting in the parts example (layout wrappers omitted)

- `ScrollArea.Root` → `Viewport`, `Scrollbar`
- `ScrollArea.Viewport` → `Content`
- `ScrollArea.Scrollbar` → `Thumb`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
