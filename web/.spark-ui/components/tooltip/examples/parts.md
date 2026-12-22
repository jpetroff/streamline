# Tooltip / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Tooltip } from '$lib/components/ui/tooltip'
</script>

<Tooltip.Root openDelay={300} positioning={{ placement: 'top' }}>
  <Tooltip.Trigger aria-label="Copy link">
    {#snippet asChild(props)}
      <Button variant="ghost" {...props()}>{#snippet icon()}⧉{/snippet}</Button>
    {/snippet}
  </Tooltip.Trigger>
  <Tooltip.Positioner>
    <Tooltip.Content>
      <Tooltip.Arrow>
        <Tooltip.ArrowTip />
      </Tooltip.Arrow>
      Copy link <kbd>⌘C</kbd>
    </Tooltip.Content>
  </Tooltip.Positioner>
</Tooltip.Root>
```
