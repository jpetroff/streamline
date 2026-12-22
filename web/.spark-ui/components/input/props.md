# Input props

Check `InputProps` in your installed `$lib/components/ui/input` entry (index.ts) for the complete local API.

- `clearable` — `boolean` — Show an inline clear button while the input has a value. It sets the value to '' through the native setter and dispatches an `input` event, so bound values and form libraries see an ordinary edit, then focuses the input. Hidden while disabled or read-only.
- `clearLabel` — `string` — Accessible name and tooltip of the clear button.
- `clearIcon` — `Snippet` — Clear button icon. Defaults to the Tabler `x` icon.
- `startIcon` — `Snippet` — Leading icon inside the control box, rendered in the shared icon slot.
- `endIcon` — `Snippet` — Trailing icon inside the control box, rendered in the shared icon slot.
- `endSlot` — `Snippet` — Extra items after the native control inside the box, such as an action button.

## Parts

- `parts.control` — Box around the native control and its icons; it shows focus with :focus-within.
