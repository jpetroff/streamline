# Steps parts

Pass overrides through `parts` on `Steps`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Steps.Root` — step/defaultStep, onStepChange, onStepComplete, linear and orientation. The count comes from items.
- `parts.list` → `Steps.List` — Step list props.
- `parts.item` → `Steps.Item` — Props shared by list items.
- `parts.trigger` → `Steps.Trigger` — Props shared by step buttons.
- `parts.indicator` → `Steps.Indicator` — Props shared by the numbered markers.
- `parts.separator` → `Steps.Separator` — Props shared by connectors between steps.
- `parts.content` → `Steps.Content` — Props shared by step panels.
- `parts.completedContent` → `Steps.CompletedContent` — Completion panel props.
- `parts.prevTrigger` → `Steps.PrevTrigger` — Back trigger props, merged into its Button.
- `parts.nextTrigger` → `Steps.NextTrigger` — Next trigger props, merged into its Button.

## Custom composition

- `Steps` exposes `CompletedContent`, `Content`, `Context`, `Indicator`, `Item`, `ItemContext`, `List`, `NextTrigger`, `PrevTrigger`, `Progress`, `Root`, `RootProvider`, `Separator`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Steps.Root` → `List`, `Content`, `CompletedContent`, `PrevTrigger`, `NextTrigger`
- `Steps.List` → `Item`
- `Steps.Item` → `Trigger`, `Separator`
- `Steps.Trigger` → `Indicator`
- `Steps.Indicator` → `ItemContext`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
