# Button / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
</script>

<div style="display: flex; gap: 0.5rem">
  <!-- Button.Root is the bare <button>: put any markup inside. -->
  <Button.Root variant="outline">
    <span>Draft</span>
    <kbd>⌘S</kbd>
  </Button.Root>
  <!-- Or compose Button's own parts, the same markup the assembled Button renders. -->
  <Button.Root>
    <Button.Icon>⇩</Button.Icon>
    <Button.Label>Export</Button.Label>
    <Button.Shortcut>⌘E</Button.Shortcut>
  </Button.Root>
</div>
```
