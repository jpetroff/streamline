# Listbox / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Listbox } from '$lib/components/ui/listbox'
  import { Field } from '$lib/components/ui/field'

  const plans = [
    { value: 'free', label: 'Free', description: '1 project' },
    { value: 'pro', label: 'Pro', description: 'Unlimited projects' },
    { value: 'team', label: 'Team', description: 'Shared workspaces', disabled: true },
  ]
</script>

{#snippet label()}Plans{/snippet}

<Field {label}>
  <Listbox
    items={plans}
    itemControl="checkbox"
    parts={{
      root: {
        selectionMode: 'multiple',
        defaultValue: ['pro'],
        onValueChange: ({ value }) => console.log(value),
      },
      content: { class: 'plan-list' },
    }}
  />
</Field>
```
