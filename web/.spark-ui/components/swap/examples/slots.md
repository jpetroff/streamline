# Swap / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Swap } from '$lib/components/ui/swap'
</script>

<Swap parts={{ root: { swap: true } }}>
  {#snippet on()}<span aria-hidden="true">✓</span> Saved{/snippet}
  {#snippet off()}<span aria-hidden="true">…</span> Saving{/snippet}
</Swap>
```
