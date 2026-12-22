# Timer

Display elapsed time or a countdown. Select units and expose only actions supported by the workflow.

```svelte
<script lang="ts">
  import { Timer } from '$lib/components/ui/timer'
</script>

<Timer label="Break" parts={{ root: { countdown: true, startMs: 60000 } }} />
```

The assembled timer displays units and timer actions.

Registry item: `timer-svelte`. See `guide installation` if missing.
