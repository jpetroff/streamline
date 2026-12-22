# Accordion

Group expandable sections. Give items stable values and use parts.root for single or multiple expansion.

```svelte
<script lang="ts">
  import { Accordion } from '$lib/components/ui/accordion'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Accordion items={[{ value: 'intro', label: 'Intro', content: first }, { value: 'more', label: 'More', content: second }]} />
```

Each item supplies a trigger and an expandable content region.

Registry item: `accordion-svelte`. See `guide installation` if missing.
