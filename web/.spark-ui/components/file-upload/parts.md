# FileUpload parts

Pass overrides through `parts` on `FileUpload`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `FileUpload.Root` — accept, maxFiles, maxFileSize, onFileAccept, onFileReject, directory, disabled and name.
- `parts.dropzone` → `FileUpload.Dropzone` — Drop target props.
- `parts.trigger` → `FileUpload.Trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.itemGroup` → `FileUpload.ItemGroup` — File list props.
- `parts.item` → `FileUpload.Item` — Props shared by file rows.
- `parts.itemName` → `FileUpload.ItemName` — Props shared by file names.
- `parts.itemSizeText` → `FileUpload.ItemSizeText` — Props shared by file sizes.
- `parts.itemDeleteTrigger` → `FileUpload.ItemDeleteTrigger` — Props shared by remove buttons.
- `parts.hiddenInput` → `FileUpload.HiddenInput` — Native input; preserve for forms.

## Custom composition

- `FileUpload` exposes `ClearTrigger`, `Context`, `Dropzone`, `HiddenInput`, `Item`, `ItemDeleteTrigger`, `ItemGroup`, `ItemName`, `ItemPreview`, `ItemPreviewImage`, `ItemSizeText`, `Label`, `Root`, `RootProvider`, `Trigger`

Nesting in the parts example (layout wrappers omitted)

- `FileUpload.Root` → `Dropzone`, `ItemGroup`, `HiddenInput`
- `FileUpload.Dropzone` → `Trigger`
- `FileUpload.ItemGroup` → `Context`
- `FileUpload.Context` → `Item`
- `FileUpload.Item` → `ItemPreview`, `ItemName`, `ItemSizeText`, `ItemDeleteTrigger`
- `FileUpload.ItemPreview` → `ItemPreviewImage`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
