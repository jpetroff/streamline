# Listbox parts

Pass overrides through `parts` on `Listbox`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Listbox.Root` — value/defaultValue, selectionMode, onValueChange, orientation, loopFocus and disabled.
- `parts.content` → `Listbox.Content` — Listbox props.
- `parts.item` → `Listbox.Item` — Shared option row props (a `data-combo="block"`); item data comes from items.
- `parts.leading` → `span` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` → `span` — Text column of every option: ItemText and the description line.
- `parts.trailing` → `span` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` → `Listbox.ItemText` — Option text props.
- `parts.itemIndicator` → `Listbox.ItemIndicator` — Selected option marker props.

## Custom composition

- `Listbox` exposes `Content`, `Context`, `Empty`, `Input`, `Item`, `ItemContext`, `ItemGroup`, `ItemGroupLabel`, `ItemIndicator`, `ItemText`, `Label`, `Root`, `RootProvider`, `ValueText`

Nesting in the parts example (layout wrappers omitted)

- `Listbox.Root` → `Content`
- `Listbox.Content` → `ItemGroup`
- `Listbox.ItemGroup` → `ItemGroupLabel`, `Item`
- `Listbox.Item` → `ItemText`, `ItemIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
