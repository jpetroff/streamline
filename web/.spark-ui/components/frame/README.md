# Frame

Render children in a separate iframe document. Give the frame a title and provide styles within that document.

```svelte
<script lang="ts">
  import { Frame } from '$lib/components/ui/frame'
</script>

<Frame title="Print preview"><p>Invoice</p></Frame>
```

title labels the iframe. head supplies additional head content. onMount and onUnmount follow the frame lifecycle.

Registry item: `frame-svelte`. See `guide installation` if missing.
