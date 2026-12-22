# Swap / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Swap } from '$lib/components/ui/swap'
</script>

{#snippet on()}Online{/snippet}
{#snippet off()}Offline{/snippet}

<Swap
  {on}
  {off}
  parts={{
    root: { swap: navigator.onLine, title: 'Connection status' },
    onIndicator: { class: 'status-online' },
    offIndicator: { class: 'status-offline' },
  }}
/>
```
