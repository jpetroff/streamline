# AngleSlider / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { AngleSlider } from '$lib/components/ui/angle-slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <AngleSlider.Root defaultValue={45} step={15}>
    <header style="display: flex; justify-content: space-between; gap: 1rem">
      <Field.Label>Wind direction</Field.Label>
      <AngleSlider.ValueText />
    </header>
    <AngleSlider.Control>
      <AngleSlider.MarkerGroup>
        {#each [0, 90, 180, 270] as value (value)}
          <AngleSlider.Marker {value} />
        {/each}
      </AngleSlider.MarkerGroup>
      <AngleSlider.Thumb />
    </AngleSlider.Control>
    <AngleSlider.HiddenInput name="wind" />
  </AngleSlider.Root>
</Field.Root>
```
