# Pagination / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Pagination } from '$lib/components/ui/pagination'
</script>

<Pagination parts={{ root: { count: 240, pageSize: 10, defaultPage: 8 } }}>
  {#snippet prevIcon()}◀{/snippet}
  {#snippet nextIcon()}▶{/snippet}
  {#snippet ellipsisIcon()}⋯{/snippet}
</Pagination>
```
