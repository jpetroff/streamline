# Menu

Present actions in a popup. Use stable item values and label icon-only triggers.

```svelte
<script lang="ts">
  import { Menu } from '$lib/components/ui/menu'
</script>

<Menu trigger="Actions" items={[{ value: 'edit', label: 'Edit' }]} />
```

The trigger opens a positioned list of actions.

Registry item: `menu-svelte`. See `guide installation` if missing.
