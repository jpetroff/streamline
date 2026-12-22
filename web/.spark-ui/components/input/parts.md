# Input parts

Pass overrides through `parts` on `Input`. Conditional parts render only when their content or option is enabled.

- `parts.control` → `Input.Control` — Box around the native control and its icons; it shows focus with :focus-within.

## Custom composition

- `Input` exposes `Control`, `Native`
- `Textarea` exposes `Control`, `Native`, `Slot`
- `NativeSelect` exposes `Control`, `Native`

Nesting in the parts example (layout wrappers omitted)

- `Input.Control` → `Native`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
