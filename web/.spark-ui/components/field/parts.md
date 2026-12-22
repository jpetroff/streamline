# Field parts

Pass overrides through `parts` on `Field`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Field.Root` — required, invalid, disabled, readOnly, ids and layout classes.
- `parts.label` → `Field.Label` — Associated label classes and events.
- `parts.requiredIndicator` → `Field.RequiredIndicator` — Required marker; only shown when required.
- `parts.helperText` → `Field.HelperText` — Hint classes and DOM props.
- `parts.errorText` → `Field.ErrorText` — Error classes and DOM props.

## Custom composition

- `Field` exposes `Root`, `RootProvider`, `Context`, `Label`, `Input`, `Item`, `Textarea`, `Select`, `HelperText`, `ErrorText`, `RequiredIndicator`

Nesting in the parts example (layout wrappers omitted)

- `Field.Root` → `Label`, `HelperText`, `ErrorText`
- `Field.Label` → `RequiredIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
