# Tour parts

Pass overrides through `parts` on `Tour`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Tour.Root` — Presence options such as lazyMount and unmountOnExit.
- `parts.backdrop` → `Tour.Backdrop` — Page scrim props.
- `parts.spotlight` → `Tour.Spotlight` — Target highlight props.
- `parts.positioner` → `Tour.Positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` → `Tour.Content` — Step panel props.
- `parts.closeTrigger` → `Tour.CloseTrigger` — Close button props.
- `parts.title` → `Tour.Title` — Step title props; the text comes from the step.
- `parts.description` → `Tour.Description` — Step description props; the text comes from the step.
- `parts.progressText` → `Tour.ProgressText` — "Step 1 of 3" props.
- `parts.control` → `Tour.Control` — Action row props.
- `parts.actionTrigger` → `Tour.ActionTrigger` — Props shared by step actions; each action comes from the step.

## Custom composition

- `Tour` exposes `ActionTrigger`, `Actions`, `Arrow`, `ArrowTip`, `Backdrop`, `CloseTrigger`, `Content`, `Context`, `Control`, `Description`, `Positioner`, `ProgressText`, `Root`, `Spotlight`, `Title`

Nesting in the parts example (layout wrappers omitted)

- `Tour.Root` → `Backdrop`, `Spotlight`, `Positioner`
- `Tour.Positioner` → `Content`
- `Tour.Content` → `Arrow`, `ProgressText`, `CloseTrigger`, `Title`, `Description`, `Control`
- `Tour.Arrow` → `ArrowTip`
- `Tour.Control` → `Actions`
- `Tour.Actions` → `ActionTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
