# Combobox props

Check `ComboboxProps` in your installed `$lib/components/ui/combobox` entry (index.ts) for the complete local API.

- `items` (required) — `({ value: string; label: string; disabled?: boolean } & ComboboxItemData)[]` — Options. The wrapper filters them by the typed text (case-insensitive substring) and builds the list collection. Each option is a `data-combo` row with optional `icon`, `description`, `endIcon` and `shortcut`. Give adjacent items the same `group` string to share a header. A divider separates groups. Set `dividerBefore: true` to separate individual rows.
- `placeholder` — `string` — Input hint.
- `emptyText` — `Snippet` — Shown when no option matches.
- `clearLabel` — `string` — Accessible name of the clear button.
- `clearIcon` — `Snippet` — Clear button icon. Defaults to the Tabler `x` icon.
- `triggerLabel` — `string` — Accessible name of the open button.
- `indicator` — `Snippet` — Open button content. Defaults to the Tabler `chevron-down` icon.
- `itemIndicator` — `Snippet` — Selected option marker. Defaults to the Tabler `check` icon.
- `itemControl` — `'indicator' | 'checkbox'` — How options show that they are selected: the trailing `itemIndicator` (default), or a leading checkbox mark, which suits multiple selection.
- `loading` — `boolean` — Options are on their way, such as while a search request runs. The list shows `loadingCount` placeholder rows after the options it already has instead of `emptyText`, assistive technology hears "Loading results", and a selected value whose option has not arrived yet holds its place in the input with a placeholder bar. The value is kept: its label fills the input as soon as its option is in `items`.
- `loadingCount` — `number` — Placeholder rows while loading: about as many as the list usually shows. Default 4.
- `loadingLabel` — `string` — Read in place of a selected value whose option has not arrived yet.

## Parts

- `parts.root` — value/defaultValue, multiple, onValueChange, onInputValueChange, openOnClick, allowCustomValue and name.
- `parts.control` — Box around the input and buttons.
- `parts.input` — Text input props.
- `parts.clearTrigger` — Clear button props.
- `parts.trigger` — Open button props.
- `parts.positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` — Popup surface props.
- `parts.list` — Listbox props.
- `parts.empty` — Empty state props.
- `parts.item` — Shared option row props (a `data-combo="block"`); item data comes from items.
- `parts.leading` — Leading slot of every option: checkbox mark and icon.
- `parts.mid` — Text column of every option: ItemText and the description line.
- `parts.trailing` — Trailing slot of every option: shortcut, end icon and selected marker.
- `parts.itemText` — Option text props.
- `parts.itemIndicator` — Selected option marker props.
- `parts.skeleton` — Every placeholder row while loading; `index` varies the text width per row.
