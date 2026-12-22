# Tabs

Switch between related panels. Provide a group label and keep tab values stable across renders.

```svelte
<script lang="ts">
  import { Tabs } from '$lib/components/ui/tabs'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Tabs label="Settings" items={[{ value: 'intro', label: 'Intro', content: first }, { value: 'more', label: 'More', content: second }]} parts={{ root: { defaultValue: 'intro' } }} />
```

The tab list and panels share item values.

Registry item: `tabs-svelte`. See `guide installation` if missing.
