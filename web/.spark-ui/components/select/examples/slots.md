# Select / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Select } from '$lib/components/ui/select'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet card()}💳{/snippet}

<Field>
  {#snippet label()}Payment method <small>(saved)</small>{/snippet}
  <Select
    items={[
      { value: 'visa', label: 'Visa ••4242', icon: card, description: 'Expires 08/28' },
      { value: 'amex', label: 'Amex ••0005', icon: card, description: 'Expires 01/27' },
    ]}
  >
    {#snippet icon()}👛{/snippet}
    {#snippet indicator()}⇅{/snippet}
    {#snippet itemIndicator()}✔{/snippet}
  </Select>
</Field>
```
