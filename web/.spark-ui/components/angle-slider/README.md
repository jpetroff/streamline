# AngleSlider

Pick an angle in degrees. Label the dial and choose marks that match the unit shown to users.

```svelte
<script lang="ts">
  import { AngleSlider } from '$lib/components/ui/angle-slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Rotation{/snippet}
  <AngleSlider marks={[0, 90, 180, 270]} />
</Field>
```

The dial includes a value readout and optional marks.

Registry item: `angle-slider-svelte`. See `guide installation` if missing.
