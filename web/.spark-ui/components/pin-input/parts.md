# PinInput parts

Pass overrides through `parts` on `PinInput`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `PinInput.Root` — value/defaultValue, onValueComplete, type, mask, otp, placeholder, disabled and name.
- `parts.control` → `PinInput.Control` — Row of boxes.
- `parts.input` → `PinInput.Input` — Props shared by the boxes; each index comes from length.
- `parts.hiddenInput` → `PinInput.HiddenInput` — Native input; preserve for forms.

## Custom composition

- `PinInput` exposes `Context`, `Control`, `HiddenInput`, `Input`, `Label`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `PinInput.Root` → `Control`, `HiddenInput`
- `PinInput.Control` → `Input`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
