# ListItem / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { ListItem } from '$lib/components/ui/list-item'
</script>

<ListItem.Root>
  <ListItem.Leading>
    <span data-slot="icon" aria-hidden="true">📄</span>
  </ListItem.Leading>
  <ListItem.Content multiline>
    <ListItem.Label>report.pdf <mark>new</mark></ListItem.Label>
    <ListItem.Description>2.4 MB · edited 5 minutes ago</ListItem.Description>
  </ListItem.Content>
  <ListItem.Trailing>
    <ListItem.Shortcut>⌘O</ListItem.Shortcut>
  </ListItem.Trailing>
</ListItem.Root>
```
