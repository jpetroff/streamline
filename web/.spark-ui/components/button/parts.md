# Button parts

Pass overrides through `parts` on `Button`. Conditional parts render only when their content or option is enabled.

- `parts.button` → `Button.Root` — Native button events, ref, disabled, type, variant and size.
- `parts.icon` → `Button.Icon` — Leading icon slot.
- `parts.label` → `Button.Label` — Label text.
- `parts.shortcut` → `Button.Shortcut` — Shortcut chip.
- `parts.endIcon` → `Button.Icon` — Trailing icon slot.

## Custom composition

- `Button` exposes `Root`, `Icon`, `Label`, `Shortcut`

Nesting in the parts example (layout wrappers omitted)

- `Button.Root` → `Icon`, `Label`, `Shortcut`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
