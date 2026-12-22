# Field / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Field } from '$lib/components/ui/field'
  import { Input } from '$lib/components/ui/input'
</script>

{#snippet label()}Username{/snippet}
{#snippet helperText()}Letters and numbers only.{/snippet}
{#snippet errorText()}This username is taken.{/snippet}

<Field
  {label}
  {helperText}
  {errorText}
  parts={{
    root: { required: true, invalid: true },
    label: { class: 'username-label' },
    errorText: { class: 'username-error' },
  }}
>
  <Input
    name="username"
    value="ada"
    autocomplete="username"
    oninput={(event) => console.log(event.currentTarget.value)}
  />
</Field>
```
