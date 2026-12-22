# Slider parts

Pass overrides through `parts` on `Slider`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Slider.Root` — value/defaultValue (arrays), min, max, step, minStepsBetweenThumbs, orientation, onValueChange and name.
- `parts.valueText` → `Slider.ValueText` — Formatted value props.
- `parts.control` → `Slider.Control` — Pointer area around the track.
- `parts.track` → `Slider.Track` — Track props.
- `parts.range` → `Slider.Range` — Filled range props.
- `parts.thumb` → `Slider.Thumb` — Props shared by thumbs; each index comes from thumbs.
- `parts.markerGroup` → `Slider.MarkerGroup` — Tick row props.
- `parts.marker` → `Slider.Marker` — Props shared by ticks; each value comes from marks.

## Custom composition

- `Slider` exposes `Context`, `Control`, `DraggingIndicator`, `HiddenInput`, `Label`, `MarkerGroup`, `Marker`, `Range`, `RootProvider`, `Root`, `Thumb`, `Track`, `ValueText`

Nesting in the parts example (layout wrappers omitted)

- `Slider.Root` → `Control`, `Context`
- `Slider.Control` → `Track`, `Thumb`
- `Slider.Track` → `Range`
- `Slider.Thumb` → `HiddenInput`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
