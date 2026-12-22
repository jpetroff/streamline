# Slider / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Slider } from '$lib/components/ui/slider'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Temperature{/snippet}

<Field {label}>
  <Slider
    thumbs={2}
    marks={[
      { value: 16, label: '16°' },
      { value: 21, label: 'Eco' },
      { value: 28, label: '28°' },
    ]}
    parts={{
      root: {
        min: 16,
        max: 28,
        step: 0.5,
        defaultValue: [19, 23],
        onValueChangeEnd: ({ value }) => console.log(value),
      },
      range: { class: 'comfort-range' },
    }}
  />
</Field>
```
