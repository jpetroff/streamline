# QrCode parts

Pass overrides through `parts` on `QrCode`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `QrCode.Root` — value/defaultValue, encoding ({ ecc }), pixelSize and onValueChange.
- `parts.frame` → `QrCode.Frame` — SVG frame props.
- `parts.pattern` → `QrCode.Pattern` — Module path props.
- `parts.overlay` → `QrCode.Overlay` — Centered overlay props.
- `parts.downloadTrigger` → `QrCode.DownloadTrigger` — Download button props.

## Custom composition

- `QrCode` exposes `Context`, `DownloadTrigger`, `Frame`, `Overlay`, `Pattern`, `RootProvider`, `Root`

Nesting in the parts example (layout wrappers omitted)

- `QrCode.Root` → `Frame`, `DownloadTrigger`
- `QrCode.Frame` → `Pattern`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
