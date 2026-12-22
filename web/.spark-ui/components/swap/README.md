# Swap

Switch between two visual states. Keep an accessible text equivalent for each state.

```svelte
<script lang="ts">
  import { Swap } from '$lib/components/ui/swap'
</script>

<Swap parts={{ root: { swap: true } }}>{#snippet on()}Saved{/snippet}{#snippet off()}Unsaved{/snippet}</Swap>
```

Two indicators share one boolean state.

Registry item: `swap-svelte`. See `guide installation` if missing.
