# Dialog / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Dialog } from '$lib/components/ui/dialog'
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet asChild(props)}
      <Button variant="outline" {...props()}>Delete project</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Backdrop />
  <Dialog.Positioner>
    <Dialog.Content>
      <header style="display: flex; justify-content: space-between">
        <Dialog.Title>Delete project?</Dialog.Title>
        <Dialog.CloseTrigger aria-label="Close">
          {#snippet asChild(props)}
            <Button variant="ghost" {...props()}>{#snippet icon()}✕{/snippet}</Button>
          {/snippet}
        </Dialog.CloseTrigger>
      </header>
      <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
      <footer style="display: flex; gap: 0.5rem; justify-content: end">
        <Dialog.CloseTrigger>
          {#snippet asChild(props)}
            <Button variant="ghost" {...props()}>Cancel</Button>
          {/snippet}
        </Dialog.CloseTrigger>
        <Button>Delete</Button>
      </footer>
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
```
