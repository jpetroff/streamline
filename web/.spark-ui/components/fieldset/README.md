# Fieldset

Group related form controls under a legend. Use individual labels for each control inside the group.

```svelte
<script lang="ts">
  import { Fieldset } from '$lib/components/ui/fieldset'
  import { Checkbox } from '$lib/components/ui/checkbox'
</script>

<Fieldset>
  {#snippet legend()}Plan{/snippet}
  <Checkbox>Pro features</Checkbox>
</Fieldset>
```

The group includes a legend and optional help and error text.

Registry item: `fieldset-svelte`. See `guide installation` if missing.
