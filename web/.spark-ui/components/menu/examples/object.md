# Menu / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Menu } from '$lib/components/ui/menu'

  let columns = $state<Record<string, boolean>>({ name: true, size: true, modified: false })
</script>

<!-- Text alone is a plain-text trigger: it carries no button look of its own. -->
<Menu
  trigger="Columns"
  items={Object.entries(columns).map(([value, checked]) => ({ value, label: value, checked }))}
  onCheckedChange={(value, checked) => (columns[value] = checked)}
  parts={{
    root: { closeOnSelect: false, positioning: { placement: 'bottom-start' } },
    content: { class: 'column-menu' },
  }}
/>
```
