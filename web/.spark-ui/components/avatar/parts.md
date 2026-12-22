# Avatar parts

Pass overrides through `parts` on `Avatar`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Avatar.Root` — onStatusChange and root DOM props.
- `parts.image` → `Avatar.Image` — Image props; src and alt come from the wrapper.
- `parts.fallback` → `Avatar.Fallback` — Fallback props.

## Custom composition

- `Avatar` exposes `Context`, `Fallback`, `Image`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `Avatar.Root` → `Fallback`, `Image`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
