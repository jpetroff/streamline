# Tooltip parts

Pass overrides through `parts` on `Tooltip`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Tooltip.Root` — open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled.
- `parts.trigger` → `Tooltip.Trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.positioner` → `Tooltip.Positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` → `Tooltip.Content` — Surface props.
- `parts.arrow` → `Tooltip.Arrow` — Arrow props.

## Custom composition

- `Tooltip` exposes `Arrow`, `ArrowTip`, `Content`, `Context`, `Positioner`, `Root`, `RootProvider`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Tooltip.Root` → `Trigger`, `Positioner`
- `Tooltip.Positioner` → `Content`
- `Tooltip.Content` → `Arrow`
- `Tooltip.Arrow` → `ArrowTip`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
