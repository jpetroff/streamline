# Timer / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Timer } from '$lib/components/ui/timer'
</script>

<Timer
  label="Quiz time left"
  units={['minutes', 'seconds']}
  actions={[
    { action: 'start', label: 'Begin' },
    { action: 'pause', label: 'Hold' },
  ]}
  parts={{
    root: { countdown: true, startMs: 90_000, onComplete: () => console.log('Time is up') },
    item: { class: 'quiz-digit' },
  }}
/>
```
