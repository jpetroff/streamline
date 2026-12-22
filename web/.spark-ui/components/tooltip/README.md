# Tooltip

Add a short description to a focusable trigger. Keep the trigger independently labeled.

```svelte
<script lang="ts">
  import { Tooltip } from '$lib/components/ui/tooltip'
</script>

<Tooltip trigger="Status">{#snippet content()}Updated today{/snippet}</Tooltip>
```

The trigger opens a positioned description.

Registry item: `tooltip-svelte`. See `guide installation` if missing.
