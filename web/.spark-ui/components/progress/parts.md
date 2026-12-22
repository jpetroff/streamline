# Progress parts

Pass overrides through `parts` on `Progress`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Progress.Root` — value/defaultValue (null is indeterminate), min, max, orientation and formatOptions.
- `parts.label` → `Progress.Label` — Label props.
- `parts.valueText` → `Progress.ValueText` — Formatted value props.
- `parts.track` → `Progress.Track` — Linear track props.
- `parts.range` → `Progress.Range` — Linear filled range props.
- `parts.circle` → `Progress.Circle` — Circular SVG props.
- `parts.circleTrack` → `Progress.CircleTrack` — Circular track props.
- `parts.circleRange` → `Progress.CircleRange` — Circular filled range props.

## Custom composition

- `Progress` exposes `CircleRange`, `CircleTrack`, `Circle`, `Context`, `Label`, `Range`, `RootProvider`, `Root`, `Track`, `ValueText`, `View`

Nesting in the parts example (layout wrappers omitted)

- `Progress.Root` → `Label`, `ValueText`, `Track`
- `Progress.Track` → `Range`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
