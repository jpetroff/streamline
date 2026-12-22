# RadioGroup / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { RadioGroup } from '$lib/components/ui/radio-group'

  const plans = [
    { value: 'monthly', label: 'Monthly', price: '€12 / month', badge: '' },
    { value: 'yearly', label: 'Yearly', price: '€120 / year', badge: 'Save 17%' },
  ]
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

<Fieldset.Root>
  <Fieldset.Legend>Billing cycle</Fieldset.Legend>
  <RadioGroup.Root defaultValue="yearly" name="billing">
    {#each plans as plan (plan.value)}
      <RadioGroup.Item value={plan.value}>
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>{plan.label} <small>{plan.price}</small></RadioGroup.ItemText>
        {#if plan.badge}<mark>{plan.badge}</mark>{/if}
        <RadioGroup.ItemHiddenInput />
      </RadioGroup.Item>
    {/each}
  </RadioGroup.Root>
</Fieldset.Root>
```
