# Accordion / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Accordion } from '$lib/components/ui/accordion'
</script>

<Accordion.Root defaultValue={['shipping']} collapsible>
  <Accordion.Item value="shipping">
    <Accordion.ItemTrigger data-combo="block">
      <span data-combo="leading"><span data-slot="icon" aria-hidden="true">🚚</span></span>
      <span data-combo="mid"><span>Shipping</span></span>
      <span data-combo="trailing"><Accordion.ItemIndicator aria-hidden="true">▾</Accordion.ItemIndicator></span>
    </Accordion.ItemTrigger>
    <Accordion.ItemContent>
      <p>Orders ship within two business days.</p>
      <a href="#tracking">Track an order</a>
    </Accordion.ItemContent>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.ItemTrigger data-combo="block">
      <span data-combo="mid"><span>Returns</span></span>
      <span data-combo="trailing"><Accordion.ItemIndicator aria-hidden="true">▾</Accordion.ItemIndicator></span>
    </Accordion.ItemTrigger>
    <Accordion.ItemContent>Return any item within 30 days for a refund.</Accordion.ItemContent>
  </Accordion.Item>
</Accordion.Root>
```
