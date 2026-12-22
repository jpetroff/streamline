# Progress props

Check `ProgressProps` in your installed `$lib/components/ui/progress` entry (index.ts) for the complete local API.

- `label` (required) — `Snippet` — Visible label naming what is in progress.
- `type` — `'linear' | 'circular'` — Bar or ring.
- `showValue` — `boolean` — Shows the formatted value, such as "40%".

## Parts

- `parts.root` — value/defaultValue (null is indeterminate), min, max, orientation and formatOptions.
- `parts.label` — Label props.
- `parts.valueText` — Formatted value props.
- `parts.track` — Linear track props.
- `parts.range` — Linear filled range props.
- `parts.circle` — Circular SVG props.
- `parts.circleTrack` — Circular track props.
- `parts.circleRange` — Circular filled range props.
