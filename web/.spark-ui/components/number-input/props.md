# NumberInput props

Check `NumberInputProps` in your installed `$lib/components/ui/number-input` entry (index.ts) for the complete local API.

- `decrementIcon` — `Snippet` — Decrease button icon. Defaults to the Tabler `minus` icon.
- `incrementIcon` — `Snippet` — Increase button icon. Defaults to the Tabler `plus` icon.

## Parts

- `parts.root` — Value/defaultValue, min, max, step, disabled, name and change callbacks.
- `parts.control` — Layout around the input and step buttons.
- `parts.input` — Input classes, placeholder, ref and events.
- `parts.decrementTrigger` — Decrease trigger props, merged into its icon-only Button (variant="outline").
- `parts.incrementTrigger` — Increase trigger props, merged into its icon-only Button (variant="outline").
