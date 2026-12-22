# Editable parts

Pass overrides through `parts` on `Editable`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Editable.Root` — value/defaultValue, placeholder, activationMode, submitMode, onValueCommit, disabled and maxLength.
- `parts.area` → `Editable.Area` — Area that holds the preview and the input.
- `parts.input` → `Editable.Input` — Input props while editing.
- `parts.preview` → `Editable.Preview` — Read-mode text props.
- `parts.control` → `Editable.Control` — Button row props.
- `parts.editTrigger` → `Editable.EditTrigger` — Edit trigger props, merged into its Button.
- `parts.submitTrigger` → `Editable.SubmitTrigger` — Save trigger props, merged into its Button.
- `parts.cancelTrigger` → `Editable.CancelTrigger` — Cancel trigger props, merged into its Button.

## Custom composition

- `Editable` exposes `Area`, `CancelTrigger`, `Context`, `Control`, `EditTrigger`, `Input`, `Label`, `Preview`, `Root`, `RootProvider`, `SubmitTrigger`

Nesting in the parts example (layout wrappers omitted)

- `Editable.Root` → `Area`, `Control`
- `Editable.Area` → `Input`, `Preview`
- `Editable.Control` → `Context`
- `Editable.Context` → `SubmitTrigger`, `CancelTrigger`, `EditTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
