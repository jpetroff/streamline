# AngleSlider parts

Pass overrides through `parts` on `AngleSlider`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `AngleSlider.Root` — value/defaultValue (degrees), step, onValueChange, onValueChangeEnd, disabled, readOnly and name.
- `parts.control` → `AngleSlider.Control` — Dial props.
- `parts.thumb` → `AngleSlider.Thumb` — Needle props.
- `parts.markerGroup` → `AngleSlider.MarkerGroup` — Tick ring props.
- `parts.marker` → `AngleSlider.Marker` — Props shared by ticks; each value comes from marks.
- `parts.valueText` → `AngleSlider.ValueText` — Formatted value props.

## Custom composition

- `AngleSlider` exposes `Context`, `Root`, `RootProvider`, `Label`, `Control`, `Thumb`, `MarkerGroup`, `Marker`, `ValueText`, `HiddenInput`

Nesting in the parts example (layout wrappers omitted)

- `AngleSlider.Root` → `ValueText`, `Control`, `HiddenInput`
- `AngleSlider.Control` → `MarkerGroup`, `Thumb`
- `AngleSlider.MarkerGroup` → `Marker`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
