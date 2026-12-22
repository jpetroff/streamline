# FloatingPanel props

Check `FloatingPanelProps` in your installed `$lib/components/ui/floating-panel` entry (index.ts) for the complete local API.

- `title` (required) — `Snippet` — Accessible panel title.
- `trigger` (required) — `string | Snippet<[PropsFn<'button'>]>` — What opens the panel. A snippet renders your own element, such as Button, as the trigger and keeps all of its look: spread the props it receives onto one focusable element, {#snippet trigger(props)}<Button {...props()}>Open notes</Button>{/snippet}. A string renders as plain text in a native button.
- `closeLabel` — `Snippet` — Label of the close Button (variant="ghost", size="sm") in the header; defaults to Close.
- `children` — `Snippet` — Panel body content.

## Parts

- `parts.root` — Open/defaultOpen, defaultPosition, defaultSize, stage and callbacks.
- `parts.trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.positioner` — Floating positioning props.
- `parts.content` — Panel surface props.
- `parts.dragTrigger` — Draggable header props.
- `parts.header` — Header layout props.
- `parts.title` — Accessible title props.
- `parts.control` — Window control group props.
- `parts.closeTrigger` — Close trigger props, merged into its Button.
- `parts.body` — Body layout props.
- `parts.resizeTrigger` — Bottom-right resize handle props.
