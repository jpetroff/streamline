# ToggleGroup parts

Pass overrides through `parts` on `ToggleGroup`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `ToggleGroup.Root` — value/defaultValue, multiple, deselectable, onValueChange, orientation and disabled.
- `parts.item` → `ToggleGroup.Item` — Props shared by items; value and disabled come from items.

## Custom composition

- `ToggleGroup` exposes `Context`, `Item`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `ToggleGroup.Root` → `Item`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
