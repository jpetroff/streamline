# FileUpload props

Check `FileUploadProps` in your installed `$lib/components/ui/file-upload` entry (index.ts) for the complete local API.

- `dropzoneText` — `Snippet` — Text inside the drop zone, before the browse button.
- `trigger` — `string | Snippet<[PropsFn<'button'>]>` — What opens the file picker, after the drop zone text. A snippet renders your own element, such as Button, as the trigger and keeps all of its look: spread the props it receives onto one focusable element, {#snippet trigger(props)}<Button {...props()}>Browse</Button>{/snippet}. A string renders as plain text in a native button. Defaults to the text "Browse files".
- `deleteLabel` — `string` — Accessible name of each remove button.
- `deleteIcon` — `Snippet` — Remove button icon. Defaults to the Tabler `x` icon.
- `itemIcon` — `Snippet` — Icon before each file name. Defaults to the Tabler `file` icon.

## Parts

- `parts.root` — accept, maxFiles, maxFileSize, onFileAccept, onFileReject, directory, disabled and name.
- `parts.dropzone` — Drop target props.
- `parts.trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.itemGroup` — File list props.
- `parts.item` — Props shared by file rows.
- `parts.itemName` — Props shared by file names.
- `parts.itemSizeText` — Props shared by file sizes.
- `parts.itemDeleteTrigger` — Props shared by remove buttons.
- `parts.hiddenInput` — Native input; preserve for forms.
