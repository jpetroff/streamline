# Field

Associate a label, helper text and error with a control. Set parts.root.invalid when displaying a validation error.

```svelte
<script lang="ts">
  import { Field } from '$lib/components/ui/field'
  import { Input } from '$lib/components/ui/input'
</script>

<Field>
  {#snippet label()}Email{/snippet}
  <Input type="email" name="email" />
</Field>
```

The label, hint and error share the control’s field context.

Registry item: `field-svelte`. See `guide installation` if missing.
