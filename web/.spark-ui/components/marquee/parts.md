# Marquee parts

Pass overrides through `parts` on `Marquee`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Marquee.Root` — side, speed, spacing, autoFill, pauseOnInteraction, loopCount, delay, reverse and paused.
- `parts.viewport` → `Marquee.Viewport` — Clipping viewport props.
- `parts.content` → `Marquee.Content` — Content strip props, shared by its repeated copies.
- `parts.item` → `Marquee.Item` — Props shared by items.

## Custom composition

- `Marquee` exposes `Content`, `Context`, `Edge`, `Item`, `Root`, `RootProvider`, `Viewport`

Nesting in the parts example (layout wrappers omitted)

- `Marquee.Root` → `Edge`, `Viewport`
- `Marquee.Viewport` → `Content`
- `Marquee.Content` → `Item`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
