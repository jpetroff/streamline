# JsonTreeView parts

Pass overrides through `parts` on `JsonTreeView`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `JsonTreeView.Root` — Expansion depth, selected values, callbacks and JSON display options.
- `parts.tree` → `JsonTreeView.Tree` — Arrow, indentGuide, renderValue and tree props.

## Custom composition

- `JsonTreeView` exposes `Root`, `RootProvider`, `Tree`

Nesting in the parts example (layout wrappers omitted)

- `JsonTreeView.Root` → `Tree`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
