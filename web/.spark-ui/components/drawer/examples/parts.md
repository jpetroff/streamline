# Drawer / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Drawer } from '$lib/components/ui/drawer'
</script>

<Drawer.Root>
  <Drawer.Trigger>Filters</Drawer.Trigger>
  <Drawer.Backdrop />
  <Drawer.Positioner>
    <Drawer.Content>
      <Drawer.Grabber>
        <Drawer.GrabberIndicator />
      </Drawer.Grabber>
      <header style="display: flex; justify-content: space-between">
        <Drawer.Title>Filters</Drawer.Title>
        <Drawer.CloseTrigger aria-label="Close filters">✕</Drawer.CloseTrigger>
      </header>
      <Drawer.Description>Narrow the product list.</Drawer.Description>
      <form>
        <label><input type="checkbox" name="stock" /> In stock only</label>
      </form>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
```
