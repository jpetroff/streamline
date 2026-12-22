# Editable props

Check `EditableProps` in your installed `$lib/components/ui/editable` entry (index.ts) for the complete local API.

- `editLabel` — `string` — Label of the Edit Button (variant="outline"), also its accessible name.
- `submitLabel` — `string` — Label of the Save Button (variant="default"), also its accessible name.
- `cancelLabel` — `string` — Label of the Cancel Button (variant="outline"), also its accessible name.

## Parts

- `parts.root` — value/defaultValue, placeholder, activationMode, submitMode, onValueCommit, disabled and maxLength.
- `parts.area` — Area that holds the preview and the input.
- `parts.input` — Input props while editing.
- `parts.preview` — Read-mode text props.
- `parts.control` — Button row props.
- `parts.editTrigger` — Edit trigger props, merged into its Button.
- `parts.submitTrigger` — Save trigger props, merged into its Button.
- `parts.cancelTrigger` — Cancel trigger props, merged into its Button.
