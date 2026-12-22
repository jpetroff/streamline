# ScrollArea / slots

Supply custom content.

```svelte
<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area'
</script>

<ScrollArea parts={{ root: { style: 'block-size: 10rem' }, viewport: { 'aria-label': 'Terms' } }}>
  <h4>Terms of service</h4>
  {#each Array.from({ length: 6 }, (_, index) => index + 1) as section (section)}
    <p>Section {section}. Any markup goes in the default snippet.</p>
  {/each}
</ScrollArea>
```
