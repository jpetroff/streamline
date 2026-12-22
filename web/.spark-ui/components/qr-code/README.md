# QrCode

Encode a value as a QR code. Give the code a label and provide a text or link alternative.

```svelte
<script lang="ts">
  import { QrCode } from '$lib/components/ui/qr-code'
</script>

<QrCode label="Docs" parts={{ root: { value: "https://example.org/docs" } }} />
```

The frame labels the encoded pattern.

Registry item: `qr-code-svelte`. See `guide installation` if missing.
