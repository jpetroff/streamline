# Splitter props

Check `SplitterProps` in your installed `$lib/components/ui/splitter` entry (index.ts) for the complete local API.

- `panels` (required) — `{ id: string; content: Snippet; size?: number; minSize?: number; maxSize?: number }[]` — Panels in order. `size` is the starting percentage; `minSize`/`maxSize` limit it. A resize handle is placed between each pair.
- `resizeLabel` — `string` — Accessible name prefix of each resize handle.

## Parts

- `parts.root` — orientation, onResize, onResizeEnd and keyboardResizeBy. Panels and sizes come from panels.
- `parts.panel` — Props shared by panels.
- `parts.resizeTrigger` — Props shared by resize handles.
- `parts.resizeTriggerIndicator` — Grip mark inside each handle.
