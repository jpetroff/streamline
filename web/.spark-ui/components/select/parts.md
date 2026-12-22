# Select parts

Pass overrides through `parts` on `Select`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Select.Root` — Value/defaultValue, multiple, onValueChange, disabled, name and positioning.
- `parts.control` → `Select.Control` — Control layout props.
- `parts.trigger` → `Select.Trigger` — Select trigger button props.
- `parts.valueText` → `Select.ValueText` — Selected value text props.
- `parts.indicator` → `Select.Indicator` — Dropdown indicator props.
- `parts.positioner` → `Select.Positioner` — Positioning wrapper props.
- `parts.content` → `Select.Content` — Popup surface props.
- `parts.list` → `Select.List` — Listbox props.
- `parts.item` → `Select.Item` — Shared option row props (a `data-combo="block"`); item data is supplied by the wrapper.
- `parts.leading` → `span` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` → `span` — Text column of every option: ItemText and the description line.
- `parts.trailing` → `span` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` → `Select.ItemText` — Option text props.
- `parts.itemIndicator` → `Select.ItemIndicator` — Selected option marker props.
- `parts.hiddenSelect` → `Select.HiddenSelect` — Native select for form submission and autofill.
- `parts.skeleton` → `Skeleton.Item` — Every placeholder row while loading; `index` varies the text width per row.

## Custom composition

- `Select` exposes `ClearTrigger`, `Content`, `Context`, `Control`, `HiddenSelect`, `Indicator`, `ItemContext`, `ItemGroupLabel`, `ItemGroup`, `ItemIndicator`, `ItemText`, `Item`, `Label`, `List`, `Positioner`, `RootProvider`, `Root`, `Trigger`, `ValueText`

Nesting in the parts example (layout wrappers omitted)

- `Select.Root` → `Control`, `Positioner`, `HiddenSelect`
- `Select.Control` → `Trigger`
- `Select.Trigger` → `ValueText`, `Indicator`
- `Select.Positioner` → `Content`
- `Select.Content` → `Item`
- `Select.Item` → `ItemText`, `ItemIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
