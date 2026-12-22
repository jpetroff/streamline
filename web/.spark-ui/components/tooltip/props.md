# Tooltip props

Check `TooltipProps` in your installed `$lib/components/ui/tooltip` entry (index.ts) for the complete local API.

- `content` (required) — `Snippet` — Tooltip text. Keep it short and non-interactive.
- `trigger` (required) — `string | Snippet<[PropsFn<'button'>]>` — The trigger. A snippet renders your own element, such as Button, as the trigger and keeps all of its look: spread the props it receives onto one focusable element, {#snippet trigger(props)}<Button {...props()}>Copy</Button>{/snippet}. A string renders as plain text in a native button.
- `showArrow` — `boolean` — Renders the pointing arrow.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled.
- `parts.trigger` — Trigger props, merged into the element the trigger snippet renders.
- `parts.positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` — Surface props.
- `parts.arrow` — Arrow props.
