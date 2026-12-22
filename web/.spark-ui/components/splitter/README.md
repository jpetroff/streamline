# Splitter

Resize adjacent panels. Give each panel a stable identifier and label its resize handle.

```svelte
<script lang="ts">
  import { Splitter } from '$lib/components/ui/splitter'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Splitter panels={[{ id: 'a', content: first, size: 40 }, { id: 'b', content: second, size: 60 }]} />
```

Resize handles separate the supplied panels.

Registry item: `splitter-svelte`. See `guide installation` if missing.
