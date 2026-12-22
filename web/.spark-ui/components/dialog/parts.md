# Dialog parts

Pass overrides through `parts` on `Dialog`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Dialog.Root` — open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options.
- `parts.trigger` → `Dialog.Trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.backdrop` → `Dialog.Backdrop` — Backdrop classes and DOM props.
- `parts.positioner` → `Dialog.Positioner` — Positioner classes; preserve functional positioning/scroll rules.
- `parts.content` → `Dialog.Content` — Surface classes, DOM events and ref.
- `parts.title` → `Dialog.Title` — Accessible title classes and DOM props.
- `parts.description` → `Dialog.Description` — Accessible description classes and DOM props.
- `parts.closeTrigger` → `Dialog.CloseTrigger` — Close trigger props, merged into its Button.

## Custom composition

- `Dialog` exposes `Backdrop`, `CloseTrigger`, `Content`, `Context`, `Description`, `Positioner`, `Root`, `RootProvider`, `Title`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `Dialog.Root` → `Trigger`, `Backdrop`, `Positioner`
- `Dialog.Positioner` → `Content`
- `Dialog.Content` → `Title`, `CloseTrigger`, `Description`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
