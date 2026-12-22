# Button / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
</script>

<div style="display: flex; gap: 0.5rem">
  <Button>
    {#snippet icon()}＋{/snippet}
    Add item
  </Button>
  <Button>
    Continue to <strong>checkout</strong>
    {#snippet endIcon()}→{/snippet}
  </Button>
  <Button shortcut="⌘E" parts={{ button: { variant: 'outline' } }}>
    {#snippet icon()}⇩{/snippet}
    Export
  </Button>
  <Button parts={{ button: { 'aria-label': 'Delete' } }}>
    {#snippet icon()}🗑{/snippet}
  </Button>
</div>
```
