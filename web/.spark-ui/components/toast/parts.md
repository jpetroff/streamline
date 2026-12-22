# Toast parts

Pass overrides through `parts` on `Toast`. Conditional parts render only when their content or option is enabled.

- `parts.toaster` → `Toaster` — Notification region label and layout props.
- `parts.root` → `Toast.Root` — Individual toast surface props.
- `parts.title` → `Toast.Title` — Notification title props.
- `parts.description` → `Toast.Description` — Notification description props.
- `parts.closeTrigger` → `Toast.CloseTrigger` — Dismiss trigger props, merged into its Button (variant="outline").

## Custom composition

- `Toast` exposes `ActionTrigger`, `CloseTrigger`, `Context`, `Description`, `Root`, `Title`

Nesting in the parts example (layout wrappers omitted)

- `Toast.Root` → `Title`, `Description`, `ActionTrigger`, `CloseTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
