# Menu / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Menu } from '$lib/components/ui/menu'
</script>

{#snippet pencil()}✎{/snippet}
{#snippet copy()}⧉{/snippet}
{#snippet trash()}🗑{/snippet}

<!-- The trigger is any element the snippet renders; Menu.Indicator follows the open state. -->
<Menu
  items={[
    { value: 'edit', label: 'Edit', icon: pencil, shortcut: '⌘E' },
    { value: 'copy', label: 'Duplicate', icon: copy, shortcut: '⌘D' },
    { value: 'delete', label: 'Delete', icon: trash, description: 'Cannot be undone' },
  ]}
>
  {#snippet trigger(props)}
    <Button variant="outline" {...props()}>
      {#snippet icon()}⚙{/snippet}
      Actions <small>(3)</small>
      {#snippet endIcon()}<Menu.Indicator>▾</Menu.Indicator>{/snippet}
    </Button>
  {/snippet}
</Menu>
```
