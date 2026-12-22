# Tour props

Check `TourProps` in your installed `$lib/components/ui/tour` entry (index.ts) for the complete local API.

- `tour` (required) — `ComponentProps<typeof ComponentParts.Root>['tour']` — The tour returned by useTour({ steps }). Start it with tour.start(). Mount this component at document level, or wrap it in Portal, so the backdrop covers the page.
- `closeLabel` — `string` — Accessible name of the close button.
- `closeIcon` — `Snippet` — Close button icon. Defaults to the Tabler `x` icon.

## Parts

- `parts.root` — Presence options such as lazyMount and unmountOnExit.
- `parts.backdrop` — Page scrim props.
- `parts.spotlight` — Target highlight props.
- `parts.positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` — Step panel props.
- `parts.closeTrigger` — Close button props.
- `parts.title` — Step title props; the text comes from the step.
- `parts.description` — Step description props; the text comes from the step.
- `parts.progressText` — "Step 1 of 3" props.
- `parts.control` — Action row props.
- `parts.actionTrigger` — Props shared by step actions; each action comes from the step.
