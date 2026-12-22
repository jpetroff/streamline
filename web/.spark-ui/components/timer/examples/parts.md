# Timer / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Timer } from '$lib/components/ui/timer'
</script>

<Timer.Root countdown startMs={25 * 60 * 1000}>
  <h4>Focus session</h4>
  <Timer.Area role="timer" aria-label="Focus time left">
    <Timer.Item type="minutes" />
    <Timer.Separator>:</Timer.Separator>
    <Timer.Item type="seconds" />
  </Timer.Area>
  <Timer.Control>
    <Timer.ActionTrigger action="start" aria-label="Start">▶</Timer.ActionTrigger>
    <Timer.ActionTrigger action="pause" aria-label="Pause">⏸</Timer.ActionTrigger>
    <Timer.ActionTrigger action="reset" aria-label="Reset">↺</Timer.ActionTrigger>
  </Timer.Control>
</Timer.Root>
```
