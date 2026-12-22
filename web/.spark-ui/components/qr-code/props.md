# QrCode props

Check `QrCodeProps` in your installed `$lib/components/ui/qr-code` entry (index.ts) for the complete local API.

- `label` (required) — `string` — Accessible description of what the code opens, such as "Link to the event page".
- `overlay` — `Snippet` — Logo or mark centered on the code. Use a high error level (parts.root.encoding) with it.
- `downloadLabel` — `Snippet` — Text of an optional button that saves the code as an image. Leave it out to hide the button.
- `fileName` — `string` — File name of the saved image.

## Parts

- `parts.root` — value/defaultValue, encoding ({ ecc }), pixelSize and onValueChange.
- `parts.frame` — SVG frame props.
- `parts.pattern` — Module path props.
- `parts.overlay` — Centered overlay props.
- `parts.downloadTrigger` — Download button props.
