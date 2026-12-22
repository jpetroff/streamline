# Splitter parts

Pass overrides through `parts` on `Splitter`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Splitter.Root` — orientation, onResize, onResizeEnd and keyboardResizeBy. Panels and sizes come from panels.
- `parts.panel` → `Splitter.Panel` — Props shared by panels.
- `parts.resizeTrigger` → `Splitter.ResizeTrigger` — Props shared by resize handles.
- `parts.resizeTriggerIndicator` → `Splitter.ResizeTriggerIndicator` — Grip mark inside each handle.

## Custom composition

- `Splitter` exposes `Context`, `Panel`, `ResizeTrigger`, `ResizeTriggerIndicator`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `Splitter.Root` → `Panel`, `ResizeTrigger`
- `Splitter.ResizeTrigger` → `ResizeTriggerIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
