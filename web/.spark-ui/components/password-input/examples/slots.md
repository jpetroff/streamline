# PasswordInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { PasswordInput } from '$lib/components/ui/password-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🔒</span> Password{/snippet}
  <PasswordInput>
    {#snippet icon()}👁{/snippet}
    {#snippet hiddenIcon()}🙈{/snippet}
  </PasswordInput>
</Field>
```
