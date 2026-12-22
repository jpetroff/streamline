# SignaturePad / slots

Supply custom content.

```svelte
<script lang="ts">
  import { SignaturePad } from '$lib/components/ui/signature-pad'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">✍</span> Signature of the tenant{/snippet}
  <SignaturePad>
    {#snippet clearIcon()}⟲{/snippet}
  </SignaturePad>
</Field>
```
