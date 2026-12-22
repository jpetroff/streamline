# RadioGroup / object

Use the assembled component.

```svelte
<script lang="ts">
  import { RadioGroup } from '$lib/components/ui/radio-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

{#snippet legend()}Theme{/snippet}

<Fieldset {legend}>
  <RadioGroup
    items={[
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'System' },
    ]}
    parts={{
      root: {
        name: 'theme',
        defaultValue: 'system',
        orientation: 'horizontal',
        onValueChange: ({ value }) => console.log(value),
      },
      itemText: { class: 'theme-option' },
    }}
  />
</Fieldset>
```
