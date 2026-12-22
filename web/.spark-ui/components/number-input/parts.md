# NumberInput parts

Pass overrides through `parts` on `NumberInput`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `NumberInput.Root` — Value/defaultValue, min, max, step, disabled, name and change callbacks.
- `parts.control` → `NumberInput.Control` — Layout around the input and step buttons.
- `parts.input` → `NumberInput.Input` — Input classes, placeholder, ref and events.
- `parts.decrementTrigger` → `NumberInput.DecrementTrigger` — Decrease trigger props, merged into its icon-only Button (variant="outline").
- `parts.incrementTrigger` → `NumberInput.IncrementTrigger` — Increase trigger props, merged into its icon-only Button (variant="outline").

## Custom composition

- `NumberInput` exposes `Context`, `Control`, `DecrementTrigger`, `IncrementTrigger`, `Input`, `Label`, `Root`, `RootProvider`, `Scrubber`, `ValueText`

Nesting in the parts example (layout wrappers omitted)

- `NumberInput.Root` → `Control`
- `NumberInput.Control` → `Input`, `DecrementTrigger`, `IncrementTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
