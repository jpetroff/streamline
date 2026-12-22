# AngleSlider / object

Use the assembled component.

```svelte
<script lang="ts">
  import { AngleSlider } from '$lib/components/ui/angle-slider'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet rotation()}Rotation{/snippet}

<Field label={rotation}>
  <AngleSlider
    marks={[0, 90, 180, 270]}
    parts={{
      root: { defaultValue: 90, step: 15, onValueChangeEnd: ({ value }) => console.log(value) },
      valueText: { class: 'rotation-value' },
    }}
  />
</Field>
```
