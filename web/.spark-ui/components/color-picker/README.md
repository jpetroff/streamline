# ColorPicker

Choose a color visually or from swatches. Expose alpha controls only where transparency is supported.

```svelte
<script lang="ts">
  import { ColorPicker } from '$lib/components/ui/color-picker'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Accent{/snippet}
  <ColorPicker swatches={["#2563eb", "#10b981"]} />
</Field>
```

The picker combines color controls with optional swatches.

Registry item: `color-picker-svelte`. See `guide installation` if missing.
