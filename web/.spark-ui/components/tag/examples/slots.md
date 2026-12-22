# Tag / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Tag } from '$lib/components/ui/tag'
  import { Button } from '$lib/components/ui/button'
  let active = $state(true)
</script>

{#if active}
  <Tag>
    Design
    {#snippet action()}
      <Button variant="inline" aria-label="Remove Design" onclick={() => active = false}>×</Button>
    {/snippet}
  </Tag>
{:else}
  <Button variant="outline" onclick={() => active = true}>Add Design</Button>
{/if}
```
