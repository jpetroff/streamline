# Listbox

Choose from a visible collection of options. Use stable values and distinguish focus from selection.

```svelte
<script lang="ts">
  import { Listbox } from '$lib/components/ui/listbox'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Plan{/snippet}
  <Listbox items={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
</Field>
```

Options are visible without opening a popup.

Registry item: `listbox-svelte`. See `guide installation` if missing.
