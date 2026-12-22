# Transfer a destination between devices

Let people open the same destination by scanning or following a readable alternative.

- **ID** qr-code
- **Context** A person moves a link or payload to another device.
- **Problem** A code alone is unusable without a camera and gives little evidence of its destination.
- **Forces** Quick transfer competes with readability and trustworthy context.
- **Solution** Name the destination, display its code and provide the text or link alongside it.
- **Components** `qr-code` receives the payload through `parts.root.value` and a `label`. The app owns the destination, alternative link and optional downloadable image.
- **Rules** Must preserve a text route. Prefer an unobstructed code; avoid overlays that prevent scanning.
- **Variations** Use `clipboard` when the destination stays on the same device.
- **Relationships** Supports sharing. See `guide pattern-clipboard` and `guide pattern-download-trigger`.
- **Verification** Scan on the intended device and follow the alternative link; verify both resolve to the exact same payload.
