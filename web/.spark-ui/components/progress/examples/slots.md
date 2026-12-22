# Progress / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Progress } from '$lib/components/ui/progress'
</script>

<Progress parts={{ root: { defaultValue: 40 } }}>
  {#snippet label()}<span aria-hidden="true">☁</span> Syncing <em>Photos</em>{/snippet}
</Progress>
```
