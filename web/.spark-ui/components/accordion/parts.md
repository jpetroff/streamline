# Accordion parts

Pass overrides through `parts` on `Accordion`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Accordion.Root` — Value/defaultValue, multiple, collapsible, onValueChange and orientation.
- `parts.item` → `Accordion.Item` — Props shared by items; value and disabled come from items.
- `parts.itemTrigger` → `Accordion.ItemTrigger` — Heading button props.
- `parts.itemIndicator` → `Accordion.ItemIndicator` — Open-state marker props.
- `parts.itemContent` → `Accordion.ItemContent` — Collapsible panel props.

## Custom composition

- `Accordion` exposes `Context`, `Item`, `ItemContent`, `ItemContext`, `ItemIndicator`, `ItemTrigger`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `Accordion.Root` → `Item`
- `Accordion.Item` → `ItemTrigger`, `ItemContent`
- `Accordion.ItemTrigger` → `ItemIndicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
