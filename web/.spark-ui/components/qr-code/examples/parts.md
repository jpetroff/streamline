# QrCode / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { QrCode } from '$lib/components/ui/qr-code'
</script>

<QrCode.Root value="https://example.com/menu" encoding={{ ecc: 'H' }}>
  <figure style="margin: 0; text-align: center">
    <QrCode.Frame role="img" aria-label="QR code for the menu">
      <QrCode.Pattern />
    </QrCode.Frame>
    <figcaption>Scan for today’s menu</figcaption>
  </figure>
  <QrCode.DownloadTrigger fileName="menu.png" mimeType="image/png">Download PNG</QrCode.DownloadTrigger>
</QrCode.Root>
```
