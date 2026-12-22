# PasswordInput parts

Pass overrides through `parts` on `PasswordInput`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `PasswordInput.Root` — visible/defaultVisible, onVisibilityChange, disabled, invalid, readOnly and autoComplete.
- `parts.control` → `PasswordInput.Control` — Box around the input and button.
- `parts.input` → `PasswordInput.Input` — Password input props, such as name and placeholder.
- `parts.visibilityTrigger` → `PasswordInput.VisibilityTrigger` — Visibility button props.
- `parts.indicator` → `PasswordInput.Indicator` — Icon swap props.

## Custom composition

- `PasswordInput` exposes `Context`, `Control`, `Indicator`, `Input`, `Label`, `Root`, `RootProvider`, `VisibilityTrigger`

Nesting in the parts example (layout wrappers omitted)

- `PasswordInput.Root` → `Control`
- `PasswordInput.Control` → `Input`, `VisibilityTrigger`
- `PasswordInput.VisibilityTrigger` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
