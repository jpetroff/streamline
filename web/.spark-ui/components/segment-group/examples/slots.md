# SegmentGroup / slots

Supply custom content.

```svelte
<script lang="ts">
  import { SegmentGroup } from '$lib/components/ui/segment-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

{#snippet left()}⇤{/snippet}
{#snippet center()}↔{/snippet}
{#snippet right()}⇥{/snippet}

<Fieldset>
  {#snippet legend()}Alignment <kbd>⌘⇧L</kbd>{/snippet}
  <SegmentGroup
    items={[
      { value: 'left', label: 'Left', icon: left, iconOnly: true },
      { value: 'center', label: 'Center', icon: center, iconOnly: true },
      { value: 'right', label: 'Right', icon: right, iconOnly: true },
    ]}
    parts={{ root: { defaultValue: 'left' } }}
  />
</Fieldset>
```
