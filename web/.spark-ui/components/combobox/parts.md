# Combobox parts

Pass overrides through `parts` on `Combobox`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Combobox.Root` — value/defaultValue, multiple, onValueChange, onInputValueChange, openOnClick, allowCustomValue and name.
- `parts.control` → `Combobox.Control` — Box around the input and buttons.
- `parts.input` → `Combobox.Input` — Text input props.
- `parts.clearTrigger` → `Combobox.ClearTrigger` — Clear button props.
- `parts.trigger` → `Combobox.Trigger` — Open button props.
- `parts.positioner` → `Combobox.Positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` → `Combobox.Content` — Popup surface props.
- `parts.list` → `Combobox.List` — Listbox props.
- `parts.empty` → `Combobox.Empty` — Empty state props.
- `parts.item` → `Combobox.Item` — Shared option row props (a `data-combo="block"`); item data comes from items.
- `parts.leading` → `span` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` → `span` — Text column of every option: ItemText and the description line.
- `parts.trailing` → `span` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` → `Combobox.ItemText` — Option text props.
- `parts.itemIndicator` → `Combobox.ItemIndicator` — Selected option marker props.
- `parts.skeleton` → `Skeleton.Item` — Every placeholder row while loading; `index` varies the text width per row.

## Custom composition

- `Combobox` exposes `ClearTrigger`, `Content`, `Empty`, `Context`, `Control`, `Input`, `Item`, `ItemContext`, `ItemGroup`, `ItemGroupLabel`, `ItemIndicator`, `ItemText`, `Label`, `List`, `Positioner`, `Root`, `RootProvider`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Combobox.Root` → `Control`, `Positioner`
- `Combobox.Control` → `Input`, `ClearTrigger`, `Trigger`
- `Combobox.Positioner` → `Content`
- `Combobox.Content` → `Empty`, `ItemGroup`
- `Combobox.ItemGroup` → `ItemGroupLabel`, `Item`
- `Combobox.Item` → `ItemText`, `ItemIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
