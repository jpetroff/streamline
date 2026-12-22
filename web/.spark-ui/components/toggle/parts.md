# Toggle parts

Pass overrides through `parts` on `Toggle`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Toggle.Root` — Pressed/defaultPressed, onPressedChange, disabled, label and button events.

## Custom composition

- `Toggle` exposes `Context`, `Indicator`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `Toggle.Root` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
