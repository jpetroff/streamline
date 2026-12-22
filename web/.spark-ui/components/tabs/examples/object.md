# Tabs / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Tabs } from '$lib/components/ui/tabs'
</script>

{#snippet account()}Name, email and avatar.{/snippet}
{#snippet security()}Password and 2FA.{/snippet}
{#snippet billing()}Plan and invoices.{/snippet}

<Tabs
  label="Settings"
  items={[
    { value: 'account', label: 'Account', content: account },
    { value: 'security', label: 'Security', content: security },
    { value: 'billing', label: 'Billing', content: billing },
  ]}
  parts={{
    root: {
      defaultValue: 'security',
      orientation: 'vertical',
      onValueChange: ({ value }) => console.log(value),
    },
    content: { class: 'settings-panel' },
  }}
/>
```
