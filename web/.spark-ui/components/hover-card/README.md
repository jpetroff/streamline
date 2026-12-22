# HoverCard

Preview supplemental information on hover or focus. Keep essential information available without hovering.

```svelte
<script lang="ts">
  import { HoverCard } from '$lib/components/ui/hover-card'
</script>

<HoverCard>{#snippet trigger()}Spark UI{/snippet}Component library</HoverCard>
```

The trigger and positioned preview are connected.

Registry item: `hover-card-svelte`. See `guide installation` if missing.
