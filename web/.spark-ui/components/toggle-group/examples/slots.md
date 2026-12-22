# ToggleGroup / slots

Supply custom content.

```svelte
<script lang="ts">
  import { ToggleGroup } from '$lib/components/ui/toggle-group'
</script>

{#snippet left()}⇤{/snippet}
{#snippet center()}↔{/snippet}
{#snippet right()}⇥{/snippet}

<ToggleGroup
  label="Alignment"
  items={[
    { value: 'left', label: 'Left', icon: left },
    { value: 'center', label: 'Center', icon: center },
    { value: 'right', label: 'Right', icon: right, iconOnly: true },
  ]}
  parts={{ root: { defaultValue: ['left'] } }}
/>
```
