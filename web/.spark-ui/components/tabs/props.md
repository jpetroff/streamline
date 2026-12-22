# Tabs props

Check `TabsProps` in your installed `$lib/components/ui/tabs` entry (index.ts) for the complete local API.

- `label` (required) — `string` — Accessible name for the tab list.
- `items` (required) — `{ value: string label: string content: Snippet disabled?: boolean icon?: Snippet iconOnly?: boolean }[]` — Unique values, trigger labels and corresponding panel content. `icon` renders in the shared icon slot; `iconOnly` hides the label visually (it stays the tab's accessible name and tooltip) and makes the tab square.

## Parts

- `parts.root` — Value/defaultValue, onValueChange, orientation (horizontal by default) and activationMode.
- `parts.list` — Tab list props.
- `parts.trigger` — Props shared by tabs; values and disabled states come from items.
- `parts.content` — Panel props; value is supplied by each item.
