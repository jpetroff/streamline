# SegmentGroup

Choose one option from adjacent segments. Use short labels and stable values.

```svelte
<script lang="ts">
  import { SegmentGroup } from '$lib/components/ui/segment-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

<Fieldset>
  {#snippet legend()}Plan{/snippet}
  <SegmentGroup items={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
</Fieldset>
```

The wrapper renders a labeled segment per item.

Registry item: `segment-group-svelte`. See `guide installation` if missing.
