# Popover parts

Pass overrides through `parts` on `Popover`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Popover.Root` — open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options.
- `parts.trigger` → `Popover.Trigger` — Trigger events/classes; React asChild accepts one element, Svelte asChild is a snippet.
- `parts.positioner` → `Popover.Positioner` — Positioner classes; preserve functional positioning/scroll rules.
- `parts.content` → `Popover.Content` — Surface classes, DOM events and ref.
- `parts.title` → `Popover.Title` — Accessible title classes and DOM props.
- `parts.description` → `Popover.Description` — Accessible description classes and DOM props.
- `parts.closeTrigger` → `Popover.CloseTrigger` — Close button classes/events and optional asChild composition.

## Custom composition

- `Popover` exposes `Anchor`, `Arrow`, `ArrowTip`, `CloseTrigger`, `Content`, `Context`, `Description`, `Indicator`, `Positioner`, `Root`, `RootProvider`, `Title`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Popover.Root` → `Trigger`, `Positioner`
- `Popover.Positioner` → `Content`
- `Popover.Content` → `Arrow`, `Title`, `CloseTrigger`, `Description`
- `Popover.Arrow` → `ArrowTip`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
