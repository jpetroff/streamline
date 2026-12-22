# TagsInput props

Check `TagsInputProps` in your installed `$lib/components/ui/tags-input` entry (index.ts) for the complete local API.

- `placeholder` — `string` — Input hint.
- `clearLabel` — `string` — Accessible name of the clear-all button.
- `deleteIcon` — `Snippet` — Tag delete icon. Defaults to the Tabler `x` icon.

## Parts

- `parts.root` — value/defaultValue, max, allowDuplicates, delimiter, editable, validate, onValueChange and name.
- `parts.control` — Box around the tags and input.
- `parts.item` — Props shared by tags.
- `parts.itemPreview` — Props shared by tag chips.
- `parts.itemText` — Props shared by tag text.
- `parts.itemDeleteTrigger` — Props shared by tag delete buttons.
- `parts.itemInput` — Props shared by inline tag editors.
- `parts.input` — New-tag input props.
- `parts.clearTrigger` — Clear-all button props.
- `parts.hiddenInput` — Native input; preserve for forms.
