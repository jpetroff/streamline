# Editable / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Editable } from '$lib/components/ui/editable'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Display name{/snippet}

<Field {label}>
  <Editable
    editLabel="Rename"
    submitLabel="Apply"
    cancelLabel="Discard"
    parts={{
      root: {
        defaultValue: 'Ada',
        maxLength: 24,
        placeholder: 'Your name',
        onValueCommit: ({ value }) => console.log(value),
      },
      preview: { class: 'display-name' },
    }}
  />
</Field>
```
