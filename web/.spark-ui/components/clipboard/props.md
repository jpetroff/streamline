# Clipboard props

Check `ClipboardProps` in your installed `$lib/components/ui/clipboard` entry (index.ts) for the complete local API.

- `label` (required) — `Snippet` — Label for the read-only value.
- `copyLabel` — `string` — Accessible name of the copy button.
- `copiedLabel` — `string` — Text announced and shown after copying.
- `icon` — `Snippet` — Copy button icon. Defaults to the Tabler `copy` icon.
- `copiedIcon` — `Snippet` — Icon shown after copying. Defaults to the Tabler `check` icon.

## Parts

- `parts.root` — value/defaultValue, onStatusChange and timeout.
- `parts.label` — Label props.
- `parts.control` — Row that holds the input and trigger.
- `parts.input` — Read-only input props.
- `parts.trigger` — Copy button props.
- `parts.indicator` — Icon swap props.
