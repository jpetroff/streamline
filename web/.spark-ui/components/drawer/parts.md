# Drawer parts

Pass overrides through `parts` on `Drawer`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Drawer.Root` — open/defaultOpen, onOpenChange, swipeDirection, snapPoints, modal and closeOnInteractOutside.
- `parts.trigger` → `Drawer.Trigger` — Trigger props.
- `parts.backdrop` → `Drawer.Backdrop` — Scrim props.
- `parts.positioner` → `Drawer.Positioner` — Fixed positioning wrapper; preserve functional layout rules.
- `parts.content` → `Drawer.Content` — Panel props.
- `parts.grabber` → `Drawer.Grabber` — Drag handle props.
- `parts.title` → `Drawer.Title` — Title props.
- `parts.description` → `Drawer.Description` — Description props.
- `parts.closeTrigger` → `Drawer.CloseTrigger` — Close button props.

## Custom composition

- `Drawer` exposes `Backdrop`, `CloseTrigger`, `Content`, `Description`, `Context`, `Positioner`, `Grabber`, `GrabberIndicator`, `Root`, `RootProvider`, `Title`, `Trigger`, `Indent`, `IndentBackground`, `Stack`, `SwipeArea`

Nesting in the parts example (layout wrappers omitted)

- `Drawer.Root` → `Trigger`, `Backdrop`, `Positioner`
- `Drawer.Positioner` → `Content`
- `Drawer.Content` → `Grabber`, `Title`, `CloseTrigger`, `Description`
- `Drawer.Grabber` → `GrabberIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
