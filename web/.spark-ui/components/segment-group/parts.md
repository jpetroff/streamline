# SegmentGroup parts

Pass overrides through `parts` on `SegmentGroup`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `SegmentGroup.Root` — Value/defaultValue, onValueChange, disabled, name and orientation (horizontal by default).
- `parts.item` → `SegmentGroup.Item` — Props shared by items; value and disabled come from items.
- `parts.itemControl` → `SegmentGroup.ItemControl` — Visual selection control.
- `parts.itemText` → `SegmentGroup.ItemText` — Item text props.
- `parts.itemHiddenInput` → `SegmentGroup.ItemHiddenInput` — Native inputs; preserve for form submission.

## Custom composition

- `SegmentGroup` exposes `Context`, `Indicator`, `ItemContext`, `ItemControl`, `ItemHiddenInput`, `ItemText`, `Item`, `Label`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `SegmentGroup.Root` → `Indicator`, `Item`
- `SegmentGroup.Item` → `ItemControl`, `ItemText`, `ItemHiddenInput`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
