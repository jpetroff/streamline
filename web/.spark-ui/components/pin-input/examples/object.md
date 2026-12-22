# PinInput / object

Use the assembled component.

```svelte
<script lang="ts">
  import { PinInput } from '$lib/components/ui/pin-input'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Card PIN{/snippet}

<Field {label}>
  <PinInput
    length={4}
    parts={{
      root: { mask: true, type: 'numeric', onValueComplete: ({ valueAsString }) => console.log(valueAsString) },
      hiddenInput: { name: 'pin' },
    }}
  />
</Field>
```
