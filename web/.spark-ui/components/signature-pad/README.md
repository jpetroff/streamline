# SignaturePad

Capture a drawn signature. Provide a clear action and an accessible alternative to drawing.

```svelte
<script lang="ts">
  import { SignaturePad } from '$lib/components/ui/signature-pad'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Signature{/snippet}
  <SignaturePad clearLabel="Clear signature" />
</Field>
```

The drawing area includes a clear action.

Registry item: `signature-pad-svelte`. See `guide installation` if missing.
