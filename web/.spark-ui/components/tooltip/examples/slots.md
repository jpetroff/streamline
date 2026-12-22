# Tooltip / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Tooltip } from '$lib/components/ui/tooltip'
</script>

<!-- The trigger is any element the snippet renders; it keeps its own look. -->
<Tooltip>
  {#snippet content()}<strong>Beta</strong> — this feature may change.{/snippet}
  {#snippet trigger(props)}
    <Button variant="secondary" size="sm" {...props()}>
      {#snippet icon()}ⓘ{/snippet}
      Beta
    </Button>
  {/snippet}
</Tooltip>
```
