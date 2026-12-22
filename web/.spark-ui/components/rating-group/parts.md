# RatingGroup parts

Pass overrides through `parts` on `RatingGroup`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `RatingGroup.Root` — count, value/defaultValue, allowHalf, onValueChange, readOnly, disabled and name.
- `parts.control` → `RatingGroup.Control` — Row of items.
- `parts.item` → `RatingGroup.Item` — Props shared by items; the index comes from the rating count.
- `parts.hiddenInput` → `RatingGroup.HiddenInput` — Native input; preserve for forms.

## Custom composition

- `RatingGroup` exposes `Context`, `Control`, `HiddenInput`, `ItemContext`, `Item`, `Label`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `RatingGroup.Root` → `Control`, `HiddenInput`
- `RatingGroup.Control` → `Context`
- `RatingGroup.Context` → `Item`
- `RatingGroup.Item` → `ItemContext`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
