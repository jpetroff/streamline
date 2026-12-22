# ScrollArea / object

Use the assembled component.

```svelte
<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area'
</script>

{#snippet log()}{'Log line\n'.repeat(40)}{/snippet}

<ScrollArea
  children={log}
  parts={{
    root: { style: 'block-size: 8rem; white-space: pre' },
    viewport: { 'aria-label': 'Build log' },
    verticalThumb: { class: 'log-thumb' },
  }}
/>
```
