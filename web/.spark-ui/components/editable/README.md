# Editable

Switch between preview and inline editing. Label the edit, submit and cancel controls.

```svelte
<script lang="ts">
  import { Editable } from '$lib/components/ui/editable'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Project{/snippet}
  <Editable parts={{ root: { defaultValue: "Spark" } }} />
</Field>
```

The preview switches to an editor with submit and cancel controls.

Registry item: `editable-svelte`. See `guide installation` if missing.
