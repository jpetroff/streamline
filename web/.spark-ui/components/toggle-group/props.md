# ToggleGroup props

Check `ToggleGroupProps` in your installed `$lib/components/ui/toggle-group` entry (index.ts) for the complete local API.

- `label` (required) — `string` — Accessible name for the group.
- `items` (required) — `{ value: string; label: string; disabled?: boolean; icon?: Snippet; iconOnly?: boolean }[]` — Unique values and labels. `icon` renders in the shared icon slot; `iconOnly` hides the label visually (it stays the accessible name and tooltip) and makes the item square.

## Parts

- `parts.root` — value/defaultValue, multiple, deselectable, onValueChange, orientation and disabled.
- `parts.item` — Props shared by items; value and disabled come from items.
