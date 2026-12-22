# Slider / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Slider } from '$lib/components/ui/slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🔊</span> Volume{/snippet}
  <Slider parts={{ root: { defaultValue: [60] } }} />
</Field>
```
