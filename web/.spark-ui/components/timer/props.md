# Timer props

Check `TimerProps` in your installed `$lib/components/ui/timer` entry (index.ts) for the complete local API.

- `label` (required) — `string` — Accessible name of the time display.
- `units` — `TimerUnit[]` — Units shown, in order, separated by colons.
- `actions` — `{ action: TimerAction; label: string }[]` — Buttons, in order. Each only shows when its action is available.

## Parts

- `parts.root` — countdown, startMs, targetMs, autoStart, interval, onTick and onComplete.
- `parts.area` — Time display props.
- `parts.item` — Props shared by the unit values.
- `parts.separator` — Props shared by the colons.
- `parts.control` — Button row props.
- `parts.actionTrigger` — Props shared by the buttons.
