# Dialog props

Check `DialogProps` in your installed `$lib/components/ui/dialog` entry (index.ts) for the complete local API.

- `title` (required) — `Snippet` — Required accessible title.
- `description` — `Snippet` — Optional accessible description.
- `trigger` — `string | Snippet<[PropsFn<'button'>]>` — What opens the dialog. A snippet renders your own element, such as Button, as the trigger and keeps all of its look: spread the props it receives onto one focusable element, {#snippet trigger(props)}<Button {...props()}>Open</Button>{/snippet}. A string renders as plain text in a native button. Leave it out for a dialog opened through parts.root.open.
- `children` — `Snippet` — Optional body content after the description.
- `closeLabel` — `Snippet` — Label of the close Button (variant="outline"); defaults to Close.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options.
- `parts.trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.backdrop` — Backdrop classes and DOM props.
- `parts.positioner` — Positioner classes; preserve functional positioning/scroll rules.
- `parts.content` — Surface classes, DOM events and ref.
- `parts.title` — Accessible title classes and DOM props.
- `parts.description` — Accessible description classes and DOM props.
- `parts.closeTrigger` — Close trigger props, merged into its Button.
