# Steps

Guide users through a sequence. Distinguish the active step from completion and handle navigation at the boundaries.

```svelte
<script lang="ts">
  import { Steps } from '$lib/components/ui/steps'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Steps items={[{ title: 'Start', content: first }, { title: 'Finish', content: second }]} />
```

The wrapper connects numbered steps to their content and navigation.

Registry item: `steps-svelte`. See `guide installation` if missing.
