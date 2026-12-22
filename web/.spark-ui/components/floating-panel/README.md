# FloatingPanel

Show a movable panel. Supply a title and keep movement, resizing and closing accessible from the keyboard.

```svelte
<script lang="ts">
  import { FloatingPanel } from '$lib/components/ui/floating-panel'
</script>

<FloatingPanel trigger="Show tools">{#snippet title()}Tools{/snippet}Inspector</FloatingPanel>
```

Provides a movable panel with header and window controls.

Registry item: `floating-panel-svelte`. See `guide installation` if missing.
