# Collapsible / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Collapsible } from '$lib/components/ui/collapsible'
</script>

{#snippet trigger()}Show details{/snippet}
{#snippet details()}Order #1042 ships from Berlin on Monday.{/snippet}

<Collapsible
  {trigger}
  children={details}
  parts={{
    root: { defaultOpen: true, onOpenChange: ({ open }) => console.log(open) },
    content: { class: 'order-details' },
  }}
/>
```
