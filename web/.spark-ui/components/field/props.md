# Field props

Check `FieldProps` in your installed `$lib/components/ui/field` entry (index.ts) for the complete local API.

- `label` (required) — `Snippet` — Associated label. It names the child control through the field's ids.
- `labelEnd` — `Snippet` — Extra content at the end of the label row, such as a hint or a counter.
- `helperText` — `Snippet` — Optional hint connected to the control through aria-describedby.
- `errorText` — `Snippet` — Optional error, shown when parts.root.invalid is true.
- `children` (required) — `Snippet` — The control: Input, Textarea, NativeSelect, Combobox, Select, Slider, NumberInput or any other input. Spark inputs read the field context for their ids and for the required, invalid, disabled and read-only states, so set those once on parts.root.

## Parts

- `parts.root` — required, invalid, disabled, readOnly, ids and layout classes.
- `parts.label` — Associated label classes and events.
- `parts.requiredIndicator` — Required marker; only shown when required.
- `parts.helperText` — Hint classes and DOM props.
- `parts.errorText` — Error classes and DOM props.
