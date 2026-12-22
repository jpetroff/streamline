# ListItem / slots

Supply custom content.

```svelte
<script lang="ts">
  import { ListItem } from '$lib/components/ui/list-item'
</script>

<ListItem>
  {#snippet icon()}📁{/snippet}
  {#snippet label()}Projects <small>(12)</small>{/snippet}
  {#snippet description()}<em>Shared with your team</em>{/snippet}
  {#snippet endIcon()}›{/snippet}
</ListItem>
```
