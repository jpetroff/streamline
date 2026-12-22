# Field / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Combobox } from '$lib/components/ui/combobox'
  import { Field } from '$lib/components/ui/field'

  const countries = ['Austria', 'Belgium', 'Finland', 'France', 'Germany']
</script>

<Field>
  {#snippet label()}Country{/snippet}
  {#snippet labelEnd()}<small>Optional</small>{/snippet}
  {#snippet helperText()}Used for shipping. <a href="#privacy">Privacy policy</a>{/snippet}
  <Combobox items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))} />
</Field>
```
