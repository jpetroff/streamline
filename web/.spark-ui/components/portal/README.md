# Portal

Render children in another container. Check theme inheritance when moving content outside a styled subtree.

```svelte
<script lang="ts">
  import { Portal } from '$lib/components/ui/portal'
</script>

<Portal><p role="status">Saved</p></Portal>
```

container selects the mount target. disabled keeps children inline.

Registry item: `portal-svelte`. See `guide installation` if missing.
