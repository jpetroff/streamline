# ScrollArea / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area'

  const tags = Array.from({ length: 30 }, (_, index) => `v1.${index}.0`)
</script>

<ScrollArea.Root style="block-size: 10rem">
  <ScrollArea.Viewport tabindex={0} aria-label="Releases">
    <ScrollArea.Content>
      <ul>
        {#each tags as tag (tag)}<li>{tag}</li>{/each}
      </ul>
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <!-- Vertical scrollbar only. -->
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea.Root>
```
