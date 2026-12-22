# FloatingPanel / object

Use the assembled component.

```svelte
<script lang="ts">
  import { FloatingPanel } from '$lib/components/ui/floating-panel'
</script>

{#snippet title()}Inspector{/snippet}
{#snippet body()}Select a layer to inspect it.{/snippet}

<!-- Text alone is a plain-text trigger: it carries no button look of its own. -->
<FloatingPanel
  trigger="Show inspector"
  {title}
  children={body}
  parts={{
    root: {
      defaultSize: { width: 280, height: 180 },
      minSize: { width: 200, height: 120 },
      onOpenChange: ({ open }) => console.log(open),
    },
    body: { class: 'inspector-body' },
  }}
/>
```
