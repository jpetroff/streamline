# Accordion / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Accordion } from '$lib/components/ui/accordion'
</script>

{#snippet truck()}🚚{/snippet}
{#snippet rotate()}↺{/snippet}
{#snippet shipping()}
  <p>Orders ship within two business days.</p>
  <a href="#tracking">Track an order</a>
{/snippet}
{#snippet returns()}
  <p>Return any item within <strong>30 days</strong> for a refund.</p>
{/snippet}

<Accordion
  items={[
    { value: 'shipping', label: 'Shipping', icon: truck, content: shipping },
    { value: 'returns', label: 'Returns', icon: rotate, content: returns },
  ]}
>
  {#snippet indicator()}▾{/snippet}
</Accordion>
```
