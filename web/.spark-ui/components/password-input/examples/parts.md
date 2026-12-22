# PasswordInput / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { PasswordInput } from '$lib/components/ui/password-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <PasswordInput.Root autoComplete="new-password">
    <div style="display: flex; justify-content: space-between">
      <Field.Label>New password</Field.Label>
      <a href="#rules">Requirements</a>
    </div>
    <PasswordInput.Control>
      <PasswordInput.Input name="password" />
      <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
        <PasswordInput.Indicator>
          {#snippet fallback()}🙈{/snippet}
          👁
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
  </PasswordInput.Root>
</Field.Root>
```
