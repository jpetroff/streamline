# Collapsible parts

Pass overrides through `parts` on `Collapsible`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Collapsible.Root` — open/defaultOpen, onOpenChange, disabled and lazyMount/unmountOnExit.
- `parts.trigger` → `Collapsible.Trigger` — Toggle button props.
- `parts.indicator` → `Collapsible.Indicator` — Open-state marker props.
- `parts.content` → `Collapsible.Content` — Collapsible region props.

## Custom composition

- `Collapsible` exposes `Content`, `Context`, `Indicator`, `Root`, `RootProvider`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Collapsible.Root` → `Trigger`, `Content`
- `Collapsible.Trigger` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
