# Tabs parts

Pass overrides through `parts` on `Tabs`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Tabs.Root` — Value/defaultValue, onValueChange, orientation (horizontal by default) and activationMode.
- `parts.list` → `Tabs.List` — Tab list props.
- `parts.trigger` → `Tabs.Trigger` — Props shared by tabs; values and disabled states come from items.
- `parts.content` → `Tabs.Content` — Panel props; value is supplied by each item.

## Custom composition

- `Tabs` exposes `Content`, `Context`, `Indicator`, `List`, `RootProvider`, `Root`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Tabs.Root` → `List`, `Content`
- `Tabs.List` → `Trigger`, `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
