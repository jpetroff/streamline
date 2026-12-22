# Swap props

Check `SwapProps` in your installed `$lib/components/ui/swap` entry (index.ts) for the complete local API.

- `on` (required) — `Snippet` — Content shown when parts.root.swap is true.
- `off` (required) — `Snippet` — Content shown when parts.root.swap is false.

## Parts

- `parts.root` — Controlled swap state, lazyMount and unmountOnExit. This is a display primitive; supply your own interactive trigger.
- `parts.onIndicator` — On-state content props.
- `parts.offIndicator` — Off-state content props.
