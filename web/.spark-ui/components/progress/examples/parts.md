# Progress / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Progress } from '$lib/components/ui/progress'
</script>

<Progress.Root defaultValue={64}>
  <div style="display: flex; justify-content: space-between">
    <Progress.Label>Uploading 3 files</Progress.Label>
    <Progress.ValueText />
  </div>
  <Progress.Track>
    <Progress.Range />
  </Progress.Track>
  <small>About 20 seconds left</small>
</Progress.Root>
```
