# Listbox props

Check `ListboxProps` in your installed `$lib/components/ui/listbox` entry (index.ts) for the complete local API.

- `items` (required) — `({ value: string; label: string; disabled?: boolean } & ListboxItemData)[]` — Options; this wrapper builds the list collection. Each option is a `data-combo` row with optional `icon`, `description`, `endIcon` and `shortcut`. Give adjacent items the same `group` string to share a header. A divider separates groups. Set `dividerBefore: true` to separate individual rows.
- `itemIndicator` — `Snippet` — Selected option marker. Defaults to the Tabler `check` icon.
- `itemControl` — `'indicator' | 'checkbox'` — How options show that they are selected: the trailing `itemIndicator` (default), or a leading checkbox mark, which suits multiple selection.

## Parts

- `parts.root` — value/defaultValue, selectionMode, onValueChange, orientation, loopFocus and disabled.
- `parts.content` — Listbox props.
- `parts.item` — Shared option row props (a `data-combo="block"`); item data comes from items.
- `parts.leading` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` — Text column of every option: ItemText and the description line.
- `parts.trailing` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` — Option text props.
- `parts.itemIndicator` — Selected option marker props.
