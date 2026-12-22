# ListItem / object

Use the assembled component.

```svelte
<script lang="ts">
  import { ListItem } from '$lib/components/ui/list-item'
</script>

<ListItem
  label="Show hidden files"
  description="Includes dotfiles"
  shortcut="⇧⌘."
  checkbox
  checked
  parts={{ root: { class: 'menu-row' }, description: { class: 'muted' } }}
/>
```
