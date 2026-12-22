# FloatingPanel / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { FloatingPanel } from '$lib/components/ui/floating-panel'
</script>

<FloatingPanel.Root defaultSize={{ width: 320, height: 200 }}>
  <FloatingPanel.Trigger>
    {#snippet asChild(props)}<Button variant="outline" {...props()}>Open notes</Button>{/snippet}
  </FloatingPanel.Trigger>
  <FloatingPanel.Positioner>
    <FloatingPanel.Content>
      <FloatingPanel.DragTrigger>
        <FloatingPanel.Header>
          <FloatingPanel.Title>Notes</FloatingPanel.Title>
          <FloatingPanel.Control>
            <FloatingPanel.StageTrigger stage="minimized" aria-label="Minimize">
              {#snippet asChild(props)}
                <Button variant="ghost" size="sm" {...props()}>{#snippet icon()}–{/snippet}</Button>
              {/snippet}
            </FloatingPanel.StageTrigger>
            <FloatingPanel.CloseTrigger aria-label="Close">
              {#snippet asChild(props)}
                <Button variant="ghost" size="sm" {...props()}>{#snippet icon()}✕{/snippet}</Button>
              {/snippet}
            </FloatingPanel.CloseTrigger>
          </FloatingPanel.Control>
        </FloatingPanel.Header>
      </FloatingPanel.DragTrigger>
      <FloatingPanel.Body>
        <textarea aria-label="Note" rows={4}>Call the venue on Friday.</textarea>
      </FloatingPanel.Body>
      <!-- Resize from every corner instead of only the bottom-right one. -->
      {#each ['nw', 'ne', 'sw', 'se'] as const as axis (axis)}
        <FloatingPanel.ResizeTrigger {axis} />
      {/each}
    </FloatingPanel.Content>
  </FloatingPanel.Positioner>
</FloatingPanel.Root>
```
