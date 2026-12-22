# Pagination / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Pagination } from '$lib/components/ui/pagination'
</script>

<Pagination.Root count={120} pageSize={10} aria-label="Search results">
  <Pagination.PrevTrigger>
    {#snippet asChild(props)}
      <Button variant="outline" {...props()}>{#snippet icon()}←{/snippet}Previous</Button>
    {/snippet}
  </Pagination.PrevTrigger>
  <!-- A compact "page x of y" readout instead of page buttons. -->
  <Pagination.Context>
    {#snippet render(pagination)}
      <span aria-live="polite">Page {pagination().page} of {pagination().totalPages}</span>
    {/snippet}
  </Pagination.Context>
  <Pagination.NextTrigger>
    {#snippet asChild(props)}
      <Button variant="outline" {...props()}>Next{#snippet endIcon()}→{/snippet}</Button>
    {/snippet}
  </Pagination.NextTrigger>
</Pagination.Root>
```
