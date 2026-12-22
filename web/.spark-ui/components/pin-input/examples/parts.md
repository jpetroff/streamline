# PinInput / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { PinInput } from '$lib/components/ui/pin-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Verification code</Field.Label>
  <PinInput.Root count={6} otp type="numeric">
    <!-- Two groups of three with a separator: 123–456. -->
    <PinInput.Control>
      {#each [0, 1, 2] as index (index)}<PinInput.Input {index} />{/each}
      <span aria-hidden="true">–</span>
      {#each [3, 4, 5] as index (index)}<PinInput.Input {index} />{/each}
    </PinInput.Control>
    <PinInput.HiddenInput name="code" />
  </PinInput.Root>
</Field.Root>
```
