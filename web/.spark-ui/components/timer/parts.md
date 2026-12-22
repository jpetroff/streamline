# Timer parts

Pass overrides through `parts` on `Timer`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Timer.Root` — countdown, startMs, targetMs, autoStart, interval, onTick and onComplete.
- `parts.area` → `Timer.Area` — Time display props.
- `parts.item` → `Timer.Item` — Props shared by the unit values.
- `parts.separator` → `Timer.Separator` — Props shared by the colons.
- `parts.control` → `Timer.Control` — Button row props.
- `parts.actionTrigger` → `Timer.ActionTrigger` — Props shared by the buttons.

## Custom composition

- `Timer` exposes `ActionTrigger`, `Area`, `Context`, `Control`, `Item`, `RootProvider`, `Root`, `Separator`

Nesting in the parts example (layout wrappers omitted)

- `Timer.Root` → `Area`, `Control`
- `Timer.Area` → `Item`, `Separator`
- `Timer.Control` → `ActionTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
