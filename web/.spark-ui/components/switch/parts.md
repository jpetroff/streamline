# Switch parts

Pass overrides through `parts` on `Switch`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Switch.Root` — Checked/defaultChecked, onCheckedChange, disabled, name and value.
- `parts.label` → `Switch.Label` — Associated label props.
- `parts.control` → `Switch.Control` — Track classes and events.
- `parts.thumb` → `Switch.Thumb` — Movable thumb props.
- `parts.hiddenInput` → `Switch.HiddenInput` — Native input; preserve for forms and accessibility.

## Custom composition

- `Switch` exposes `Context`, `Control`, `HiddenInput`, `Label`, `Root`, `RootProvider`, `Thumb`

Nesting in the parts example (layout wrappers omitted)

- `Switch.Root` → `Label`, `Control`, `HiddenInput`
- `Switch.Control` → `Thumb`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
