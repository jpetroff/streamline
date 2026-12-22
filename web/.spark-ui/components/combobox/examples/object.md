# Combobox / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Combobox } from '$lib/components/ui/combobox'
  import { Field } from '$lib/components/ui/field'

  const countries = ['Austria', 'Belgium', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany']
</script>

{#snippet label()}Countries{/snippet}

<Field {label}>
  <Combobox
    placeholder="Search countries"
    itemControl="checkbox"
    items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))}
    parts={{
      root: {
        multiple: true,
        defaultValue: ['germany'],
        onValueChange: ({ value }) => console.log(value),
      },
      content: { class: 'country-list' },
    }}
  />
</Field>
```
