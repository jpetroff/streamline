# Clipboard parts

Pass overrides through `parts` on `Clipboard`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Clipboard.Root` — value/defaultValue, onStatusChange and timeout.
- `parts.label` → `Clipboard.Label` — Label props.
- `parts.control` → `Clipboard.Control` — Row that holds the input and trigger.
- `parts.input` → `Clipboard.Input` — Read-only input props.
- `parts.trigger` → `Clipboard.Trigger` — Copy button props.
- `parts.indicator` → `Clipboard.Indicator` — Icon swap props.

## Custom composition

- `Clipboard` exposes `Context`, `Control`, `Indicator`, `Input`, `Label`, `Root`, `RootProvider`, `Trigger`, `ValueText`

Nesting in the parts example (layout wrappers omitted)

- `Clipboard.Root` → `Label`, `Control`
- `Clipboard.Control` → `Input`, `Trigger`
- `Clipboard.Trigger` → `Indicator`, `Context`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
