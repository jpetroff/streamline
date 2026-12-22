# Combobox

Filter a list by typing. Keep the search text separate from the selected item value and explain empty results.

```svelte
<script lang="ts">
  import { Combobox } from '$lib/components/ui/combobox'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Plan{/snippet}
  <Combobox items={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
</Field>
```

The wrapper builds the collection and connects the input to the popup.

Registry item: `combobox-svelte`. See `guide installation` if missing.
