# Swap parts

Pass overrides through `parts` on `Swap`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Swap.Root` — Controlled swap state, lazyMount and unmountOnExit. This is a display primitive; supply your own interactive trigger.
- `parts.onIndicator` → `Swap.Indicator` — On-state content props.
- `parts.offIndicator` → `Swap.Indicator` — Off-state content props.

## Custom composition

- `Swap` exposes `Indicator`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `Swap.Root` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
