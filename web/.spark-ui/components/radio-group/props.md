# RadioGroup props

Check `RadioGroupProps` in your installed `$lib/components/ui/radio-group` entry (index.ts) for the complete local API.

- `items` (required) — `{ value: string; label: string; disabled?: boolean }[]` — Unique values with display labels and optional disabled states.

## Parts

- `parts.root` — Value/defaultValue, onValueChange, disabled, name and orientation.
- `parts.item` — Props shared by items; value and disabled come from items.
- `parts.itemControl` — Visual selection control.
- `parts.itemText` — Item text props.
- `parts.itemHiddenInput` — Native inputs; preserve for form submission.
