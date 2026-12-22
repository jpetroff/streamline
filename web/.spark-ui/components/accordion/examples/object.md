# Accordion / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Accordion } from '$lib/components/ui/accordion'

  const faq = [
    { value: 'shipping', label: 'Shipping', content: shipping },
    { value: 'returns', label: 'Returns', content: returns },
    { value: 'warranty', label: 'Warranty', content: warranty, disabled: true },
  ]
</script>

{#snippet shipping()}Orders ship within two business days.{/snippet}
{#snippet returns()}Return any item within 30 days for a refund.{/snippet}
{#snippet warranty()}Hardware is covered for one year.{/snippet}

<Accordion
  items={faq}
  parts={{
    root: { multiple: true, defaultValue: ['shipping'] },
    itemTrigger: { class: 'faq-trigger' },
    itemContent: { class: 'faq-answer' },
  }}
/>
```
