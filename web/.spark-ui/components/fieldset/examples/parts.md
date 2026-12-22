# Fieldset / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Field } from '$lib/components/ui/field'
  import { Fieldset } from '$lib/components/ui/fieldset'
  import { Input } from '$lib/components/ui/input'
</script>

{#snippet street()}Street{/snippet}
{#snippet zip()}ZIP{/snippet}

<Fieldset.Root>
  <Fieldset.Legend>Shipping address</Fieldset.Legend>
  <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 0.75rem">
    <Field label={street}><Input /></Field>
    <Field label={zip}><Input /></Field>
  </div>
  <Fieldset.HelperText>We only ship within the EU.</Fieldset.HelperText>
</Fieldset.Root>
```
