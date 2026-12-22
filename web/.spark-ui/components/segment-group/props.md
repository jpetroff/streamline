# SegmentGroup props

Check `SegmentGroupProps` in your installed `$lib/components/ui/segment-group` entry (index.ts) for the complete local API.

- `items` (required) — `{ value: string; label: string; disabled?: boolean; icon?: Snippet; iconOnly?: boolean }[]` — Unique values with display labels and optional disabled states. `icon` renders in the shared icon slot; `iconOnly` hides the label visually (it stays the option's accessible name and tooltip) and makes the segment square.

## Parts

- `parts.root` — Value/defaultValue, onValueChange, disabled, name and orientation (horizontal by default).
- `parts.item` — Props shared by items; value and disabled come from items.
- `parts.itemControl` — Visual selection control.
- `parts.itemText` — Item text props.
- `parts.itemHiddenInput` — Native inputs; preserve for form submission.
