# Splitter / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Splitter } from '$lib/components/ui/splitter'
</script>

{#snippet code()}Code{/snippet}
{#snippet preview()}Preview{/snippet}

<Splitter
  resizeLabel="Resize preview"
  panels={[
    { id: 'code', content: code, size: 50, minSize: 25 },
    { id: 'preview', content: preview, size: 50, minSize: 25 },
  ]}
  parts={{
    root: {
      orientation: 'vertical',
      style: 'block-size: 14rem',
      onResizeEnd: ({ size }) => console.log(size),
    },
    panel: { class: 'pane' },
  }}
/>
```
