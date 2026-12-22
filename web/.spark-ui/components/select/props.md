# Select props

Check `SelectProps` in your installed `$lib/components/ui/select` entry (index.ts) for the complete local API.

- `items` (required) — `({ value: string; label: string; disabled?: boolean } & SelectItemData)[]` — Unique values and labels; this wrapper builds a list collection for you. Each option is a `data-combo` row: `icon` sits in the same column as the trigger `icon`, `description` adds a second line, and `endIcon` and `shortcut` go to the end of the row. Give adjacent items the same `group` string to share a header. A divider separates groups. Set `dividerBefore: true` to separate individual rows.
- `placeholder` — `string` — Displayed before a value is selected.
- `icon` — `Snippet` — Leading trigger icon, rendered in the shared icon slot.
- `indicator` — `Snippet` — Dropdown caret content. Defaults to the Tabler `chevron-down` icon; pass an icon snippet to replace it.
- `itemIndicator` — `Snippet` — Selected option marker content. Defaults to the Tabler `check` icon.
- `itemControl` — `'indicator' | 'checkbox'` — How options show that they are selected: the trailing `itemIndicator` (default), or a leading checkbox mark, which suits `parts.root.multiple`.
- `loading` — `boolean` — Options are on their way. The list shows `loadingCount` placeholder rows after the options it already has, and a selected value whose option has not arrived yet shows a placeholder bar in the trigger instead of the placeholder text. The value is kept: its label appears as soon as its option is in `items`.
- `loadingCount` — `number` — Placeholder rows while loading: about as many as the list usually shows. Default 4.
- `loadingLabel` — `string` — Read in place of a selected value whose option has not arrived yet.

## Parts

- `parts.root` — Value/defaultValue, multiple, onValueChange, disabled, name and positioning.
- `parts.control` — Control layout props.
- `parts.trigger` — Select trigger button props.
- `parts.valueText` — Selected value text props.
- `parts.indicator` — Dropdown indicator props.
- `parts.positioner` — Positioning wrapper props.
- `parts.content` — Popup surface props.
- `parts.list` — Listbox props.
- `parts.item` — Shared option row props (a `data-combo="block"`); item data is supplied by the wrapper.
- `parts.leading` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` — Text column of every option: ItemText and the description line.
- `parts.trailing` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` — Option text props.
- `parts.itemIndicator` — Selected option marker props.
- `parts.hiddenSelect` — Native select for form submission and autofill.
- `parts.skeleton` — Every placeholder row while loading; `index` varies the text width per row.
