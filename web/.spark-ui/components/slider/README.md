# Slider

Adjust a number or range with one or more thumbs. Match the thumb count to the values and label each handle.

```svelte
<script lang="ts">
  import { Slider } from '$lib/components/ui/slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Volume{/snippet}
  <Slider parts={{ root: { defaultValue: [40] } }} />
</Field>
```

The track includes a filled range and a thumb with a hidden input.

Registry item: `slider-svelte`. See `guide installation` if missing.
