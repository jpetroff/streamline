# FloatingPanel parts

Pass overrides through `parts` on `FloatingPanel`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `FloatingPanel.Root` — Open/defaultOpen, defaultPosition, defaultSize, stage and callbacks.
- `parts.trigger` → `FloatingPanel.Trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.positioner` → `FloatingPanel.Positioner` — Floating positioning props.
- `parts.content` → `FloatingPanel.Content` — Panel surface props.
- `parts.dragTrigger` → `FloatingPanel.DragTrigger` — Draggable header props.
- `parts.header` → `FloatingPanel.Header` — Header layout props.
- `parts.title` → `FloatingPanel.Title` — Accessible title props.
- `parts.control` → `FloatingPanel.Control` — Window control group props.
- `parts.closeTrigger` → `FloatingPanel.CloseTrigger` — Close trigger props, merged into its Button.
- `parts.body` → `FloatingPanel.Body` — Body layout props.
- `parts.resizeTrigger` → `FloatingPanel.ResizeTrigger` — Bottom-right resize handle props.

## Custom composition

- `FloatingPanel` exposes `Body`, `CloseTrigger`, `Content`, `Context`, `Control`, `DragTrigger`, `Header`, `Positioner`, `ResizeTrigger`, `RootProvider`, `Root`, `StageTrigger`, `Title`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `FloatingPanel.Root` → `Trigger`, `Positioner`
- `FloatingPanel.Positioner` → `Content`
- `FloatingPanel.Content` → `DragTrigger`, `Body`, `ResizeTrigger`
- `FloatingPanel.DragTrigger` → `Header`
- `FloatingPanel.Header` → `Title`, `Control`
- `FloatingPanel.Control` → `StageTrigger`, `CloseTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
