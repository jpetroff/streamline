# ScrollArea

Constrain overflowing content with custom scrollbars. Set the viewport size and retain keyboard scrolling.

```svelte
<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area'
</script>

<ScrollArea parts={{ root: { style: 'height: 160px' } }}>Activity log</ScrollArea>
```

Provides a viewport and custom scrollbar parts.

Registry item: `scroll-area-svelte`. See `guide installation` if missing.
