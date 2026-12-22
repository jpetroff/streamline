# PinInput props

Check `PinInputProps` in your installed `$lib/components/ui/pin-input` entry (index.ts) for the complete local API.

- `length` — `number` — Number of single-character boxes.

## Parts

- `parts.root` — value/defaultValue, onValueComplete, type, mask, otp, placeholder, disabled and name.
- `parts.control` — Row of boxes.
- `parts.input` — Props shared by the boxes; each index comes from length.
- `parts.hiddenInput` — Native input; preserve for forms.
