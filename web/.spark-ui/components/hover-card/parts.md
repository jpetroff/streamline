# HoverCard parts

Pass overrides through `parts` on `HoverCard`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `HoverCard.Root` — Open/defaultOpen, openDelay, closeDelay, positioning and callbacks.
- `parts.trigger` → `HoverCard.Trigger` — Trigger button classes, events and optional asChild composition.
- `parts.positioner` → `HoverCard.Positioner` — Positioning wrapper props.
- `parts.content` → `HoverCard.Content` — Card surface props.

## Custom composition

- `HoverCard` exposes `Arrow`, `ArrowTip`, `Content`, `Context`, `Positioner`, `Root`, `RootProvider`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `HoverCard.Root` → `Trigger`, `Positioner`
- `HoverCard.Positioner` → `Content`
- `HoverCard.Content` → `Arrow`
- `HoverCard.Arrow` → `ArrowTip`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
