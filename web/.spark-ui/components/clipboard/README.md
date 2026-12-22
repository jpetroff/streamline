# Clipboard

Copy text with visible feedback. Use a descriptive label and distinguish the copied state from the initial action.

```svelte
<script lang="ts">
  import { Clipboard } from '$lib/components/ui/clipboard'
</script>

<Clipboard parts={{ root: { value: "Join us" } }}>
  {#snippet label()}Invite{/snippet}
</Clipboard>
```

The assembled control shows the value and copy feedback.

Registry item: `clipboard-svelte`. See `guide installation` if missing.
