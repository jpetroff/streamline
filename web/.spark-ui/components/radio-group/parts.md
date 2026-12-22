# RadioGroup parts

Pass overrides through `parts` on `RadioGroup`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `RadioGroup.Root` — Value/defaultValue, onValueChange, disabled, name and orientation.
- `parts.item` → `RadioGroup.Item` — Props shared by items; value and disabled come from items.
- `parts.itemControl` → `RadioGroup.ItemControl` — Visual selection control.
- `parts.itemText` → `RadioGroup.ItemText` — Item text props.
- `parts.itemHiddenInput` → `RadioGroup.ItemHiddenInput` — Native inputs; preserve for form submission.

## Custom composition

- `RadioGroup` exposes `Context`, `Indicator`, `ItemContext`, `ItemControl`, `ItemHiddenInput`, `ItemText`, `Item`, `Label`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `RadioGroup.Root` → `Item`
- `RadioGroup.Item` → `ItemControl`, `ItemText`, `ItemHiddenInput`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
