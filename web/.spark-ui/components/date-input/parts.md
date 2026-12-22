# DateInput parts

Pass overrides through `parts` on `DateInput`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `DateInput.Root` — value/defaultValue (DateValue), granularity, min, max, locale, onValueChange, disabled and name.
- `parts.control` → `DateInput.Control` — Box around the segments.
- `parts.segmentGroup` → `DateInput.SegmentGroup` — Segment row props.
- `parts.segment` → `DateInput.Segment` — Props shared by the day, month, year and literal segments.
- `parts.hiddenInput` → `DateInput.HiddenInput` — Native input; preserve for forms.

## Custom composition

- `DateInput` exposes `Context`, `SegmentContext`, `Control`, `HiddenInput`, `Label`, `Root`, `RootProvider`, `Segment`, `SegmentGroup`

Nesting in the parts example (layout wrappers omitted)

- `DateInput.Root` → `Control`, `HiddenInput`
- `DateInput.Control` → `SegmentGroup`
- `DateInput.SegmentGroup` → `SegmentContext`
- `DateInput.SegmentContext` → `Segment`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
