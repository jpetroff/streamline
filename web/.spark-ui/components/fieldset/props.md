# Fieldset props

Check `FieldsetProps` in your installed `$lib/components/ui/fieldset` entry (index.ts) for the complete local API.

- `legend` (required) — `Snippet` — Group caption.
- `helperText` — `Snippet` — Supporting text under the group.
- `errorText` — `Snippet` — Message shown while parts.root.invalid is true.
- `children` — `Snippet` — Controls in the group, such as Field, Checkbox or RadioGroup. The legend names a RadioGroup or SegmentGroup inside.

## Parts

- `parts.root` — invalid, disabled and native fieldset props.
- `parts.legend` — Legend props.
- `parts.helperText` — Helper text props.
- `parts.errorText` — Error text props.
