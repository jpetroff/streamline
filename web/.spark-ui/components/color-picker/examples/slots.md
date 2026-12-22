# ColorPicker / slots

Supply custom content.

```svelte
<script lang="ts">
  import { ColorPicker, parseColor } from '$lib/components/ui/color-picker'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🎨</span> Theme color{/snippet}
  <ColorPicker parts={{ root: { defaultValue: parseColor('#10b981') } }} />
</Field>
```
