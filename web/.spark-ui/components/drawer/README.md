# Drawer

Show a titled panel from the edge of the viewport. Keep a visible close control and preserve focus return.

```svelte
<script lang="ts">
  import { Drawer } from '$lib/components/ui/drawer'
</script>

<Drawer>{#snippet title()}Cart{/snippet}Two items</Drawer>
```

The assembly supplies a trigger, backdrop, grabber and close control.

Registry item: `drawer-svelte`. See `guide installation` if missing.
