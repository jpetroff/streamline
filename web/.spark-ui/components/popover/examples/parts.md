# Popover / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Popover } from '$lib/components/ui/popover'
</script>

<Popover.Root positioning={{ placement: 'bottom-start' }}>
  <Popover.Trigger>Share</Popover.Trigger>
  <Popover.Positioner>
    <Popover.Content>
      <Popover.Arrow>
        <Popover.ArrowTip />
      </Popover.Arrow>
      <header style="display: flex; justify-content: space-between">
        <Popover.Title>Share document</Popover.Title>
        <Popover.CloseTrigger aria-label="Close">✕</Popover.CloseTrigger>
      </header>
      <Popover.Description>Anyone with the link can view.</Popover.Description>
      <input aria-label="Link" readonly value="https://example.com/d/42" />
    </Popover.Content>
  </Popover.Positioner>
</Popover.Root>
```
