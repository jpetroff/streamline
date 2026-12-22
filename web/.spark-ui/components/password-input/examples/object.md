# PasswordInput / object

Use the assembled component.

```svelte
<script lang="ts">
  import { PasswordInput } from '$lib/components/ui/password-input'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Current password{/snippet}

<Field {label}>
  <PasswordInput
    showLabel="Reveal password"
    parts={{
      root: {
        autoComplete: 'current-password',
        onVisibilityChange: ({ visible }) => console.log(visible),
      },
      input: { name: 'current', required: true, minlength: 8 },
    }}
  />
</Field>
```
