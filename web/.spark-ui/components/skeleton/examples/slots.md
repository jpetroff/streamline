# Skeleton / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Skeleton } from '$lib/components/ui/skeleton'
</script>

<Skeleton count={4} icon>
  {#snippet label()}Loading files…{/snippet}
</Skeleton>
```
