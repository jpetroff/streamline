# PinInput

Enter a segmented verification code. Match the length to the code and preserve leading zeros.

```svelte
<script lang="ts">
  import { PinInput } from '$lib/components/ui/pin-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Verification code{/snippet}
  <PinInput length={6} />
</Field>
```

The wrapper creates one cell per character and a hidden input.

Registry item: `pin-input-svelte`. See `guide installation` if missing.
