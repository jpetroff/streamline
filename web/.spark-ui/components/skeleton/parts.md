# Skeleton parts

Pass overrides through `parts` on `Skeleton`. Conditional parts render only when their content or option is enabled.

- `parts.item` → `Skeleton.Item` — Every row; `index` and `width` are set per row unless given here.

## Custom composition

- `Skeleton` exposes `Root`, `Item`, `Bar`, `Icon`, `Block`

Nesting in the parts example (layout wrappers omitted)

- `Skeleton.Root` → `Icon`, `Bar`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
