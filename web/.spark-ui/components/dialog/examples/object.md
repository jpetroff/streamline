# Dialog / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Dialog } from '$lib/components/ui/dialog'
</script>

{#snippet title()}Session expiring{/snippet}
{#snippet description()}You will be signed out in 2 minutes.{/snippet}

<!-- Text alone is a plain-text trigger: it carries no button look of its own. -->
<Dialog
  trigger="Show warning"
  {title}
  {description}
  parts={{
    root: { closeOnInteractOutside: false, onOpenChange: ({ open }) => console.log(open) },
    content: { class: 'warning-dialog', role: 'alertdialog' },
  }}
/>
```
