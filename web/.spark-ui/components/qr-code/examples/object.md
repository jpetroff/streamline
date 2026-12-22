# QrCode / object

Use the assembled component.

```svelte
<script lang="ts">
  import { QrCode } from '$lib/components/ui/qr-code'
</script>

<QrCode
  label="Wi-Fi network QR code"
  fileName="guest-wifi.png"
  parts={{
    root: { value: 'WIFI:T:WPA;S:Guest;P:welcome42;;', pixelSize: 6 },
    frame: { class: 'wifi-qr' },
  }}
/>
```
