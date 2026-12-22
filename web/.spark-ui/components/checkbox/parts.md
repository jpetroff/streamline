# Checkbox parts

Pass overrides through `parts` on `Checkbox`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Checkbox.Root` — checked/defaultChecked, onCheckedChange, disabled, invalid, name and value.
- `parts.control` → `Checkbox.Control` — Visual box; add className/class here.
- `parts.indicator` → `Checkbox.Indicator` — Checked indicator props; its children are supplied by the wrapper.
- `parts.indeterminateIndicator` → `Checkbox.Indicator` — Mixed-state indicator; indeterminate is fixed by the wrapper.
- `parts.label` → `Checkbox.Label` — Label classes and DOM events.
- `parts.hiddenInput` → `Checkbox.HiddenInput` — Native form input; preserve this part for submission and accessibility.

## Custom composition

- `Checkbox` exposes `Context`, `Control`, `Group`, `GroupProvider`, `HiddenInput`, `Indicator`, `Label`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `Checkbox.Root` → `Control`, `Label`, `HiddenInput`
- `Checkbox.Control` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
