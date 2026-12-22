# NumberInput

Edit a number using text or step controls. Configure bounds, step size and locale before parsing the value.

```svelte
<script lang="ts">
  import { NumberInput } from '$lib/components/ui/number-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Quantity{/snippet}
  <NumberInput parts={{ root: { min: 0, defaultValue: '1' } }} />
</Field>
```

The text field includes step controls.

Registry item: `number-input-svelte`. See `guide installation` if missing.
