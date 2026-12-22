# NumberInput / object

Use the assembled component.

```svelte
<script lang="ts">
  import { NumberInput } from '$lib/components/ui/number-input'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Price{/snippet}

<Field {label}>
  <NumberInput
    parts={{
      root: {
        defaultValue: '19.99',
        step: 0.5,
        min: 0,
        formatOptions: { style: 'currency', currency: 'EUR' },
        onValueChange: ({ valueAsNumber }) => console.log(valueAsNumber),
      },
      input: { name: 'price' },
    }}
  />
</Field>
```
