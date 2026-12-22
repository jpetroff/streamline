# HoverCard / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Avatar } from '$lib/components/ui/avatar'
  import { HoverCard } from '$lib/components/ui/hover-card'
</script>

<p>
  Reviewed by
  <HoverCard.Root openDelay={200}>
    <HoverCard.Trigger>
      {#snippet asChild(props)}<a href="#ada" {...props()}>@ada</a>{/snippet}
    </HoverCard.Trigger>
    <HoverCard.Positioner>
      <HoverCard.Content>
        <HoverCard.Arrow>
          <HoverCard.ArrowTip />
        </HoverCard.Arrow>
        <div style="display: flex; gap: 0.75rem">
          <Avatar name="Ada Lovelace" />
          <div>
            <strong>Ada Lovelace</strong>
            <p>Analytical engine enthusiast.</p>
          </div>
        </div>
      </HoverCard.Content>
    </HoverCard.Positioner>
  </HoverCard.Root>
</p>
```
