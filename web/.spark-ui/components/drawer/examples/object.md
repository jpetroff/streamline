# Drawer / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Drawer } from '$lib/components/ui/drawer'
</script>

{#snippet title()}Cart{/snippet}
{#snippet description()}3 items, €42.00{/snippet}

<Drawer
  {title}
  {description}
  closeLabel="Close cart"
  showGrabber={false}
  parts={{
    root: { onOpenChange: ({ open }) => console.log(open) },
    content: { class: 'cart-drawer' },
  }}
/>
```
