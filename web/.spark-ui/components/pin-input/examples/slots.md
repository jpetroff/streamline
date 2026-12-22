# PinInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { PinInput } from '$lib/components/ui/pin-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Code sent to <strong>+49 ••• 4821</strong>{/snippet}
  <PinInput />
</Field>
```
