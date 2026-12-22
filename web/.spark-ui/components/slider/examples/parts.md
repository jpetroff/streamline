# Slider / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Slider } from '$lib/components/ui/slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Price range</Field.Label>
  <Slider.Root defaultValue={[20, 80]} minStepsBetweenThumbs={10}>
    <Slider.Control>
      <Slider.Track>
        <Slider.Range />
      </Slider.Track>
      {#each [0, 1] as index (index)}
        <Slider.Thumb {index}>
          <Slider.HiddenInput />
        </Slider.Thumb>
      {/each}
    </Slider.Control>
    <!-- Min and max readout under the track instead of one value text. -->
    <Slider.Context>
      {#snippet render(slider)}
        {@const [min, max] = slider().value}
        <output style="display: flex; justify-content: space-between">
          <span>€{min}</span>
          <span>€{max}</span>
        </output>
      {/snippet}
    </Slider.Context>
  </Slider.Root>
</Field.Root>
```
