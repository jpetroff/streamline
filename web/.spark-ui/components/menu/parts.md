# Menu parts

Pass overrides through `parts` on `Menu`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Menu.Root` — Open/defaultOpen, onSelect, positioning and dismissal options.
- `parts.trigger` → `Menu.Trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.positioner` → `Menu.Positioner` — Positioning wrapper props.
- `parts.content` → `Menu.Content` — Menu surface props.
- `parts.item` → `Menu.Item` — Props shared by actions; values and disabled states come from items.
- `parts.checkboxItem` → `Menu.CheckboxItem` — Props shared by checkbox items; checked state comes from items.
- `parts.leading` → `span` — Leading slot of every row, around the checkbox mark and icon.
- `parts.mid` → `span` — Text slot of every row, around Menu.ItemText and the description.
- `parts.trailing` → `span` — Trailing slot of every row, around the shortcut, end icon and actions.
- `parts.itemText` → `Menu.ItemText` — Action text props.

## Custom composition

- `Menu` exposes `ArrowTip`, `Arrow`, `CheckboxItem`, `Content`, `ContextTrigger`, `Context`, `Indicator`, `ItemContext`, `ItemGroupLabel`, `ItemGroup`, `ItemIndicator`, `ItemText`, `Item`, `Positioner`, `RadioItemGroup`, `RadioItem`, `RootProvider`, `Root`, `Separator`, `TriggerItem`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Menu.Root` → `Trigger`, `Positioner`
- `Menu.Positioner` → `Content`
- `Menu.Content` → `ItemGroup`, `Separator`, `RadioItemGroup`
- `Menu.ItemGroup` → `ItemGroupLabel`, `Item`
- `Menu.Item` → `ItemText`
- `Menu.RadioItemGroup` → `ItemGroupLabel`, `RadioItem`
- `Menu.RadioItem` → `ItemText`, `ItemIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
