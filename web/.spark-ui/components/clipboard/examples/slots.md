# Clipboard / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Clipboard } from '$lib/components/ui/clipboard'
</script>

<Clipboard parts={{ root: { value: 'https://example.com/s/3f9a' } }}>
  {#snippet label()}Share link <small>(anyone with the link can view)</small>{/snippet}
  {#snippet icon()}🔗{/snippet}
  {#snippet copiedIcon()}📋{/snippet}
</Clipboard>
```
