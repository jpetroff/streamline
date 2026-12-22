# Progress

Show task completion. Supply an accessible label and match the value range to the underlying task.

```svelte
<script lang="ts">
  import { Progress } from '$lib/components/ui/progress'
</script>

<Progress parts={{ root: { value: 40 } }}>{#snippet label()}Uploading{/snippet}</Progress>
```

The progress indicator includes a label and value display.

Registry item: `progress-svelte`. See `guide installation` if missing.
