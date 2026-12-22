# SegmentGroup / object

Use the assembled component.

```svelte
<script lang="ts">
  import { SegmentGroup } from '$lib/components/ui/segment-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

{#snippet legend()}Range{/snippet}

<Fieldset {legend}>
  <SegmentGroup
    items={['Day', 'Week', 'Month', 'Year'].map((label) => ({ value: label.toLowerCase(), label }))}
    parts={{
      root: { defaultValue: 'week', onValueChange: ({ value }) => console.log(value) },
      item: { class: 'range-segment' },
    }}
  />
</Fieldset>
```
