# PasswordInput

Enter a concealed value with a visibility toggle. Label the toggle and choose the appropriate autocomplete mode.

```svelte
<script lang="ts">
  import { PasswordInput } from '$lib/components/ui/password-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Password{/snippet}
  <PasswordInput />
</Field>
```

Includes the password input and visibility trigger.

Registry item: `password-input-svelte`. See `guide installation` if missing.
