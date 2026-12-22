# Checkbox props

Check `CheckboxProps` in your installed `$lib/components/ui/checkbox` entry (index.ts) for the complete local API.

- `children` — `Snippet` — Text beside the control; it is the click target and the accessible name. Leave it out when a surrounding Field labels the control.
- `indicator` — `Snippet` — Checked mark content. Defaults to the Tabler `check` icon; pass an icon snippet to replace it.
- `indeterminateIndicator` — `Snippet` — Mixed-state mark content. Defaults to the Tabler `minus` icon.

## Parts

- `parts.root` — checked/defaultChecked, onCheckedChange, disabled, invalid, name and value.
- `parts.control` — Visual box; add className/class here.
- `parts.indicator` — Checked indicator props; its children are supplied by the wrapper.
- `parts.indeterminateIndicator` — Mixed-state indicator; indeterminate is fixed by the wrapper.
- `parts.label` — Label classes and DOM events.
- `parts.hiddenInput` — Native form input; preserve this part for submission and accessibility.
