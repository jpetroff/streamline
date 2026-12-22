# Collapsible props

Check `CollapsibleProps` in your installed `$lib/components/ui/collapsible` entry (index.ts) for the complete local API.

- `trigger` (required) — `Snippet` — Trigger label.
- `children` — `Snippet` — Content revealed when open.
- `indicator` — `Snippet` — Open/closed marker after the trigger label. Defaults to the Tabler `chevron-down` icon.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, disabled and lazyMount/unmountOnExit.
- `parts.trigger` — Toggle button props.
- `parts.indicator` — Open-state marker props.
- `parts.content` — Collapsible region props.
