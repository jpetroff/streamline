# Tour

Guide users through a sequence of targets. Initialize the tour with stable step IDs and provide a skip action.

```svelte
<script lang="ts">
  import { Tour, useTour } from '$lib/components/ui/tour'
  const tour = useTour({ steps: [{ id: 'a', type: 'dialog', title: 'Welcome', description: 'Explore your workspace.', actions: [{ label: 'Done', action: 'dismiss' }] }] })
</script>

<button onclick={() => tour().start()}>Start</button>
<Tour {tour} />
```

The tour renders the active step, backdrop and controls.

Registry item: `tour-svelte`. See `guide installation` if missing.
