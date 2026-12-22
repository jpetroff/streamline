# Fieldset parts

Pass overrides through `parts` on `Fieldset`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Fieldset.Root` — invalid, disabled and native fieldset props.
- `parts.legend` → `Fieldset.Legend` — Legend props.
- `parts.helperText` → `Fieldset.HelperText` — Helper text props.
- `parts.errorText` → `Fieldset.ErrorText` — Error text props.

## Custom composition

- `Fieldset` exposes `Root`, `RootProvider`, `Context`, `Legend`, `HelperText`, `ErrorText`

Nesting in the parts example (layout wrappers omitted)

- `Fieldset.Root` → `Legend`, `HelperText`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
