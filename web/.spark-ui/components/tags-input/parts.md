# TagsInput parts

Pass overrides through `parts` on `TagsInput`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `TagsInput.Root` — value/defaultValue, max, allowDuplicates, delimiter, editable, validate, onValueChange and name.
- `parts.control` → `TagsInput.Control` — Box around the tags and input.
- `parts.item` → `TagsInput.Item` — Props shared by tags.
- `parts.itemPreview` → `TagsInput.ItemPreview` — Props shared by tag chips.
- `parts.itemText` → `TagsInput.ItemText` — Props shared by tag text.
- `parts.itemDeleteTrigger` → `TagsInput.ItemDeleteTrigger` — Props shared by tag delete buttons.
- `parts.itemInput` → `TagsInput.ItemInput` — Props shared by inline tag editors.
- `parts.input` → `TagsInput.Input` — New-tag input props.
- `parts.clearTrigger` → `TagsInput.ClearTrigger` — Clear-all button props.
- `parts.hiddenInput` → `TagsInput.HiddenInput` — Native input; preserve for forms.

The assembled preview renders `Tag.Root` and `Tag.Text` through the Ark parts. Keep the existing `itemPreview` and `itemText` overrides. TagsInput owns focus, editing and removal.

## Custom composition

- `TagsInput` exposes `Root`, `RootProvider`, `Context`, `Label`, `Control`, `Input`, `ClearTrigger`, `HiddenInput`, `Item`, `ItemContext`, `ItemText`, `ItemDeleteTrigger`, `ItemInput`, `ItemPreview`

Nesting in the parts example (layout wrappers omitted)

- `TagsInput.Root` → `Control`, `Context`, `HiddenInput`
- `TagsInput.Control` → `Context`, `Input`
- `TagsInput.Context` → `Item`
- `TagsInput.Item` → `ItemPreview`, `ItemInput`
- `TagsInput.ItemPreview` → `ItemText`, `ItemDeleteTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
