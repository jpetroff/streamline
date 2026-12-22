# SignaturePad parts

Pass overrides through `parts` on `SignaturePad`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `SignaturePad.Root` — paths/defaultPaths, onDraw, onDrawEnd, drawing options, disabled, readOnly and name.
- `parts.control` → `SignaturePad.Control` — Drawing surface props.
- `parts.segment` → `SignaturePad.Segment` — Stroke layer props.
- `parts.guide` → `SignaturePad.Guide` — Baseline props.
- `parts.clearTrigger` → `SignaturePad.ClearTrigger` — Clear button props.

## Custom composition

- `SignaturePad` exposes `ClearTrigger`, `Context`, `Control`, `Guide`, `HiddenInput`, `Label`, `Root`, `RootProvider`, `Segment`

Nesting in the parts example (layout wrappers omitted)

- `SignaturePad.Root` → `Control`, `ClearTrigger`
- `SignaturePad.Control` → `Segment`, `Guide`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
